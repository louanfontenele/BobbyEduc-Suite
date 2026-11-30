// Estado, preferências, ajustes e armazenamento local.
const VERSION = __VERSION__;
const RELEASE_NOTES = __RELEASE_NOTES__;
const storageKey = 'bobbyeduc.reabertura.v2.history',
  prefsKey = 'bobbyeduc.reabertura.v2.prefs';
function readStore(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
// Carregado do IndexedDB na inicialização (03b-history-store.js).
let history = [];
let prefs = readStore(prefsKey, {});
if (!prefs || typeof prefs !== 'object') prefs = {};
const suiteKey = 'bobbyeduc.reabertura.v3.settings',
  jobKey = 'bobbyeduc.reabertura.v3.job';
let suite = validSettings(
  readStore(suiteKey, {
    themechoice: typeof prefs.dark === 'boolean' ? (prefs.dark ? 'dark' : 'light') : 'auto',
  }),
);
function saveSuite() {
  try {
    localStorage.setItem(suiteKey, JSON.stringify(suite));
  } catch {
    log('Não foi possível salvar ajustes.');
  }
}
function defaultDate() {
  const d = localDate(suite.defaultdays);
  if (!suite.weekend) return d;
  const x = new Date(d + 'T12:00:00');
  return localDate(suite.defaultdays + (x.getDay() === 6 ? 2 : x.getDay() === 0 ? 1 : 0));
}
let autoDate = true,
  dateDay = localDate();
$('date').min = dateDay;
$('date').value = defaultDate();
let paused = false,
  loadedOnce = false,
  lastMonitor = 0,
  job = null,
  historyPage = 0,
  exclusive = false;
$('response').value = typeof prefs.response === 'string' ? prefs.response : 'Reaberto até dia {data}.';
$('panel').classList.toggle(
  'dark',
  suite.themechoice === 'dark' ||
    (suite.themechoice === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches),
);
if (['', '0', '1', '2', '3', '4'].includes(prefs.group)) $('group').value = prefs.group;
function savePrefs() {
  try {
    localStorage.setItem(
      prefsKey,
      JSON.stringify({
        response: $('response').value,
        dark: $('panel').classList.contains('dark'),
        group: $('group').value,
      }),
    );
  } catch {
    log('Não foi possível salvar preferências.');
  }
}
let snapshot = [],
  selected = new Set(),
  year = '',
  running = false,
  stopping = false,
  locked = true,
  operation = '';
const autoKey = 'bobbyeduc.reabertura.v3.auto',
  autoSessionKey = 'bobbyeduc.reabertura.v3.auto.token';
let autoToken = '',
  autoMessage = '',
  reloadIssued = false,
  reloadBoot = performance.getEntriesByType?.('navigation')?.[0]?.type === 'reload';
try {
  if (reloadBoot) autoToken = sessionStorage.getItem(autoSessionKey) || '';
  else sessionStorage.removeItem(autoSessionKey);
} catch {}
const labels = ['Professor', 'Escola', 'Turma', 'Disciplina', 'Período'];
const filters = labels.map(() => new Set());
const filterValues = i => new Map(snapshot.map(r => [norm(r.cells[i]), r.cells[i]]));
function resetFilters() {
  filters.forEach((s, i) => {
    s.clear();
    for (const k of filterValues(i).keys()) s.add(k);
  });
}
const match = r =>
  filters.every((s, i) => s.has(norm(r.cells[i]))) &&
  norm($('search').value)
    .split(' ')
    .filter(Boolean)
    .every(q => norm([...r.cells, r.reason ?? '', r.id ?? ''].join(' ')).includes(q));
const filtered = () => snapshot.filter(match);
const queue = () => filtered().filter(r => selected.has(r.key));
const make = (tag, text, cls) => {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (cls) e.className = cls;
  return e;
};
// Activity log: one timestamped line per message, last 200 lines kept.
const logLimit = 200;
let logLines = [];
function log(message, reset = false) {
  const el = $('log');
  const time = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  if (reset) logLines = [];
  for (const line of String(message).split('\n')) logLines.push(`[${time}] ${line}`);
  if (logLines.length > logLimit) logLines = logLines.slice(-logLimit);
  el.textContent = logLines.join('\n');
  el.scrollTop = el.scrollHeight;
}
function progress(n, total) {
  const pct = total ? (100 * n) / total : 0;
  $('progress').style.width = pct + '%';
  $('progressbar').setAttribute('aria-valuenow', String(Math.round(pct)));
  $('progressbar').setAttribute('aria-valuetext', `${n} de ${total}`);
}
