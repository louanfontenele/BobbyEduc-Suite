// Modelos, regras, painel de indicadores, impressão, retomada, aparência e ajustes.
// Suite v3: optional management tools, not prerequisites for reopening.
function expandTemplate(template, date, r) {
  return fillTemplate(template, { date, today: localDate(), cells: r?.cells, reason: r?.reason, id: r?.id, year });
}
function sameDiary(h, r) {
  return (
    (!year || h.year === year) &&
    [h.professor, h.escola, h.turma, h.disciplina, h.periodo].every((v, i) => norm(v) === norm(r.cells[i]))
  );
}
// Confirmed reopenings per diary (five table fields), rebuilt only when the history changes.
let repeatCache = { version: -1, byYear: new Map(), any: new Map() };
function repeatCount(r) {
  if (repeatCache.version !== historyVersion) {
    const byYear = new Map(),
      any = new Map();
    for (const h of history) {
      if (h.status !== STATUS.confirmed) continue;
      const k = JSON.stringify([h.professor, h.escola, h.turma, h.disciplina, h.periodo].map(norm));
      any.set(k, (any.get(k) || 0) + 1);
      const ky = h.year + '|' + k;
      byYear.set(ky, (byYear.get(ky) || 0) + 1);
    }
    repeatCache = { version: historyVersion, byYear, any };
  }
  const k = JSON.stringify(r.cells.slice(0, 5).map(norm));
  return (year ? repeatCache.byYear.get(year + '|' + k) : repeatCache.any.get(k)) || 0;
}
async function editNote(r) {
  if (running || exclusive || backupBusy) return;
  const value = prompt('Observação interna (não é enviada ao BobbyEduc):', r.observacao || '');
  if (value === null) return;
  const old = r.observacao;
  r.observacao = value.slice(0, 4000);
  try {
    await storeHistory();
    renderHistory();
  } catch (e) {
    r.observacao = old;
    log('Não foi possível salvar observação: ' + e.message);
  }
}
function inPeriod(r, period) {
  if (period === 'all') return true;
  const d = new Date(r.timestamp);
  if (!Number.isFinite(+d)) return false;
  const today = new Date();
  if (period === 'month') return d.getFullYear() === today.getFullYear() && d.getMonth() === today.getMonth();
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 6);
  cutoff.setHours(0, 0, 0, 0);
  return d >= cutoff && d <= today;
}
function renderDashboard() {
  const rows = history.filter(r => inPeriod(r, $('dashperiod').value)),
    ok = rows.filter(r => r.status === STATUS.confirmed),
    uncertain = rows.filter(r => r.status === STATUS.pending);
  const stats = $('dashstats');
  stats.replaceChildren();
  const metrics = [
    ['Confirmadas', ok.length],
    ['Professores', new Set(ok.map(r => norm(r.professor))).size],
    ['Escolas', new Set(ok.map(r => norm(r.escola))).size],
    ['Na lista', snapshot.length],
    ['Sem confirmação', uncertain.length],
    ['Não salvas', rows.filter(r => r.status === STATUS.notSaved).length],
    ['Tempo manual estimado', Math.round((ok.length * suite.seconds) / 60) + ' min'],
  ];
  for (const [label, value] of metrics) {
    const item = make('div');
    item.append(make('small', label), make('b', String(value)));
    stats.append(item);
  }
  function bars(root, data, label) {
    root.replaceChildren(make('h3', label));
    const max = Math.max(1, ...data.map(x => x[1]));
    for (const [name, n] of data) {
      const row = make('div', undefined, 'row'),
        bar = make('div', undefined, 'dashbar'),
        fill = make('i');
      fill.style.width = (100 * n) / max + '%';
      bar.append(fill);
      row.append(make('small', name), make('b', String(n)), bar);
      root.append(row);
    }
    if (!data.length) root.append(make('small', 'Sem dados no período.'));
  }
  function group(key) {
    const m = new Map();
    for (const r of ok) {
      const k = key(r);
      m.set(k, (m.get(k) || 0) + 1);
    }
    return [...m];
  }
  bars(
    $('dashchart'),
    group(r => new Date(r.timestamp).toLocaleDateString('pt-BR'))
      .sort((a, b) => a[0].split('/').reverse().join('').localeCompare(b[0].split('/').reverse().join('')))
      .slice(-14),
    'Últimos dias com registros',
  );
  bars(
    $('dashrank'),
    group(r => r.escola || 'Não identificada')
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8),
    'Escolas · maiores volumes',
  );
  bars(
    $('dashteachers'),
    group(r => r.professor || 'Não identificado')
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8),
    'Professores · maiores volumes',
  );
  bars(
    $('dashreasons'),
    group(r => reasonCategory(r.motivo)).sort((a, b) => b[1] - a[1]),
    'Categorias de motivo (heurística)',
  );
}
$('dashperiod').onchange = renderDashboard;
function printReport(rows) {
  if (!rows.length) {
    log('Sem registros para imprimir.');
    return;
  }
  const w = window.open('', '_blank');
  if (!w) {
    log('Permita o popup de impressão ou exporte HTML.');
    return;
  }
  try {
    w.opener = null;
    const d = w.document;
    d.title = 'BobbyEduc — Histórico';
    const style = d.createElement('style');
    style.textContent =
      'body{font:12px system-ui;color:#111827;margin:24px}article{break-inside:avoid;border-bottom:1px solid #bbb;padding:10px 0}p{white-space:pre-wrap;overflow-wrap:anywhere;margin:4px 0}h1{font-size:20px}@media print{button{display:none}}';
    d.head.append(style);
    const h = d.createElement('h1');
    h.textContent = 'BobbyEduc — Histórico (' + rows.length + ')';
    d.body.append(h);
    const button = d.createElement('button');
    button.textContent = 'Imprimir / Salvar como PDF';
    button.onclick = () => w.print();
    d.body.append(button);
    for (const r of rows) {
      const a = d.createElement('article');
      for (const [k, label] of columns) {
        const p = d.createElement('p');
        p.textContent = label + ': ' + cell(r, k);
        a.append(p);
      }
      d.body.append(a);
    }
  } catch (e) {
    w.close();
    log('Impressão indisponível: ' + e.message);
  }
}
function saveJob() {
  localStorage.setItem(jobKey, JSON.stringify(job));
}
function renderResume() {
  job = readStore(jobKey, null);
  const valid = job && Array.isArray(job.remaining) && Array.isArray(job.rows) && job.remaining.length;
  $('resumearea').hidden = !valid;
  if (valid)
    $('resumetext').textContent =
      `Lote anterior interrompido: ${plural(job.remaining.length, 'solicitação restante', 'solicitações restantes')}. Conferir restantes carrega a lista, verifica o que já foi salvo e seleciona só o que falta.`;
}
$('resumedismiss').onclick = () => {
  if (running) return;
  if (confirm('Descartar a fila local? O histórico e os diários não serão alterados.')) {
    localStorage.removeItem(jobKey);
    renderResume();
  }
};
$('resumebtn').onclick = async () => {
  if (running) return;
  const saved = readStore(jobKey, null);
  if (!saved || !Array.isArray(saved.remaining)) return;
  await $('scan').onclick();
  if (locked) return;
  if (!saved.year || saved.year !== year) {
    log('Ano do lote anterior não pôde ser conferido. Retome manualmente.');
    return;
  }
  const remaining = new Set(saved.remaining);
  selected = new Set(
    snapshot
      .filter(r => !r.duplicate && remaining.has(r.key) && !history.some(h => h.status === STATUS.pending && sameDiary(h, r)))
      .map(r => r.key),
  );
  if (!selected.size) {
    // Nothing of the old queue is pending anymore: it was finished (or answered elsewhere).
    localStorage.removeItem(jobKey);
    renderResume();
    snapshot.forEach(r => r.duplicate || selected.add(r.key));
    render();
    log('A fila anterior já terminou: nenhuma das restantes continua pendente. A fila foi encerrada; a lista atual está selecionada.');
    return;
  }
  if (typeof saved.date === 'string' && saved.date >= localDate()) {
    $('date').value = saved.date;
    autoDate = false;
  }
  if (typeof saved.template === 'string') $('response').value = saved.template;
  render();
  log(
    `${plural(selected.size, 'restante selecionada', 'restantes selecionadas')}. Confira a data e clique em Reabrir. As que já saíram da lista não foram selecionadas.`,
  );
};
async function run(test) {
  if (readAuto() || exclusive || running || $('review').open) return;
  exclusive = true;
  try {
    if (!navigator.locks?.request) {
      log('Este navegador não oferece trava entre abas. Use uma única aba; confirme para continuar.');
      if (
        !confirm(
          'Não foi possível verificar outras abas. Confirma que apenas esta aba está executando a automação?',
        )
      )
        return;
      await reloadHistory();
      await runCore(test);
      return;
    }
    await navigator.locks.request('bobbyeduc-reabertura-write', { ifAvailable: true }, async lock => {
      if (!lock) {
        log('Outra aba está processando um lote.');
        return;
      }
      await reloadHistory();
      await runCore(test);
    });
  } catch (e) {
    log('Execução não iniciada: ' + e.message);
  } finally {
    exclusive = false;
    update();
  }
}
window.addEventListener('storage', e => {
  if (!running && !exclusive && e.key === storageKey && historyStore.backend === 'localStorage') {
    history = readStore(storageKey, []);
    if (!Array.isArray(history)) history = [];
    historyVersion++;
    renderHistory();
    if (!$('dashboard').hidden) renderDashboard();
  }
  if (!running && !exclusive && e.key === jobKey) renderResume();
});
const media = matchMedia('(prefers-color-scheme: dark)');
function applyAppearance() {
  $('panel').classList.toggle(
    'dark',
    suite.themechoice === 'dark' || (suite.themechoice === 'auto' && media.matches),
  );
  $('panel').classList.toggle('compact', suite.compact);
  $('theme').replaceChildren(uiIcon($('panel').classList.contains('dark') ? 'sun' : 'moon'));
  $('panelwidthvalue').textContent = suite.panelwidth + ' px';
  fitViewport();
}
$('panelwidth').oninput = () => {
  $('panelwidthvalue').textContent = $('panelwidth').value + ' px';
};
$('dockreset').onclick = () => {
  suite.drag = null;
  saveSuite();
  fitViewport();
};
media.addEventListener?.('change', applyAppearance);
const boolSettings = [
    'autoload',
    'skipconfirmation',
    'monitor',
    'sound',
    'weekend',
    'blankreason',
    'recurrence',
    'compact',
    'notify',
    'autoinclude',
  ],
  numericSettings = ['monitorinterval', 'defaultdays', 'seconds', 'panelwidth'];
function fillSettings() {
  $('autoevery').value = suite.autoevery;
  $('autounit').value = suite.autounit;
  autoIntervalUI();
  for (const k of boolSettings) $(k).checked = suite[k];
  for (const k of [...numericSettings, 'themechoice', 'dock']) $(k).value = suite[k];
  applyAppearance();
  paintModels();
  paintProfiles();
  paintRules();
  paintExtras();
}
for (const k of [...boolSettings, ...numericSettings, 'themechoice', 'dock'])
  $(k).onchange = () => {
    const prev = suite[k];
    if (
      k === 'skipconfirmation' &&
      $(k).checked &&
      !prev &&
      !confirm(
        'Ativar modo direto? Clicar em Reabrir ou Testar 1 iniciará alterações reais imediatamente, sem o popup de confirmação. Você pode desativar esta opção a qualquer momento.',
      )
    ) {
      $(k).checked = false;
      return;
    }
    suite = validSettings({
      ...suite,
      [k]: boolSettings.includes(k)
        ? $(k).checked
        : numericSettings.includes(k)
          ? Number($(k).value)
          : $(k).value,
    });
    if (k === 'dock') suite.drag = null;
    saveSuite();
    applyAppearance();
    if ((k === 'weekend' || k === 'defaultdays') && autoDate) $('date').value = defaultDate();
    $(k)[boolSettings.includes(k) ? 'checked' : 'value'] = suite[k];
    render();
  };
function editableList(root, items, title, remove, apply) {
  root.replaceChildren();
  items.forEach((item, i) => {
    const row = make('div', undefined, 'row');
    row.append(make('span', title(item)));
    if (apply) {
      const b = make('button', 'Usar');
      iconLabel(b, 'check');
      b.onclick = () => {
        if (!running) apply(item);
      };
      row.append(b);
    }
    const del = make('button', 'Excluir');
    iconLabel(del, 'trash');
    del.onclick = () => {
      if (!running) remove(i);
    };
    row.append(del);
    root.append(row);
  });
}
function paintModels() {
  const pick = $('templatepick');
  pick.replaceChildren();
  const placeholder = make('option', 'Escolher modelo');
  placeholder.value = '';
  pick.append(placeholder);
  suite.models.forEach((m, i) => {
    const o = make('option', m.name);
    o.value = String(i);
    pick.append(o);
  });
  editableList(
    $('modelitems'),
    suite.models,
    m => m.name,
    i => {
      suite.models.splice(i, 1);
      saveSuite();
      paintModels();
    },
    m => {
      $('response').value = m.text;
      savePrefs();
      update();
      tab('work');
    },
  );
}
$('modelsav').onclick = () => {
  const name = $('modelname').value.trim(),
    text = $('modeltext').value;
  if (!name || !text) return;
  suite.models = suite.models.filter(m => norm(m.name) !== norm(name));
  suite.models.push({ name: name.slice(0, 100), text: text.slice(0, 4000) });
  saveSuite();
  paintModels();
  $('modelname').value = '';
  $('modeltext').value = '';
};
$('templatepick').onchange = () => {
  if ($('templatepick').value === '') return;
  const m = suite.models[+$('templatepick').value];
  if (m) {
    $('response').value = m.text;
    savePrefs();
    update();
  }
};
function paintProfiles() {
  editableList(
    $('profileitems'),
    suite.profiles,
    p => p.name,
    i => {
      suite.profiles.splice(i, 1);
      saveSuite();
      paintProfiles();
    },
    p => {
      p.filters.forEach((f, i) => {
        filters[i].clear();
        for (const k of filterValues(i).keys()) if (f === null || f.includes(k)) filters[i].add(k);
      });
      $('search').value = p.search;
      renderFilters();
      render();
      tab('work');
    },
  );
}
$('profilesav').onclick = () => {
  const name = $('profilename').value.trim();
  if (!name || !snapshot.length) {
    log('Carregue a lista antes de salvar um perfil.');
    return;
  }
  suite.profiles = suite.profiles.filter(p => norm(p.name) !== norm(name));
  suite.profiles.push({
    name,
    filters: filters.map((f, i) => (f.size === filterValues(i).size ? null : [...f])),
    search: $('search').value,
  });
  saveSuite();
  paintProfiles();
  $('profilename').value = '';
};
function paintRules() {
  editableList(
    $('ruleitems'),
    suite.rules,
    r => (labels[r.field] || 'Motivo') + ' contém ' + r.value + ' → +' + r.days + ' dias',
    i => {
      suite.rules.splice(i, 1);
      saveSuite();
      paintRules();
    },
  );
}
$('rulesav').onclick = () => {
  const value = $('rulevalue').value.trim(),
    days = Number($('ruledays').value),
    field = Number($('rulefield').value);
  if (!value || !Number.isInteger(days) || days < 0 || days > 30) return;
  suite.rules.push({ field, value, days });
  saveSuite();
  paintRules();
  $('rulevalue').value = '';
};
$('rulesuggest').onclick = () => {
  const matches = queue().flatMap(r =>
    suite.rules
      .filter(rule => norm(rule.field === 5 ? r.reason : r.cells[rule.field]).includes(norm(rule.value)))
      .map(rule => r.cells[0] + ' · ' + r.cells[3] + ' → ' + brDate(localDate(rule.days))),
  );
  $('ruleoutput').textContent = matches.length
    ? matches.slice(0, 30).join('\n') + (matches.length > 30 ? '\n… +' + (matches.length - 30) : '')
    : 'Nenhuma regra corresponde à seleção atual.';
};
function paintExtras() {
  $('extraformats').replaceChildren();
  for (const [k, label] of Object.entries(backupFormats)) {
    const row = make('label', undefined, 'choice'),
      c = make('input');
    c.type = 'checkbox';
    c.checked = suite.extraformats.includes(k);
    c.disabled = running;
    c.onchange = () => {
      if (running) return;
      suite.extraformats = c.checked
        ? [...new Set([...suite.extraformats, k])]
        : suite.extraformats.filter(x => x !== k);
      saveSuite();
    };
    row.append(c, make('span', label));
    $('extraformats').append(row);
  }
}
$('configexport').onclick = () => {
  const a = make('a'),
    url = URL.createObjectURL(
      new Blob([JSON.stringify({ suite, response: $('response').value }, null, 2)], {
        type: 'application/json',
      }),
    );
  a.href = url;
  a.download = 'BobbyEduc-config.json';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
};
$('configimport').onclick = () => {
  if (!running) $('configfile').click();
};
$('configfile').onchange = async () => {
  const file = $('configfile').files[0];
  $('configfile').value = '';
  if (!file || running) return;
  try {
    if (file.size > 1024 * 1024) throw Error('Arquivo grande demais.');
    const data = JSON.parse(await file.text());
    if (!data.suite || typeof data.suite !== 'object') throw Error('Arquivo inválido.');
    if (!confirm('Substituir ajustes locais? O histórico não será alterado.')) return;
    if (running) return;
    suite = validSettings({ ...data.suite, skipconfirmation: false });
    if (typeof data.response === 'string') $('response').value = data.response.slice(0, 4000);
    saveSuite();
    savePrefs();
    fillSettings();
    if (autoDate) $('date').value = defaultDate();
    render();
  } catch (e) {
    log('Importação: ' + e.message);
  }
};
// Anonymized structure of the host page, to build test fixtures identical to the real system.
// Keeps tags, ids, classes, types, roles, ARIA, inline handlers and short interface labels (buttons, headers,
// options); replaces every other text and typed value with generic characters. Live visibility is recorded
// in data-be-hidden, since the system's stylesheets are not included.
const captureKeepText = new Set(['BUTTON', 'TH', 'LABEL', 'OPTION', 'LEGEND', 'SUMMARY', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6']);
const captureKeepAttr = /^(id|class|type|name|role|for|disabled|readonly|checked|selected|multiple|hidden|style|tabindex|colspan|rowspan|placeholder|min|max|step|maxlength|title|aria-[\w-]+|on[a-z]+|data-toggle|data-target|data-dismiss|data-bs-[\w-]+)$/;
function captureStructure() {
  const clone = document.documentElement.cloneNode(true);
  const src = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT),
    dst = document.createTreeWalker(clone, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  const drop = [];
  for (let a = src.currentNode, b = dst.currentNode; a && b; a = src.nextNode(), b = dst.nextNode()) {
    if (a.nodeType === Node.TEXT_NODE) {
      const owner = a.parentElement,
        label = owner?.closest('button, th, label, option, legend, summary, h1, h2, h3, h4, h5, h6, a');
      // Interface labels are kept; links only outside table cells (cells may hold names).
      const keep =
        label &&
        (captureKeepText.has(label.tagName) ||
          (label.tagName === 'A' && !owner.closest('td') && txt(label).length <= 40));
      if (!keep && !/^(STYLE|SCRIPT)$/.test(owner?.tagName)) b.nodeValue = anonymizeText(a.nodeValue);
      continue;
    }
    if (a === host || /^(SCRIPT|NOSCRIPT|IFRAME|OBJECT|EMBED|STYLE|LINK|META|IMG|VIDEO|AUDIO|CANVAS)$/.test(a.tagName)) {
      drop.push(b);
      continue;
    }
    for (const attr of [...b.attributes]) {
      if (attr.name === 'href') b.setAttribute('href', attr.value.startsWith('#') ? attr.value : '#');
      else if (attr.name === 'value') b.setAttribute('value', a.type === 'date' || a.type === 'number' || a.tagName === 'OPTION' ? attr.value : anonymizeText(attr.value));
      else if (!captureKeepAttr.test(attr.name)) b.removeAttribute(attr.name);
      // Inside table rows (data), tooltips and quoted strings of inline handlers may carry names.
      else if (a.closest('td')) {
        if (/^(title|placeholder|aria-label|aria-description)$/.test(attr.name)) b.setAttribute(attr.name, anonymizeText(attr.value));
        else if (/^on/.test(attr.name)) b.setAttribute(attr.name, attr.value.replace(/(['"])(.*?)\1/g, (m, q, v) => q + anonymizeText(v) + q));
      }
    }
    if (a.tagName === 'INPUT' && a.type !== 'password' && !['checkbox', 'radio', 'button', 'submit'].includes(a.type))
      b.setAttribute('value', a.type === 'date' || a.type === 'number' ? a.value : anonymizeText(a.value));
    if (a.tagName === 'INPUT' && a.type === 'password') b.removeAttribute('value');
    if (a.tagName === 'TEXTAREA') b.textContent = anonymizeText(a.value);
    if (a.tagName === 'SELECT') b.setAttribute('data-be-selected', String(a.selectedIndex));
    if (!/^(HEAD|OPTION|OPTGROUP|BR|WBR)$/.test(a.tagName) && a.parentElement && visible(a.parentElement) && !visible(a))
      b.setAttribute('data-be-hidden', '1');
  }
  for (const n of drop) n.remove();
  const stamp = new Date().toISOString();
  return `<!doctype html>\n<!-- BobbyEduc Suite ${VERSION}: estrutura anonimizada capturada em ${stamp} · caminho ${xml(location.pathname)} -->\n${clone.outerHTML}`;
}
$('capture').onclick = () => {
  try {
    const blob = new Blob([captureStructure()], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob),
      a = make('a');
    a.href = url;
    a.download = `BobbyEduc-estrutura-${localDate()}-${Date.now()}.html`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    log('Estrutura anonimizada baixada. Confira o arquivo antes de enviar. Nenhum diário foi alterado.');
  } catch (e) {
    log('Não foi possível capturar a estrutura: ' + e.message);
  }
};
$('diagnose').onclick = () => {
  try {
    const table = listTable();
    $('diagout').textContent = [
      'Navegador: ' + browserFamily(),
      'HTTPS: ' + window.isSecureContext,
      'Tabela visível: ' + !!table,
      'Linhas identificadas: ' + (table ? scan(table).length : 'abra a lista'),
      'Trava entre abas: ' + !!navigator.locks?.request,
      'Seletor de pasta: ' + (typeof window.showDirectoryPicker === 'function'),
      'Histórico: ' + history.length,
      'Nenhum diário foi alterado.',
    ].join('\n');
  } catch (e) {
    $('diagout').textContent = 'Estrutura incompatível: ' + e.message;
  }
};
function beep(times = 1) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    const ctx = new AC();
    for (let i = 0; i < times; i++) {
      const o = ctx.createOscillator(),
        g = ctx.createGain();
      o.connect(g);
      g.connect(ctx.destination);
      g.gain.value = 0.04;
      o.start(ctx.currentTime + i * 0.25);
      o.stop(ctx.currentTime + i * 0.25 + 0.12);
      if (i === times - 1) o.onended = () => ctx.close();
    }
  } catch {}
}
// Alerts for unattended runs: browser notification (if allowed), optional sound and a blinking tab title.
let titleBlink = 0;
const baseTitle = document.title;
function stopTitleBlink() {
  if (!titleBlink) return;
  clearInterval(titleBlink);
  titleBlink = 0;
  document.title = baseTitle;
}
function notifyUser(title, body, urgent = false) {
  if (!suite.notify) return;
  try {
    if (window.Notification?.permission === 'granted')
      new Notification(title, { body, tag: 'bobbyeduc-suite', requireInteraction: urgent });
  } catch {}
  if (suite.sound) beep(urgent ? 3 : 1);
  if (urgent && document.hidden && !titleBlink) {
    let on = false;
    titleBlink = setInterval(() => {
      on = !on;
      document.title = on ? '(!) BobbyEduc parou' : baseTitle;
    }, 1000);
  }
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) stopTitleBlink();
});
window.addEventListener('focus', stopTitleBlink);
function monitorVisible() {
  if (
    readAuto() ||
    !suite.monitor ||
    running ||
    exclusive ||
    $('review').open ||
    Date.now() - lastMonitor < suite.monitorinterval * 60000
  )
    return;
  lastMonitor = Date.now();
  try {
    if (formFields() || successAlert()) return;
    const table = listTable();
    if (!table || !loadedOnce) return;
    checkYear(table);
    const rows = scan(table),
      old = new Set(snapshot.map(r => r.key));
    const newRows = rows.filter(r => !old.has(r.key));
    if (!newRows.length) return;
    const last = monitorVisible.last || '';
    const signature = JSON.stringify(newRows.map(r => r.key).sort());
    if (last === signature) return;
    monitorVisible.last = signature;
    monitorVisible.count = newRows.length;
    update();
    log(`${plural(newRows.length, 'nova solicitação', 'novas solicitações')} na tabela aberta. Recarregue para selecionar.`);
    if (suite.sound) beep();
  } catch (e) {
    log('Monitoramento pausado: ' + e.message);
  }
}
setInterval(monitorVisible, 15000);
