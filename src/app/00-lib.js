// Funções puras, sem DOM: testadas em Node por tests/unit.test.cjs. Não acessar document/window aqui.
const norm = s =>
  String(s ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
// History statuses. "pending" is written right before clicking Save and settled on success or on the next list load.
const STATUS = {
  pending: 'Resultado pendente de confirmação',
  confirmed: 'Reabertura confirmada',
  notSaved: 'Não salva (continuou na lista)',
};
const brDate = s => s.split('-').reverse().join('/');
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const localDate = (days = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
function reasonCategory(m) {
  const v = norm(m);
  if (!v) return 'Não informado';
  if (/nota|avaliacao|media|resultado/.test(v)) return 'Notas';
  if (/frequencia|falta|presenca|chamada/.test(v)) return 'Frequência';
  if (/conceito|parecer/.test(v)) return 'Conceitos';
  if (/pendencia|pendente/.test(v)) return 'Pendências';
  return 'Outros';
}
// Fills {variables} of a response template. Unknown or empty values keep the placeholder.
function fillTemplate(template, { date, today, cells = [], reason, id, year }) {
  const [professor, escola, turma, disciplina, periodo] = cells;
  const values = {
    data: brDate(date || ''),
    hoje: brDate(today),
    professor,
    escola,
    turma,
    disciplina,
    periodo,
    motivo: reason,
    id,
    ano: year,
    dias: date ? Math.round((Date.parse(date) - Date.parse(today)) / 86400000) : undefined,
  };
  return template.replace(
    /\{(data|hoje|professor|escola|turma|disciplina|periodo|motivo|id|ano|dias)\}/g,
    (m, k) => values[k] ?? m,
  );
}
const columns = [
  ['timestamp', 'Registro (ISO)'],
  ['year', 'Ano'],
  ['id', 'ID da solicitação'],
  ['professor', 'Professor'],
  ['escola', 'Escola'],
  ['turma', 'Turma'],
  ['disciplina', 'Disciplina'],
  ['periodo', 'Período'],
  ['motivo', 'Motivo original'],
  ['resposta', 'Resposta'],
  ['dataLimite', 'Data limite'],
  ['status', 'Situação'],
  ['confirmadoEm', 'Confirmação (ISO)'],
  ['categoria', 'Categoria sugerida'],
  ['observacao', 'Observação interna'],
  ['verificacao', 'Verificação automática'],
];
const cell = (r, k) =>
  r[k] === null && k === 'motivo'
    ? '[Não lido]'
    : k === 'categoria' && r.motivo === null
      ? 'Não lido'
      : String(k === 'categoria' ? r[k] || reasonCategory(r.motivo) : (r[k] ?? ''));
const xml = s =>
  String(s)
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
// CSV cell for Excel (semicolon separated): quoted, and protected against formula injection.
function csvCell(s) {
  if (/^[\s\u0000-\u001f]*[=+\-@]|^[\t\r\n]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}
// Markdown table cell: escapes HTML, backslashes and pipes; line breaks become <br>.
function mdCell(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\\/g, '\\\\')
    .replace(/\|/g, '\\|')
    .replace(/[\r\n]+/g, '<br>');
}
// XLSX real: pacote Office Open XML, ZIP sem compressão e sem dependências externas.
const enc = new TextEncoder();
const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let i = 0; i < 8; i++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
function crc32(bytes) {
  let c = 0xffffffff;
  for (const b of bytes) c = crcTable[(c ^ b) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function zip(files) {
  let offset = 0,
    centralSize = 0;
  const parts = [],
    central = [];
  for (const [name, content] of Object.entries(files)) {
    const n = enc.encode(name),
      d = enc.encode(content),
      crc = crc32(d),
      h = new Uint8Array(30 + n.length),
      v = new DataView(h.buffer);
    v.setUint32(0, 0x04034b50, true);
    v.setUint16(4, 20, true);
    v.setUint16(6, 0x800, true);
    v.setUint16(12, 33, true);
    v.setUint32(14, crc, true);
    v.setUint32(18, d.length, true);
    v.setUint32(22, d.length, true);
    v.setUint16(26, n.length, true);
    h.set(n, 30);
    parts.push(h, d);
    const ch = new Uint8Array(46 + n.length),
      cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x800, true);
    cv.setUint16(14, 33, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, d.length, true);
    cv.setUint32(24, d.length, true);
    cv.setUint16(28, n.length, true);
    cv.setUint32(42, offset, true);
    ch.set(n, 46);
    central.push(ch);
    offset += h.length + d.length;
    centralSize += ch.length;
  }
  const end = new Uint8Array(22),
    ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, central.length, true);
  ev.setUint16(10, central.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  return new Blob([...parts, ...central, end], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}
// Mescla sem apagar: mesma chave de registro; uma confirmação substitui uma tentativa sem confirmação.
function historyKey(r) {
  return JSON.stringify([r.timestamp, r.id, r.year, r.professor, r.escola, r.turma, r.disciplina, r.periodo]);
}
function mergeHistory(base, incoming) {
  const map = new Map(base.map(r => [historyKey(r), r]));
  let added = 0,
    upgraded = 0;
  for (const r of incoming) {
    const k = historyKey(r),
      old = map.get(k);
    if (!old) {
      map.set(k, r);
      added++;
    } else if (old.status === STATUS.pending && r.status !== STATUS.pending) {
      map.set(k, r);
      upgraded++;
    }
  }
  const list = [...map.values()].sort((a, b) => String(b.timestamp).localeCompare(String(a.timestamp)));
  return { list, added, upgraded };
}
function anonymizeText(t) {
  return t.replace(/\p{L}/gu, c => (/\p{Lu}/u.test(c) ? 'X' : 'x')).replace(/\p{N}/gu, '0');
}
function validAutoInterval(value, unit) {
  const factor = { seconds: 1000, minutes: 60000, hours: 3600000 }[unit],
    ms = value * factor;
  return (
    Number.isSafeInteger(value) &&
    value > 0 &&
    Number.isSafeInteger(ms) &&
    ms >= 60000 &&
    Number.isSafeInteger(Date.now() + ms)
  );
}
function durationText(ms) {
  const t = Math.max(0, Math.ceil(ms / 1000)),
    h = Math.floor(t / 3600),
    m = Math.floor((t % 3600) / 60),
    z = t % 60;
  return (h ? h + 'h ' : '') + (m || h ? m + 'min ' : '') + z + 's';
}
const defaults = {
  autoload: true,
  skipconfirmation: false,
  autoevery: 5,
  autounit: 'minutes',
  monitor: false,
  monitorinterval: 5,
  sound: false,
  defaultdays: 2,
  weekend: false,
  blankreason: false,
  recurrence: true,
  seconds: 30,
  themechoice: 'auto',
  compact: false,
  panelwidth: 570,
  notify: true,
  autoinclude: true,
  dock: 'auto',
  drag: null,
  seenversion: '',
  models: [],
  profiles: [],
  rules: [],
  extraformats: [],
};
function validSettings(v) {
  const o = { ...defaults };
  if (!v || typeof v !== 'object') return o;
  if (['seconds', 'minutes', 'hours'].includes(v.autounit) && validAutoInterval(v.autoevery, v.autounit)) {
    o.autoevery = v.autoevery;
    o.autounit = v.autounit;
  }
  for (const k of [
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
  ])
    if (typeof v[k] === 'boolean') o[k] = v[k];
  for (const [k, min, max] of [
    ['monitorinterval', 1, 60],
    ['defaultdays', 0, 30],
    ['seconds', 1, 600],
    ['panelwidth', 400, 850],
  ])
    if (Number.isInteger(v[k]) && v[k] >= min && v[k] <= max) o[k] = v[k];
  if (['auto', 'light', 'dark'].includes(v.themechoice)) o.themechoice = v.themechoice;
  if (['auto', 'tr', 'tl', 'br', 'bl'].includes(v.dock)) o.dock = v.dock;
  // Free position: distance in px from the nearest side and from the top. Older fraction-based positions
  // ({x, y} between 0 and 1) are dropped: they moved the button when the panel opened or closed.
  const px = n => typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= 20000;
  if (v.drag && (v.drag.side === 'l' || v.drag.side === 'r') && px(v.drag.dx) && px(v.drag.dy))
    o.drag = { side: v.drag.side, dx: v.drag.dx, dy: v.drag.dy };
  if (typeof v.seenversion === 'string' && /^\d+\.\d+\.\d+$/.test(v.seenversion)) o.seenversion = v.seenversion;
  o.models = Array.isArray(v.models)
    ? v.models
        .filter(x => x && typeof x.name === 'string' && typeof x.text === 'string')
        .slice(0, 100)
        .map(x => ({ name: x.name.slice(0, 100), text: x.text.slice(0, 4000) }))
    : [];
  o.profiles = Array.isArray(v.profiles)
    ? v.profiles
        .filter(
          x =>
            x &&
            typeof x.name === 'string' &&
            Array.isArray(x.filters) &&
            x.filters.length === 5 &&
            x.filters.every(f => f === null || (Array.isArray(f) && f.every(y => typeof y === 'string'))),
        )
        .slice(0, 100)
        .map(x => ({
          name: x.name.slice(0, 100),
          filters: x.filters,
          search: typeof x.search === 'string' ? x.search.slice(0, 500) : '',
        }))
    : [];
  o.rules = Array.isArray(v.rules)
    ? v.rules
        .filter(
          x =>
            x &&
            Number.isInteger(x.field) &&
            x.field >= 0 &&
            x.field <= 5 &&
            typeof x.value === 'string' &&
            x.value.trim() &&
            Number.isInteger(x.days) &&
            x.days >= 0 &&
            x.days <= 30,
        )
        .slice(0, 100)
        .map(x => ({ field: x.field, value: x.value.slice(0, 200), days: x.days }))
    : [];
  o.extraformats = Array.isArray(v.extraformats)
    ? [...new Set(v.extraformats.filter(x => ['xlsx', 'csv', 'txt', 'md', 'json', 'html'].includes(x)))]
    : [];
  return o;
}
function validateImport(raw) {
  if (!Array.isArray(raw)) throw Error('O JSON deve conter uma lista de registros.');
  return raw.map(r => {
    if (
      !r ||
      typeof r !== 'object' ||
      Array.isArray(r) ||
      !['timestamp', 'id', 'professor', 'escola', 'status'].every(k => typeof r[k] === 'string') ||
      !Number.isFinite(Date.parse(r.timestamp))
    )
      throw Error('Registro inválido no arquivo.');
    const clean = {};
    for (const [k] of columns) {
      if (r[k] !== undefined && r[k] !== null && typeof r[k] !== 'string')
        throw Error('Campo inválido: ' + k);
      if (r[k] !== undefined) clean[k] = r[k];
    }
    return clean;
  });
}
