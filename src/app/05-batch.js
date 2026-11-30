// Confirmação e motor de reabertura em lote.
function review(rows, date, template, test) {
  const dialog = $('review');
  $('reviewtitle').textContent = test ? 'Confirmar teste real' : 'Confirmar reabertura';
  $('reviewsubtitle').textContent = test
    ? 'Um diário será reaberto de verdade.'
    : 'Revise os dados antes de iniciar o lote.';
  $('reviewcount').textContent = rows.length;
  $('reviewdate').textContent = brDate(date);
  $('reviewyear').textContent = year || 'Não identificado';
  $('reviewresponse').textContent =
    expandTemplate(template, date, rows[0]) +
      (rows.length > 1 && /\{(?:professor|escola|turma|disciplina|periodo|motivo|id)\}/.test(template)
        ? ' · Exemplo do primeiro diário; confira os detalhes.'
        : '') || '(sem resposta)';
  iconLabel($('reviewconfirm'), 'unlock', test ? 'Reabrir 1 diário' : 'Reabrir ' + plural(rows.length, 'diário', 'diários'));
  const schools = new Set(rows.map(r => norm(r.cells[1]))),
    teachers = new Set(rows.map(r => norm(r.cells[0])));
  $('reviewscope').textContent =
    `${plural(schools.size, 'escola', 'escolas')} · ${plural(teachers.size, 'professor', 'professores')} · ${plural(rows.filter(r => r.reason !== undefined).length, 'motivo já lido', 'motivos já lidos')}`;
  iconLabel($('reviewdetailtitle'), 'list', 'Conferir ' + plural(rows.length, 'solicitação', 'solicitações'));
  $('reviewdetails').open = false;
  $('reviewinclude').hidden = test || !suite.autoinclude;
  $('reviewinclude').textContent =
    'Novas solicitações que aparecerem durante o lote e passarem pelos filtros também serão reabertas (desligue em Ajustes, Uso diário).';
  $('reviewsearch').value = '';
  const holder = $('reviewitems');
  const sorted = rows
    .slice()
    .sort(
      (a, b) =>
        a.cells[1].localeCompare(b.cells[1], 'pt-BR') || a.cells[0].localeCompare(b.cells[0], 'pt-BR'),
    );
  function paintReview() {
    holder.replaceChildren();
    const terms = norm($('reviewsearch').value).split(' ').filter(Boolean);
    const matches = sorted.filter(r =>
      terms.every(t => norm([...r.cells, r.reason ?? '', r.id ?? ''].join(' ')).includes(t)),
    );
    $('reviewmatches').textContent = `${matches.length} de ${rows.length} · a busca não altera o lote`;
    let last = null;
    for (const r of matches) {
      if (last !== r.cells[1]) {
        last = r.cells[1];
        holder.append(make('div', last, 'group'));
      }
      const e = make('div', undefined, 'item');
      e.append(
        make('b', r.cells[0]),
        make('small', r.cells[2]),
        make('span', `${r.cells[3]} · Período ${r.cells[4]}`),
        make(
          'span',
          r.reason === undefined ? 'Motivo: ainda não lido' : 'Motivo: ' + (r.reason || '(vazio)'),
          'reason',
        ),
        make('small', 'Resposta: ' + expandTemplate(template, date, r)),
      );
      if (suite.recurrence && repeatCount(r))
        e.append(
          make('small', plural(repeatCount(r), 'reabertura anterior', 'reaberturas anteriores') + ' com os mesmos campos.', 'warning'),
        );
      holder.append(e);
    }
    if (!matches.length) holder.append(make('div', 'Nenhum resultado.', 'item'));
    holder.scrollTop = 0;
  }
  $('reviewsearch').oninput = paintReview;
  paintReview();
  return new Promise((resolve, reject) => {
    let accepted = false;
    const done = () => {
      dialog.removeEventListener('close', done);
      resolve(accepted);
    };
    dialog.addEventListener('close', done);
    $('reviewcancel').onclick = () => dialog.close();
    $('reviewconfirm').onclick = () => {
      accepted = true;
      dialog.close();
    };
    try {
      dialog.showModal();
      $('reviewcancel').focus();
    } catch (e) {
      dialog.removeEventListener('close', done);
      reject(e);
    }
  });
}

function record(r, status, date = '', response = '') {
  return {
    timestamp: new Date().toISOString(),
    year,
    id: r.id ?? '',
    professor: r.cells[0],
    escola: r.cells[1],
    turma: r.cells[2],
    disciplina: r.cells[3],
    periodo: r.cells[4],
    motivo: r.reason ?? null,
    categoria: r.reason === undefined ? 'Não lido' : reasonCategory(r.reason),
    resposta: response,
    dataLimite: date,
    status,
  };
}
// Closes the system form after a stop or error before Save, so the list is usable again.
async function closeForm() {
  const f = formFields();
  if (!f) return true;
  const close = button(f.root, 'Fechar');
  if (!close) return false;
  close.click();
  try {
    await waitFor(() => !formFields() && listTable(), 'fechamento do formulário', 6000);
    return true;
  } catch {
    return false;
  }
}
async function processOne(r, date, template, automatic = false) {
  if (stopping) return false;
  // Checked before opening the form. Normally empty: loading the list settles these attempts.
  if (r.duplicate) throw Error('Pedido repetido do mesmo diário: só o primeiro pode ser processado neste carregamento.');
  if (history.some(h => h.status === STATUS.pending && sameDiary(h, r)))
    throw Error(
      'Há uma tentativa sem confirmação para este diário. Recarregue a página (F5) e carregue a lista: o script confere sozinho se ela foi salva.',
    );
  const f = await openRow(r);
  let saveClicked = false;
  try {
    if (automatic && !readAuto()) throw Error('Automação desativada antes do salvamento.');
    if (automatic && history.some(h => h.id === r.id && h.year === year && h.status === STATUS.confirmed))
      throw Error('Este ID já foi confirmado anteriormente. Revise manualmente.');
    if (suite.blankreason && !r.reason.trim())
      throw Error('Motivo vazio: revisão manual necessária. Nenhum salvamento desta solicitação.');
    if (history.some(h => h.id === r.id && h.year === year && h.status === STATUS.pending))
      throw Error(
        'Há uma tentativa sem confirmação para este ID. Recarregue a página (F5) e carregue a lista: o script confere sozinho se ela foi salva.',
      );
    const option = unique(
      [...f.situation.options].filter(o => norm(o.textContent) === 'reabrir diario' && !o.disabled),
      'Reabrir diário',
    );
    if (!option) throw Error('Opção Reabrir diário não encontrada.');
    setField(f.situation, option.value);
    await waitFor(() => usable(f.date) && !f.date.readOnly, 'data habilitada', 5000);
    const response = expandTemplate(template, date, r);
    if (/\{(?:data|hoje|professor|escola|turma|disciplina|periodo|motivo|id|ano|dias)\}/.test(response))
      throw Error('Variável de resposta não resolvida. Confira o modelo.');
    setField(f.date, date);
    setField(f.response, response);
    await sleep(200);
    const latest = formFields();
    if (
      !latest ||
      latest.suffix !== f.suffix ||
      latest.date.value !== date ||
      latest.response.value !== response ||
      latest.situation.value !== option.value ||
      norm(latest.situation.selectedOptions[0]?.textContent) !== 'reabrir diario' ||
      !latest.date.checkValidity()
    )
      throw Error('Campos não conferem antes de salvar.');
    if (stopping || (automatic && !readAuto())) {
      const closed = await closeForm();
      if (!closed) locked = true;
      log(closed ? 'Parado antes de salvar. Nada foi alterado nesta solicitação.' : 'Parado antes de salvar. Feche o formulário manualmente.');
      return false;
    }
    if (!navigator.onLine) throw Error('Sem conexão com a internet. Nada foi salvo nesta solicitação.');
    const entry = { ...record(r, STATUS.pending, date, response), sessao: pageSession };
    history.unshift(entry);
    try {
      await storeHistory();
    } catch (e) {
      history.shift();
      throw Error('Não foi possível gravar histórico local. Nenhum clique em Salvar foi feito nesta solicitação.');
    }
    const alertsBefore = new Set(all(alertSelector).filter(visible));
    latest.save.click();
    saveClicked = true;
    const outcome = await waitFor(
      () => {
        const ok = successAlert();
        if (ok) return { ok };
        const fail = otherAlert(alertsBefore);
        return fail ? { fail } : null;
      },
      'mensagem Solicitação atendida com sucesso',
      25000,
    );
    if (outcome.fail) {
      // The system itself answered with an error: nothing was saved. Close its alert and the form, record it
      // as not saved (free to try again) and stop, showing the system's message.
      const msg = outcome.fail.text;
      outcome.fail.ok?.click();
      await waitFor(() => !otherAlert(alertsBefore), 'fechamento do aviso do sistema', 6000).catch(() => {});
      entry.status = STATUS.notSaved;
      entry.verificacao = 'O sistema respondeu com erro ao salvar: ' + msg;
      await storeHistory();
      saveClicked = false;
      throw Error('O sistema respondeu ao salvar: "' + msg + '". Nada foi salvo nesta solicitação; ela pode ser reaberta de novo.');
    }
    const success = outcome.ok;
    success.ok.click();
    await waitFor(() => !visible(success.root) && !formFields(), 'fechamento da confirmação');
    // Confirmation: the request leaves the list. If the same diary is listed again (a new request arrived
    // meanwhile), the system's success message is the confirmation and the new request stays for later.
    let listSeen = false,
      stillListed = false;
    try {
      await waitFor(
        () => {
          const t = listTable();
          if (!t) return false;
          checkYear(t);
          listSeen = true;
          let now;
          try {
            now = scan(t);
          } catch {
            return false;
          }
          stillListed = now.some(x => x.key === r.key);
          return !stillListed;
        },
        'remoção da solicitação da lista',
        20000,
      );
    } catch (e) {
      if (!/^Tempo esgotado/.test(e.message) || !listSeen || !stillListed) throw e;
      entry.verificacao =
        'O sistema exibiu "Solicitação atendida com sucesso", mas o mesmo diário continuou na lista: provável novo pedido, que fica para o próximo lote.';
      log('Atenção: ' + r.cells[0] + ' | ' + r.cells[3] + ' tem um novo pedido na lista; ele fica para o próximo lote.');
    }
    entry.status = STATUS.confirmed;
    entry.confirmadoEm = new Date().toISOString();
    await storeHistory();
    return true;
  } catch (e) {
    // Before Save nothing changed in the system: close the form so the next attempt starts clean.
    if (!saveClicked) await closeForm();
    e.saveClicked = saveClicked;
    throw e;
  }
}
// Waits for the connection to come back between diaries (never in the middle of a save).
async function waitOnline(maxMs = 10 * 60000) {
  if (navigator.onLine) return;
  log('Sem internet: aguardando a conexão voltar para continuar o lote…');
  const end = Date.now() + maxMs * timeScale;
  while (!navigator.onLine && !stopping && Date.now() < end) await sleep(1000);
  if (!navigator.onLine && !stopping) throw Error('A conexão não voltou em 10 minutos.');
  if (!stopping) {
    log('Conexão restabelecida. Continuando.');
    await sleep(1500);
  }
}
// New requests that appear while a batch runs (other teachers asking) join the end of the queue if they pass
// the batch filters. A filter left on "all" also accepts values that did not exist when the batch started.
// Rows known at the start (including unselected ones and the ones already reopened) are never added.
const autoIncludeLimit = 200;
function batchIncluder(test) {
  if (test || !suite.autoinclude) return null;
  const openDims = filters.map((s, i) => [...filterValues(i).keys()].every(k => s.has(k)));
  const terms = norm($('search').value).split(' ').filter(Boolean);
  const seen = new Set(snapshot.map(r => r.key));
  let added = 0;
  return () => {
    let fresh;
    try {
      const t = listTable();
      if (!t || formFields() || successAlert()) return [];
      checkYear(t);
      fresh = scan(t);
    } catch {
      return [];
    }
    const out = [];
    for (const r of fresh) {
      if (seen.has(r.key) || r.duplicate) continue;
      seen.add(r.key);
      const passes =
        filters.every((s, i) => openDims[i] || s.has(norm(r.cells[i]))) &&
        terms.every(q => norm(r.cells.join(' ')).includes(q));
      if (!passes || added >= autoIncludeLimit) continue;
      added++;
      filters.forEach((s, i) => openDims[i] && s.add(norm(r.cells[i])));
      out.push(r);
    }
    return out;
  };
}
async function runCore(test, automatic = false) {
  if (running || locked || $('review').open) return;
  if (backupBusy) {
    log('Aguarde a configuração ou restauração do backup.');
    return;
  }
  refreshDate();
  const date = $('date').value,
    template = $('response').value;
  if (!date || date < localDate() || !$('date').checkValidity()) {
    log('Escolha uma data válida, igual ou posterior a hoje.');
    return;
  }
  const rows = queue().slice(0, test ? 1 : undefined);
  if (!rows.length) return;
  const previousJob = readStore(jobKey, null);
  if (automatic && previousJob?.remaining?.length) throw Error('Fila anterior exige revisão manual.');
  if (
    previousJob?.remaining?.length &&
    !confirm(
      'Há uma fila anterior não concluída. Este novo lote substituirá a fila local (não o histórico). Continuar?',
    )
  )
    return;
  const requiresReview = !automatic && (!suite.skipconfirmation || !!previousJob?.remaining?.length);
  try {
    if (requiresReview && !(await review(rows, date, template, test))) return;
  } catch (e) {
    log('Não foi possível abrir a confirmação: ' + e.message);
    return;
  }
  if (date < localDate() || (autoDate && date !== defaultDate())) {
    refreshDate();
    log('A data mudou durante a confirmação. Revise e confirme novamente.');
    return;
  }
  const initialHistoryCount = history.length;
  job = {
    year,
    date,
    template,
    rows: rows.map(r => ({ key: r.key, cells: r.cells })),
    remaining: rows.map(r => r.key),
    created: new Date().toISOString(),
  };
  try {
    saveJob();
  } catch (e) {
    log('Fila não pôde ser gravada: ' + e.message);
    return;
  }
  operation = 'batch';
  running = true;
  stopping = false;
  paused = false;
  update();
  progress(0, rows.length);
  let n = 0;
  log(
    automatic
      ? 'Iniciando reabertura automática…'
      : requiresReview
        ? 'Iniciando reabertura…'
        : 'Iniciando reabertura em modo direto…',
    true,
  );
  const include = batchIncluder(test);
  let included = 0;
  const addNew = () => {
    if (!include || stopping) return 0;
    const extra = include();
    for (const x of extra) {
      rows.push(x);
      snapshot.push(x);
      selected.add(x.key);
      job.rows.push({ key: x.key, cells: x.cells });
      job.remaining.push(x.key);
      log('Nova solicitação incluída no lote: ' + x.cells[0] + ' | ' + x.cells[3]);
    }
    if (extra.length) {
      included += extra.length;
      saveJob();
      progress(n, rows.length);
      render();
    }
    return extra.length;
  };
  let stoppedEarly = false;
  try {
    for (let i = 0; ; ) {
      for (; i < rows.length; i++) {
        const r = rows[i];
        while (paused && !stopping) await sleep(200);
        if (stopping) break;
        await waitOnline();
        if (stopping) break;
        log('Abrindo: ' + r.cells[0] + ' | ' + r.cells[3]);
        if (!(await processOne(r, date, template, automatic))) {
          stoppedEarly = true;
          break;
        }
        n++;
        job.remaining = job.remaining.filter(k => k !== r.key);
        saveJob();
        selected.delete(r.key);
        snapshot = snapshot.filter(x => x.key !== r.key);
        progress(n, rows.length);
        render();
        log(`${n} de ${rows.length} confirmados.`);
        addNew();
        await sleep(650);
      }
      if (stopping || stoppedEarly || !include) break;
      // Last look before finishing: requests that arrived while the final diary was being saved.
      await sleep(1500);
      if (!addNew()) break;
    }
    log(
      `${n} de ${rows.length} confirmados` +
        (included ? ` (${plural(included, 'nova incluída', 'novas incluídas')} durante o lote)` : '') +
        `. ${stopping ? 'Interrompido.' : 'Concluído.'}`,
    );
  } catch (e) {
    locked = true;
    const netHint =
      !navigator.onLine || /Tempo esgotado|conex/i.test(e.message)
        ? ' Se a internet caiu: quando voltar, recarregue a página (F5) e carregue a lista. O script confere sozinho o que foi salvo e libera para nova tentativa o que não foi.'
        : '';
    log(
      `INTERROMPIDO: ${e.message}\n${plural(n, 'confirmado', 'confirmados')}.` +
        (e.saveClicked
          ? ' A última solicitação teve o Salvar clicado sem confirmação; ela será conferida depois de recarregar a página (F5).'
          : ' Nada foi salvo na solicitação em que parou.') +
        netHint +
        ' Não haverá nova tentativa automática.',
    );
  } finally {
    running = false;
    stopping = false;
    paused = false;
    operation = '';
    if (job && !job.remaining.length) {
      try {
        localStorage.removeItem(jobKey);
        job = null;
      } catch {}
    }
    renderFilters();
    render();
    renderHistory();
    renderResume();
    if (history.length > initialHistoryCount) {
      finishBackup();
      for (const f of suite.extraformats)
        if (f !== $('backupformat').value || (!backupHandle && !$('backupauto').checked))
          download(history, f, 'backup-completo');
    }
  }
  return n;
}
$('test').onclick = () => run(true);
$('start').onclick = () => run(false);
