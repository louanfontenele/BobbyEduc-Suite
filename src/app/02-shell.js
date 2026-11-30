// Painel em Shadow DOM, marcação e ícones SVG internos.
const host = document.createElement('div');
host.id = 'be-lote-host';
host.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483646;width:215px;max-width:100%;';
// The host is a <div> in the page: the system's CSS (generic div/hover rules, opacity, filters, transitions)
// must not reach it. Inline !important wins over the page's rules, including its !important ones.
for (const [k, v] of Object.entries({
  position: 'fixed', 'z-index': '2147483646', display: 'block', opacity: '1', visibility: 'visible', filter: 'none', transform: 'none', 'mix-blend-mode': 'normal',
  margin: '0', padding: '0', border: '0', background: 'transparent', 'box-shadow': 'none', transition: 'none', animation: 'none',
}))
  host.style.setProperty(k, v, 'important');
document.body.append(host);
const shadow = host.attachShadow({ mode: 'open' });
shadow.innerHTML = __MARKUP__;
const $ = id => shadow.getElementById(id);
$('braveflag').addEventListener('click', e => e.currentTarget.select());

// Lucide icons (01b-icons.js), built with DOM APIs: no CDN, no innerHTML. Decorative: labels stay as text.
const svgNS = 'http://www.w3.org/2000/svg';
function uiIcon(name, cls = 'be-icon') {
  const svg = document.createElementNS(svgNS, 'svg');
  for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', class: cls, 'aria-hidden': 'true', focusable: 'false' }))
    svg.setAttribute(k, v);
  for (const [tag, attrs] of ICONS[name] || ICONS.info) {
    const el = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    svg.append(el);
  }
  return svg;
}
function iconLabel(el, name, label = el.textContent) {
  if (el.dataset.beIcon === name && el.querySelector('.be-label')?.textContent === label) return;
  const span = document.createElement('span');
  span.className = 'be-label';
  span.textContent = label;
  el.dataset.beIcon = name;
  if (el.tagName === 'BUTTON') el.classList.add('be-icon-control');
  el.replaceChildren(uiIcon(name), span);
}
const staticIcons = {
  copylog: 'copy',
  capture: 'camera',
  dockreset: 'refresh',
  tabwork: 'inbox',
  tabhistory: 'history',
  tabdashboard: 'chart',
  tabsettings: 'settings',
  scan: 'refresh',
  start: 'unlock',
  test: 'test',
  all: 'check',
  none: 'square',
  clearfilters: 'refresh',
  reasons: 'file',
  export: 'download',
  resumebtn: 'list',
  resumedismiss: 'trash',
  backupchoose: 'folder',
  backupsync: 'refresh',
  backupdisconnect: 'link',
  backupdownload: 'download',
  backupjson: 'file',
  backupimport: 'upload',
  backupcheck: 'info',
  histprev: 'left',
  histnext: 'right',
  histprint: 'print',
  historyexport: 'download',
  historyclear: 'trash',
  autostart: 'play',
  autostop: 'stop',
  modelsav: 'save',
  profilesav: 'save',
  rulesav: 'save',
  rulesuggest: 'list',
  configexport: 'download',
  configimport: 'upload',
  diagnose: 'diagnose',
  pause: 'pause',
  stop: 'stop',
  reviewcancel: 'x',
  reviewconfirm: 'unlock',
};
for (const [id, name] of Object.entries(staticIcons)) iconLabel($(id), name);
for (const [id, name] of Object.entries({ theme: 'moon', toggle: 'minus' })) {
  const el = $(id);
  el.classList.add('be-icon-control');
  el.replaceChildren(uiIcon(name));
}
for (const [selector, name] of [
  ['#work .section h3', 'filter'],
  ['#history h3', 'history'],
  ['#dashboard h3', 'chart'],
  ['#settings h3', 'settings'],
  ['#autobar strong', 'clock'],
]) {
  const el = shadow.querySelector(selector);
  if (el) iconLabel(el, name);
}
const deadlineHeading = $('date').closest('.section').querySelector('h3');
iconLabel(deadlineHeading, 'calendar');
for (const [id, name] of [
  ['backupsection', 'folder'],
  ['backuphelp', 'info'],
  ['autoconfig', 'clock'],
  ['responsedetails', 'edit'],
  ['listdetails', 'list'],
  ['setdaily', 'settings'],
  ['setdeadline', 'calendar'],
  ['setalerts', 'bell'],
  ['setlook', 'layout'],
]) {
  const el = $(id).querySelector('summary');
  iconLabel(el, name);
  if (el.closest('.advanced')) el.classList.add('be-flex-summary');
}
const advancedSummary = $('advanced').querySelector('summary');
advancedSummary.classList.add('be-flex-summary');
advancedSummary.prepend(uiIcon('filter'));
$('review').querySelector('.review-icon').replaceChildren(uiIcon('shield'));
shadow.querySelector('.launch-icon').replaceWith(uiIcon('book', 'be-icon launch-icon'));
shadow.querySelector('.launch-plus').replaceChildren(uiIcon('plus', 'be-icon launch-plus-icon'));
for (const [id, label] of Object.entries({
  search: 'Pesquisar solicitações',
  historysearch: 'Pesquisar no histórico',
  scope: 'Escopo da exportação',
  format: 'Formato da lista',
  histstatus: 'Filtrar situação',
  histcategory: 'Filtrar motivo',
  histperiod: 'Filtrar período',
  historyformat: 'Formato do histórico',
  dashperiod: 'Período dos indicadores',
  modelname: 'Nome do modelo',
  modeltext: 'Resposta do modelo',
  profilename: 'Nome do perfil de filtros',
  rulefield: 'Campo da regra',
  rulevalue: 'Texto da regra',
  ruledays: 'Dias sugeridos pela regra',
}))
  $(id).setAttribute('aria-label', label);
// Keep the quick action above optional filters; the deadline is repeated here for review.
$('work').querySelector('.stats').after($('workactions'));
