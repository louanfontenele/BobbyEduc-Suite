// Painel em Shadow DOM, marcação e ícones SVG internos.
const host = document.createElement('div');
host.id = 'be-lote-host';
host.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483646;width:215px;max-width:100%;';
document.body.append(host);
const shadow = host.attachShadow({ mode: 'open' });
shadow.innerHTML = __MARKUP__;
const $ = id => shadow.getElementById(id);
$('braveflag').addEventListener('click', e => e.currentTarget.select());

// Decorative inline SVG, no CDN, no external dependencies, labels remain plain text.
const iconPaths = {
  inbox: 'M4 4h16l2 10v6H2v-6L4 4Zm-2 10h6l2 3h4l2-3h6',
  history: 'M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5m4-1v5l3 2',
  chart: 'M3 3v18h18M7 16v-4m5 4V8m5 8V5',
  settings:
    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-5v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4',
  refresh: 'M20 7v5h-5M4 17v-5h5M5 9a8 8 0 0 1 14-3l1 6M4 12l1 6a8 8 0 0 0 14-3',
  unlock: 'M7 11V7a5 5 0 0 1 10 0M5 11h14v10H5zM12 15v2',
  check: 'm4 12 5 5L20 6',
  square: 'M5 5h14v14H5z',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1',
  filter: 'M3 5h18l-7 8v6l-4 2v-8z',
  calendar: 'M4 6h16v15H4zM8 3v6m8-6v6M4 11h16',
  file: 'M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  upload: 'M12 16V4m-5 5 5-5 5 5M4 16v5h16v-5',
  folder: 'M3 6h7l2 2h9v12H3z',
  link: 'M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2',
  pause: 'M8 5v14m8-14v14',
  play: 'm8 5 12 7-12 7z',
  stop: 'M6 6h12v12H6z',
  left: 'm15 5-7 7 7 7',
  right: 'm9 5 7 7-7 7',
  print: 'M7 8V3h10v5M6 17H3V9h18v8h-3M7 14h10v7H7z',
  trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  edit: 'm4 16 12-12 4 4L8 20H4zM13 7l4 4',
  info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 9v6m0-10h.01',
  moon: 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M19 5l-1 1M6 18l-1 1',
  minus: 'M5 12h14',
  x: 'm6 6 12 12M18 6 6 18',
  save: 'M4 3h13l3 3v15H4zM8 3v7h8V3M8 21v-7h8v7',
  clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 5v5l3 2',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4',
  layout: 'M3 3h18v18H3zM3 9h18M9 9v12',
  camera: 'M3 7h4l2-3h6l2 3h4v13H3zM12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
  sparkle: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6',
};
function uiIcon(name) {
  const ns = 'http://www.w3.org/2000/svg',
    svg = document.createElementNS(ns, 'svg'),
    path = document.createElementNS(ns, 'path');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', 'be-icon');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  path.setAttribute('d', iconPaths[name] || iconPaths.info);
  svg.append(path);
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
  test: 'check',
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
  diagnose: 'info',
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
$('review').querySelector('.review-icon').replaceChildren(uiIcon('check'));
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
