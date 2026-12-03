// Aba Solicitações: filtros, lista, leitura de motivos, viewport e controles do painel.
function update() {
  $('launchTitle').textContent = running
    ? paused
      ? 'BobbyEduc · Pausado'
      : 'BobbyEduc · Executando…'
    : monitorVisible.count
      ? 'BobbyEduc · +' + monitorVisible.count + (monitorVisible.count === 1 ? ' nova' : ' novas')
      : 'BobbyEduc Suite' + (snapshot.length ? ' · ' + snapshot.length : '');
  const f = filtered(),
    q = queue();
  $('total').textContent = snapshot.length;
  $('matched').textContent = f.length;
  $('chosen').textContent = q.length;
  const outside = selected.size - q.length;
  $('count').textContent =
    `${q.length} de ${f.length} ${f.length === 1 ? 'selecionada' : 'selecionadas'}` +
    (outside
      ? ` · ${plural(outside, 'selecionada fora dos filtros não será processada', 'selecionadas fora dos filtros não serão processadas')}`
      : '') +
    (year ? ' · Ano ' + year : '');
  const active = filters.filter((s, i) => [...filterValues(i).keys()].some(k => !s.has(k))).length;
  $('filtercount').textContent = active ? plural(active, 'filtro ativo', 'filtros ativos') : 'Todos';
  $('datenote').textContent = autoDate
    ? 'Automático · hoje + ' +
      plural(suite.defaultdays, 'dia corrido', 'dias corridos') +
      (suite.weekend ? ' · ajuste de fim de semana' : '')
    : 'Data personalizada nesta sessão';
  all('[data-days]', shadow).forEach(b =>
    b.setAttribute('aria-pressed', String($('date').value === localDate(+b.dataset.days))),
  );
  $('actiondate').textContent =
    'Data limite: ' + ($('date').value ? brDate($('date').value) : 'não definida');
  $('responsepreview').textContent =
    'Resposta: ' + (expandTemplate($('response').value, $('date').value, q[0]) || '(sem resposta)');
  iconLabel(
    $('start'),
    'unlock',
    q.length ? 'Reabrir ' + plural(q.length, 'diário', 'diários') : 'Reabrir diários',
  );
  const actionHint = $('actionhint'),
    canAct = !running && !locked && q.length > 0;
  // Orange only for a real warning (direct mode); the normal hint stays neutral.
  actionHint.className = canAct && suite.skipconfirmation ? 'warning' : 'hint';
  actionHint.textContent = running
    ? operation === 'scan'
      ? 'Carregando solicitações…'
      : operation === 'reasons'
        ? 'Lendo motivos, sem salvar…'
        : 'Processando reaberturas…'
    : locked
      ? loadedOnce
        ? 'Recarregue a lista antes de continuar.'
        : 'Carregue as solicitações para começar.'
      : !snapshot.length
        ? 'Nenhuma solicitação pendente na lista carregada.'
        : !f.length
          ? 'Nenhuma solicitação corresponde aos filtros.'
          : !q.length
            ? 'Selecione pelo menos uma solicitação visível.'
            : suite.skipconfirmation
              ? 'Modo direto ativo: Reabrir e Testar 1 iniciam alterações reais sem popup (fila anterior exige revisão). Somente selecionadas visíveis.'
              : 'Somente as selecionadas visíveis serão processadas. Testar 1 faz uma reabertura real.';
  $('processcontrols').hidden = !running || operation === 'scan';
  $('pause').hidden = !running || operation !== 'batch';
  $('pause').disabled = !running || operation !== 'batch' || stopping;
  iconLabel($('pause'), paused ? 'play' : 'pause', paused ? 'Continuar' : 'Pausar');
  $('stop').hidden = !running || !['batch', 'reasons'].includes(operation);
  all('button,input,select,textarea', $('work')).forEach(el => (el.disabled = running));
  all('label.item-blocked input', $('work')).forEach(el => (el.disabled = true));
  $('test').disabled = $('start').disabled = running || locked || !q.length;
  $('reasons').disabled = running || locked || !f.length;
  $('export').disabled = running || !snapshot.length;
  $('stop').disabled = !running || !['batch', 'reasons'].includes(operation) || stopping;
  $('historyclear').disabled = running || exclusive;
  all('button,input,select,textarea', $('settings')).forEach(e => (e.disabled = running));
  $('historyexport').disabled = running || !history.length;
  backupControls();
  autoUI();
}
function renderFilters() {
  const holder = $('filters');
  const opened = all('details', holder).map(d => d.open);
  holder.replaceChildren();
  labels.forEach((label, i) => {
    const d = make('details'),
      sum = make('summary', label),
      s = make('input'),
      choices = make('div', undefined, 'choices'),
      actions = make('div', undefined, 'filter-actions'),
      mark = make('button', 'Marcar todos'),
      unmark = make('button', 'Desmarcar todos');
    d.open = !!opened[i];
    s.type = 'search';
    s.placeholder = 'Buscar ' + label.toLowerCase();
    s.setAttribute('aria-label', s.placeholder);
    iconLabel(mark, 'check');
    iconLabel(unmark, 'square');
    actions.append(mark, unmark);
    d.append(sum, s, actions, choices);
    holder.append(d);
    const ordered = [...filterValues(i)].sort((a, b) => a[1].localeCompare(b[1], 'pt-BR', { numeric: true }));
    function count() {
      const n = ordered.filter(([k]) => filters[i].has(k)).length;
      sum.textContent = `${label} · ${n === ordered.length ? 'Todos' : n + '/' + ordered.length}`;
    }
    function paint() {
      count();
      choices.replaceChildren();
      for (const [key, name] of ordered) {
        if (!norm(name).includes(norm(s.value))) continue;
        const l = make('label', undefined, 'choice'),
          c = make('input');
        c.type = 'checkbox';
        c.checked = filters[i].has(key);
        c.disabled = running;
        c.onchange = () => {
          c.checked ? filters[i].add(key) : filters[i].delete(key);
          count();
          render();
        };
        l.append(c, make('span', name));
        choices.append(l);
      }
    }
    s.oninput = paint;
    mark.onclick = () => {
      ordered.forEach(([k]) => filters[i].add(k));
      paint();
      render();
    };
    unmark.onclick = () => {
      filters[i].clear();
      paint();
      render();
    };
    paint();
  });
}
function render() {
  const holder = $('items');
  holder.replaceChildren();
  // The list is only built while "Conferir lista" is open; counters are always updated.
  if (!$('listdetails').open) {
    update();
    return;
  }
  let rows = filtered();
  const frag = document.createDocumentFragment();
  const g = $('group').value;
  if (g !== '')
    rows = rows.slice().sort((a, b) => a.cells[+g].localeCompare(b.cells[+g], 'pt-BR', { numeric: true }));
  let last = null;
  for (const r of rows) {
    if (g !== '' && r.cells[+g] !== last) {
      last = r.cells[+g];
      frag.append(make('div', last, 'group'));
    }
    const l = make('label', undefined, r.duplicate ? 'item item-blocked' : 'item'),
      c = make('input');
    c.type = 'checkbox';
    c.checked = selected.has(r.key);
    c.disabled = !!r.duplicate;
    c.onchange = () => {
      if (r.duplicate) c.checked = false;
      c.checked ? selected.add(r.key) : selected.delete(r.key);
      update();
    };
    const detail = make('span'),
      repeats = suite.recurrence ? repeatCount(r) : 0;
    detail.append(
      make('b', r.cells[0] + (repeats ? ' · ' + plural(repeats, 'reabertura anterior', 'reaberturas anteriores') : '')),
      make('small', `${r.cells[1]} · ${r.cells[2]} · ${r.cells[3]} · Período ${r.cells[4]}`),
      make(
        'span',
        r.reason === undefined ? 'Motivo: ainda não lido' : 'Motivo: ' + (r.reason || '(vazio)'),
        'reason',
      ),
    );
    if (r.duplicate)
      detail.append(make('small', 'Pedido repetido do mesmo diário: bloqueado neste carregamento.', 'warning'));
    l.append(c, detail);
    frag.append(l);
  }
  if (!rows.length) frag.append(make('div', 'Nenhuma solicitação correspondente.', 'item'));
  holder.append(frag);
  update();
}
async function openList() {
  // A form left open by an interrupted batch is closed (closing never saves); a success alert is acknowledged.
  const alert = successAlert();
  if (alert) {
    alert.ok.click();
    await waitFor(() => !successAlert(), 'fechamento do aviso', 6000).catch(() => {});
  }
  const open = formFields();
  const untouched = open && !open.response.value.trim() && open.situation.selectedIndex <= 0;
  if (open && !untouched)
    throw Error('Há um formulário do sistema aberto com dados preenchidos. Feche-o (botão Fechar) e carregue de novo.');
  if (open && !(await closeForm())) throw Error('Feche o formulário do sistema (botão Fechar) e carregue de novo.');
  if (formFields() || successAlert()) throw Error('Feche o formulário ou aviso atual antes de carregar.');
  if (listTable()) return listTable();
  const link = unique(
    all('a').filter(el => usable(el) && /^ver solicitacoes(?:\s*\d+)?$/.test(norm(txt(el)))),
    'Ver solicitações',
  );
  if (!link) throw Error('Abra a lista manualmente.');
  link.click();
  return waitFor(listTable, 'abertura da lista');
}
function checkYear(table) {
  if (year && currentYear(table) !== year) throw Error('Ano exibido mudou ou não pôde ser confirmado.');
}
function freshRow(r) {
  if (formFields() || successAlert()) throw Error('Existe um formulário/aviso aberto.');
  const t = listTable();
  if (!t) throw Error('A lista não está visível.');
  checkYear(t);
  const fresh = scan(t).find(v => v.key === r.key);
  if (!fresh) throw Error('Solicitação não está mais na lista.');
  return fresh;
}
async function openRow(r) {
  freshRow(r).action.click();
  const f = await waitFor(formFields, 'formulário da solicitação');
  if (r.id && r.id !== f.suffix) throw Error('ID mudou desde a leitura do motivo. Recarregue a lista.');
  const m = document.getElementById('text_solicitacao' + f.suffix);
  if (!m || !f.root.contains(m) || !visible(m)) throw Error('Campo de motivo não encontrado no formulário.');
  if (r.reason !== undefined && r.reason !== m.value)
    throw Error('O motivo mudou desde a leitura. Recarregue e revise antes de autorizar.');
  r.id = f.suffix;
  r.reason = m.value;
  return f;
}
async function readReasons() {
  if (running || locked) return;
  const rows = filtered();
  operation = 'reasons';
  running = true;
  stopping = false;
  update();
  progress(0, rows.length);
  log('Lendo motivos sem salvar…', true);
  let n = 0;
  try {
    for (const r of rows) {
      if (stopping) break;
      if (r.reason === undefined) {
        const f = await openRow(r);
        const close = button(f.root, 'Fechar');
        if (!close) throw Error('Botão Fechar não encontrado. Feche manualmente.');
        close.click();
        await waitFor(() => !formFields() && listTable(), 'fechamento do formulário');
        freshRow(r);
      }
      n++;
      progress(n, rows.length);
      render();
      log(`${n}/${rows.length}: ${r.cells[0]}`);
      await sleep(300);
    }
    log(`${n} de ${plural(rows.length, 'motivo lido', 'motivos lidos')}. Nenhum diário foi salvo nesta operação.`);
  } catch (e) {
    locked = true;
    log(
      'Leitura interrompida: ' +
        e.message +
        ' Feche avisos/formulários e recarregue. Nenhum clique em Salvar foi feito.',
    );
  } finally {
    running = false;
    stopping = false;
    operation = '';
    render();
  }
}
$('scan').onclick = async () => {
  if (running) return;
  loadedOnce = true;
  paused = false;
  monitorVisible.last = '';
  monitorVisible.count = 0;
  operation = 'scan';
  running = true;
  stopping = false;
  locked = true;
  snapshot = [];
  selected.clear();
  filters.forEach(s => s.clear());
  $('search').value = '';
  renderFilters();
  render();
  try {
    const t = await openList();
    snapshot = scan(t);
    year = currentYear(t);
    resetFilters();
    snapshot.forEach(r => r.duplicate || selected.add(r.key));
    locked = false;
    const settled = await reconcileUncertain();
    log(
      snapshot.length
        ? (selected.size === snapshot.length
            ? `${snapshot.length === 1 ? '1 solicitação carregada e selecionada' : snapshot.length + ' solicitações carregadas e selecionadas'}.`
            : `${plural(snapshot.length, 'solicitação carregada', 'solicitações carregadas')}, ${plural(selected.size, 'selecionada', 'selecionadas')}.`) +
          ' Desmarque as que não desejar reabrir.'
        : 'Nenhuma solicitação pendente na lista carregada. Recarregue quando houver novas solicitações.',
      true,
    );
    if (settled?.done || settled?.retry)
      log(
        'Tentativas interrompidas conferidas: ' +
          plural(settled.done, 'já tinha sido salva', 'já tinham sido salvas') +
          ' (saíram da lista), ' +
          plural(settled.retry, 'não foi salva', 'não foram salvas') +
          ' e ' +
          (settled.retry === 1 ? 'está liberada' : 'estão liberadas') +
          ' para reabrir de novo.',
      );
    if (settled?.samePage)
      log(
        plural(settled.samePage, 'tentativa sem confirmação', 'tentativas sem confirmação') +
          ' nesta página: recarregue a página (F5) para o script conferir com a lista atualizada do sistema. Os outros diários podem ser reabertos normalmente.',
      );
    if (settled?.recent)
      log(
        plural(settled.recent, 'tentativa recente', 'tentativas recentes') +
          ' ainda pode estar em andamento no sistema: aguarde 1 minuto, recarregue a página (F5) e carregue de novo.',
      );
    const dups = snapshot.filter(r => r.duplicate).length;
    if (dups)
      log(
        plural(dups, 'pedido repetido', 'pedidos repetidos') +
          ' do mesmo diário (mesmos cinco campos) ' +
          (dups === 1 ? 'ficou bloqueado' : 'ficaram bloqueados') +
          '. Só o primeiro de cada diário é reaberto agora; o repetido pode ser tratado no próximo carregamento.',
      );
  } catch (e) {
    loadedOnce = false;
    log('ERRO: ' + e.message, true);
  } finally {
    running = false;
    operation = '';
    renderFilters();
    render();
    progress(0, 0);
    renderResume();
  }
};
$('search').oninput = render;
$('listdetails').addEventListener('toggle', () => render());
$('group').onchange = () => {
  savePrefs();
  render();
};
$('clearfilters').onclick = () => {
  resetFilters();
  $('search').value = '';
  renderFilters();
  render();
};
$('all').onclick = () => {
  filtered().forEach(r => r.duplicate || selected.add(r.key));
  render();
};
$('none').onclick = () => {
  selected.clear();
  render();
};
$('reasons').onclick = readReasons;
function fitViewport() {
  const vv = window.visualViewport,
    vw = Math.max(1, vv?.width || document.documentElement.clientWidth || innerWidth),
    vh = Math.max(1, vv?.height || innerHeight),
    left = vv?.offsetLeft || 0,
    top = vv?.offsetTop || 0;
  const narrow = vw <= 700,
    short = vh <= 480,
    gap = narrow || short ? 8 : 16,
    free = !!(suite.drag && !narrow),
    dock = effectiveDock(narrow),
    // The 85 px top offset keeps the default top-right dock clear of the BobbyEduc header.
    topGap = free || dock[0] === 'b' || narrow || short || vh < 650 ? gap : 85,
    expanded = !$('panel').hidden;
  host.toggleAttribute('data-be-narrow', narrow);
  host.toggleAttribute('data-be-smallpanel', Math.min(narrow ? vw : suite.panelwidth, vw - 2 * gap) < 450);
  host.toggleAttribute('data-be-xs', Math.min(narrow ? vw : suite.panelwidth, vw - 2 * gap) < 360);
  host.toggleAttribute('data-be-short', short);
  host.toggleAttribute('data-be-tiny', vh < 260);
  for (const [key, value] of Object.entries({
    '--be-vw': vw,
    '--be-vh': vh,
    '--be-left': left,
    '--be-top-offset': top,
    '--be-gap': gap,
    '--be-top-gap': topGap,
    '--be-target': expanded ? (narrow ? vw : suite.panelwidth) : 215,
  }))
    host.style.setProperty(key, value + 'px');
  host.style.setProperty(
    '--be-width',
    'min(var(--be-target),max(1px,calc(var(--be-vw) - 2 * var(--be-gap) - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px))))',
  );
  host.style.setProperty(
    '--be-available-height',
    'max(1px,calc(var(--be-vh) - var(--be-top-gap) - var(--be-gap) - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px)))',
  );
  host.style.width = 'var(--be-width)';
  host.style.maxWidth = 'none';
  const g = hostBounds(),
    d = free ? suite.drag : null,
    r = host.getBoundingClientRect(),
    clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  // A free position keeps its distance to the chosen side and to the top, so opening or closing the panel
  // (which changes its size) never moves it; it is only pulled back inside the screen when needed.
  const x = d
    ? clamp(d.side === 'r' ? left + vw - d.dx - r.width : left + d.dx, g.minX, g.maxX)
    : dock[1] === 'l'
      ? g.minX
      : g.maxX;
  const y = d ? clamp(top + d.dy, g.minY, g.maxY) : dock[0] === 'b' ? g.maxY : Math.min(g.minY + topGap - gap, g.maxY);
  host.style.left = x + 'px';
  host.style.top = y + 'px';
}
// "Automático": bottom-left on phones (clear of the system's menu button), top-right on computers.
function effectiveDock(narrow) {
  return suite.dock === 'auto' ? (narrow ? 'bl' : 'tr') : suite.dock;
}
// Area where the host fits inside the visual viewport, respecting the gap and the safe areas.
function safeInsets() {
  const cs = getComputedStyle(safeProbe);
  return ['Top', 'Right', 'Bottom', 'Left'].map(k => parseFloat(cs['padding' + k]) || 0);
}
function hostBounds() {
  const vv = window.visualViewport,
    vw = vv?.width || document.documentElement.clientWidth || innerWidth,
    vh = vv?.height || innerHeight,
    left = vv?.offsetLeft || 0,
    top = vv?.offsetTop || 0,
    gap = parseFloat(host.style.getPropertyValue('--be-gap')) || 8,
    [st, sr, sb, sl] = safeInsets(),
    r = host.getBoundingClientRect();
  const minX = left + gap + sl,
    minY = top + gap + st;
  return {
    minX,
    minY,
    maxX: Math.max(minX, left + vw - gap - sr - r.width),
    maxY: Math.max(minY, top + vh - gap - sb - r.height),
  };
}
const safeProbe = document.createElement('div');
safeProbe.style.cssText =
  'position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';
shadow.append(safeProbe);
// Drag the panel by its header (not on narrow screens, where it uses the full width).
const panelHeader = shadow.querySelector('header');
let dragging = null;
panelHeader.addEventListener('pointerdown', e => {
  if (e.button !== 0 || e.target.closest('button') || host.hasAttribute('data-be-narrow')) return;
  const r = host.getBoundingClientRect();
  dragging = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top, x0: e.clientX, y0: e.clientY, moved: false };
  panelHeader.setPointerCapture(e.pointerId);
});
panelHeader.addEventListener('pointermove', e => {
  if (!dragging || e.pointerId !== dragging.id) return;
  // A click with a slight hand tremor is not a drag: only a real movement (5 px) moves the panel.
  if (!dragging.moved && Math.hypot(e.clientX - dragging.x0, e.clientY - dragging.y0) < 5) return;
  const g = hostBounds();
  dragging.moved = true;
  host.style.left = Math.min(g.maxX, Math.max(g.minX, e.clientX - dragging.dx)) + 'px';
  host.style.top = Math.min(g.maxY, Math.max(g.minY, e.clientY - dragging.dy)) + 'px';
});
function endDrag(e) {
  if (!dragging || e.pointerId !== dragging.id) return;
  const moved = dragging.moved;
  dragging = null;
  if (!moved) return;
  const vv = window.visualViewport,
    vw = vv?.width || document.documentElement.clientWidth || innerWidth,
    left = vv?.offsetLeft || 0,
    top = vv?.offsetTop || 0,
    r = host.getBoundingClientRect();
  const side = r.left + r.width / 2 > left + vw / 2 ? 'r' : 'l';
  suite.drag = {
    side,
    dx: Math.max(0, Math.round(side === 'r' ? left + vw - r.right : r.left - left)),
    dy: Math.max(0, Math.round(r.top - top)),
  };
  saveSuite();
}
panelHeader.addEventListener('pointerup', endDrag);
panelHeader.addEventListener('pointercancel', endDrag);
panelHeader.addEventListener('dblclick', e => {
  if (e.target.closest('button')) return;
  suite.drag = null;
  saveSuite();
  fitViewport();
});
let viewportFrame = 0;
function scheduleViewport() {
  if (viewportFrame) return;
  viewportFrame = requestAnimationFrame(() => {
    viewportFrame = 0;
    fitViewport();
  });
}
window.addEventListener('resize', scheduleViewport, { passive: true });
// Bottom docks and free positions depend on the panel height, which changes with tabs and sections.
if (typeof ResizeObserver === 'function') new ResizeObserver(scheduleViewport).observe(host);
window.addEventListener('orientationchange', scheduleViewport, { passive: true });
window.visualViewport?.addEventListener('resize', scheduleViewport, { passive: true });
window.visualViewport?.addEventListener('scroll', scheduleViewport, { passive: true });
function setExpanded(expanded) {
  $('panel').hidden = !expanded;
  $('launcher').hidden = expanded;
  fitViewport();
  $('launcher').setAttribute('aria-expanded', String(expanded));
  (expanded ? $('toggle') : $('launcher')).focus({ preventScroll: true });
}
$('launcher').onclick = () => {
  setExpanded(true);
  if (!readAuto() && !loadedOnce && suite.autoload && !running && !exclusive) $('scan').click();
};
$('toggle').onclick = () => setExpanded(false);
$('theme').onclick = () => {
  suite.themechoice = $('panel').classList.contains('dark') ? 'light' : 'dark';
  $('themechoice').value = suite.themechoice;
  applyAppearance();
  saveSuite();
  savePrefs();
};
$('pause').onclick = () => {
  if (!running || operation !== 'batch' || stopping) return;
  paused = !paused;
  update();
  log(paused ? 'Pausa após a solicitação atual.' : 'Continuando.');
};
$('stop').onclick = () => {
  if (!running || !['batch', 'reasons'].includes(operation) || stopping) return;
  if (readAuto()) stopAuto('Automação desativada pelo operador.', true);
  stopping = true;
  update();
  log('Parada solicitada.');
};
function refreshDate() {
  const today = localDate();
  if (today !== dateDay) {
    dateDay = today;
    $('date').min = today;
    if (autoDate) $('date').value = defaultDate();
    update();
  }
}
setInterval(() => {
  if (!running && !$('review').open) refreshDate();
}, 30000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !running && !$('review').open) refreshDate();
});
$('date').onchange = () => {
  autoDate = false;
  update();
};
$('response').oninput = () => {
  savePrefs();
  update();
};
all('[data-days]', shadow).forEach(
  b =>
    (b.onclick = () => {
      refreshDate();
      autoDate = Number(b.dataset.days) === suite.defaultdays && !suite.weekend;
      $('date').value = localDate(Number(b.dataset.days));
      update();
    }),
);
