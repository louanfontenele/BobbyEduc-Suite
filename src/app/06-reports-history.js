// Relatórios (XLSX, CSV, TXT, MD, JSON, HTML), histórico e abas.
function xlsx(data) {
  const rows = [columns.map(c => c[1]), ...data.map(r => columns.map(c => cell(r, c[0])))];
  const ns = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main',
    rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
    pkg = 'http://schemas.openxmlformats.org/package/2006/relationships',
    head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  // One width per column; the column letter and the autofilter range follow the column count.
  const widths = [27, 9, 17, 34, 42, 25, 42, 10, 55, 45, 15, 33, 27, 23, 45, 55].slice(0, columns.length);
  const lastCol = String.fromCharCode(64 + columns.length);
  const sheet = rows
    .map(
      (r, i) =>
        `<row r="${i + 1}">${r.map((s, j) => `<c r="${String.fromCharCode(65 + j)}${i + 1}" t="inlineStr" s="${i === 0 ? 1 : 2}"><is><t xml:space="preserve">${xml(s.slice(0, 32767))}</t></is></c>`).join('')}</row>`,
    )
    .join('');
  return zip({
    '[Content_Types].xml':
      head +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
    '_rels/.rels':
      head +
      `<Relationships xmlns="${pkg}"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    'xl/workbook.xml':
      head +
      `<workbook xmlns="${ns}" xmlns:r="${rel}"><sheets><sheet name="Solicitações" sheetId="1" r:id="rId1"/></sheets></workbook>`,
    'xl/_rels/workbook.xml.rels':
      head +
      `<Relationships xmlns="${pkg}"><Relationship Id="rId1" Type="${rel}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${rel}/styles" Target="styles.xml"/></Relationships>`,
    'xl/styles.xml':
      head +
      `<styleSheet xmlns="${ns}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF23335D"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
    'xl/worksheets/sheet1.xml':
      head +
      `<worksheet xmlns="${ns}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="16"/><cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${sheet}</sheetData><autoFilter ref="A1:${lastCol}${rows.length}"/></worksheet>`,
  });
}
function reportBlob(data, format, kind) {
  let blob;
  const header = columns.map(c => c[1]),
    rows = data.map(r => columns.map(c => cell(r, c[0])));
  const textBlob = (s, m = 'text/plain') => new Blob(['\ufeff', s], { type: m + ';charset=utf-8' });
  if (format === 'xlsx') blob = xlsx(data);
  else if (format === 'json') blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  else if (format === 'csv') {
    blob = textBlob([header, ...rows].map(r => r.map(csvCell).join(';')).join('\r\n'), 'text/csv');
  } else if (format === 'md') {
    blob = textBlob(
      '# BobbyEduc — ' +
        kind +
        '\n\n| ' +
        header.join(' | ') +
        ' |\n| ' +
        header.map(() => '---').join(' | ') +
        ' |\n' +
        rows.map(r => '| ' + r.map(mdCell).join(' | ') + ' |').join('\n'),
    );
  } else if (format === 'html') {
    blob = textBlob(
      '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>BobbyEduc — Relatório</title><style>body{font:14px system-ui;margin:24px;color:#172554}table{border-collapse:collapse}td,th{padding:9px;border:1px solid #ccd5e2;vertical-align:top;white-space:pre-wrap}th{background:#23335d;color:white}tr:nth-child(even){background:#f5f7fb}</style><h1>BobbyEduc — ' +
        xml(kind) +
        '</h1><table><thead><tr>' +
        header.map(x => '<th>' + xml(x) + '</th>').join('') +
        '</tr></thead><tbody>' +
        rows.map(r => '<tr>' + r.map(x => '<td>' + xml(x) + '</td>').join('') + '</tr>').join('') +
        '</tbody></table></html>',
      'text/html',
    );
  } else
    blob = textBlob(
      'BOBBYEDUC — ' +
        kind.toUpperCase() +
        '\n' +
        rows
          .map((r, i) => '\n' + (i + 1) + '.\n' + r.map((v, j) => header[j] + ': ' + v).join('\n'))
          .join('\n--------------------\n'),
    );
  return blob;
}
function download(data, format, kind) {
  if (!data.length) {
    log('Não há registros para exportar.');
    return;
  }
  const blob = reportBlob(data, format, kind);
  const url = URL.createObjectURL(blob),
    a = document.createElement('a');
  a.href = url;
  a.download = `BobbyEduc-${kind}-${localDate()}-${Date.now()}.${format}`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  log(`${plural(data.length, 'registro exportado', 'registros exportados')} em ${format.toUpperCase()}.`);
}
function historyFiltered() {
  const terms = norm($('historysearch').value).split(' ').filter(Boolean);
  return history.filter(r => {
    const hay = norm([...Object.values(r), reasonCategory(r.motivo)].join(' '));
    return (
      terms.every(t => hay.includes(t)) &&
      (!$('histstatus').value || r.status === $('histstatus').value) &&
      inPeriod(r, $('histperiod').value) &&
      (!$('histcategory').value || reasonCategory(r.motivo) === $('histcategory').value)
    );
  });
}
// Teacher name plus a colored status pill (confirmed, not saved, waiting for confirmation).
function statusTitle(r) {
  const b = make('b', r.professor + ' '),
    tone = r.status === STATUS.confirmed ? 'ok' : r.status === STATUS.notSaved ? 'bad' : 'warn';
  b.append(make('span', r.status, 'pill pill-' + tone));
  return b;
}
function renderHistory() {
  const rows = historyFiltered();
  $('historycount').textContent =
    `${rows.length} de ${plural(history.length, 'operação', 'operações')} · ${plural(history.filter(r => r.status === STATUS.confirmed).length, 'confirmada', 'confirmadas')}`;
  $('historyitems').replaceChildren();
  const pages = Math.max(1, Math.ceil(rows.length / 50));
  historyPage = Math.min(historyPage, pages - 1);
  $('histpage').textContent = `${historyPage + 1}/${pages}`;
  $('histprev').disabled = historyPage === 0;
  $('histnext').disabled = historyPage >= pages - 1;
  for (const r of rows.slice(historyPage * 50, (historyPage + 1) * 50)) {
    const e = make('div', undefined, 'item historyrow');
    e.append(
      statusTitle(r),
      make('small', `${r.escola} · ${r.turma} · ${r.disciplina} · P${r.periodo} · ID ${r.id}`),
      make(
        'small',
        `${new Date(r.timestamp).toLocaleString('pt-BR')} · Limite: ${brDate(r.dataLimite || '')}`,
      ),
      make('span', 'Motivo: ' + (r.motivo ?? '[Não lido]'), 'reason'),
      make('small', 'Resposta: ' + r.resposta),
      make('small', 'Categoria sugerida: ' + reasonCategory(r.motivo)),
    );
    if (r.verificacao) e.append(make('small', 'Verificação: ' + r.verificacao, r.status === STATUS.notSaved ? 'warning' : ''));
    if (r.observacao) e.append(make('span', 'Observação interna: ' + r.observacao, 'reason'));
    const note = make('button', 'Editar observação');
    iconLabel(note, 'edit');
    note.disabled = running || exclusive;
    note.onclick = () => editNote(r);
    e.append(note);
    $('historyitems').append(e);
  }
  if (!rows.length) $('historyitems').append(make('div', 'Nenhum registro.', 'item'));
  update();
}
$('historysearch').oninput = () => {
  historyPage = 0;
  renderHistory();
};
$('histstatus').onchange =
  $('histperiod').onchange =
  $('histcategory').onchange =
    () => {
      historyPage = 0;
      renderHistory();
    };
$('histprev').onclick = () => {
  historyPage--;
  renderHistory();
};
$('histnext').onclick = () => {
  historyPage++;
  renderHistory();
};
$('histprint').onclick = () => printReport(historyFiltered());
$('historyexport').onclick = () => download(historyFiltered(), $('historyformat').value, 'historico');
$('historyclear').onclick = async () => {
  if (backupHandle || backupBusy) {
    alert(
      'Desvincule o arquivo de backup antes de limpar o histórico local. O arquivo externo será preservado.',
    );
    return;
  }
  if (!running && confirm('Excluir todo o histórico local? Exporte antes.')) {
    const old = history;
    history = [];
    try {
      await storeHistory();
      renderHistory();
    } catch (e) {
      history = old;
      log('Falha ao apagar histórico.');
    }
  }
};
$('export').onclick = () => {
  const s = $('scope').value,
    rows = s === 'all' ? snapshot : s === 'selected' ? queue() : filtered();
  download(
    rows.map(r => record(r, 'Pendente (lista carregada)')),
    $('format').value,
    'pendentes',
  );
};
function tab(view) {
  for (const [id, buttonId] of [
    ['work', 'tabwork'],
    ['history', 'tabhistory'],
    ['dashboard', 'tabdashboard'],
    ['settings', 'tabsettings'],
  ]) {
    $(id).hidden = id !== view;
    $(buttonId).classList.toggle('active', id === view);
    $(buttonId).setAttribute('aria-selected', String(id === view));
    $(buttonId).tabIndex = id === view ? 0 : -1;
  }
  $('main').scrollTop = 0;
  if (view === 'history') renderHistory();
  if (view === 'dashboard') renderDashboard();
}
// Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern, automatic activation).
const tabOrder = ['work', 'history', 'dashboard', 'settings'];
shadow.querySelector('.tabs').addEventListener('keydown', e => {
  const i = tabOrder.findIndex(v => !$(v).hidden);
  const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabOrder.length - 1 }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  const view = tabOrder[(next + tabOrder.length) % tabOrder.length];
  tab(view);
  $('tab' + view).focus();
});
$('tabwork').onclick = () => tab('work');
$('tabhistory').onclick = () => tab('history');
$('tabdashboard').onclick = () => tab('dashboard');
$('tabsettings').onclick = () => tab('settings');
