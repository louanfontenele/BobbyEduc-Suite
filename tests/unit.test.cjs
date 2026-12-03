// Unit tests for src/app/00-lib.js (pure functions, no DOM). Run: node --test tests/
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const zlib = require('node:zlib');
const { execFileSync } = require('node:child_process');
const os = require('node:os');

const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'app', '00-lib.js'), 'utf8');
const names = [
  'norm', 'brDate', 'plural', 'localDate', 'reasonCategory', 'fillTemplate', 'columns', 'cell', 'xml',
  'csvCell', 'mdCell', 'crc32', 'zip', 'historyKey', 'mergeHistory', 'anonymizeText', 'validAutoInterval',
  'durationText', 'defaults', 'validSettings', 'validateImport',
];
// Values cross the vm realm boundary; compare plain copies.
const plain = v => JSON.parse(JSON.stringify(v));
const lib = vm.runInNewContext(`${src}\n;({${names.join(',')}})`, { TextEncoder, Blob, Uint32Array, Uint8Array, DataView, Date, JSON, Math, Number, String, Array, Object, Set, Map });

test('norm removes accents, collapses spaces and lowercases', () => {
  assert.equal(lib.norm('  Ver   Solicitações  '), 'ver solicitacoes');
  assert.equal(lib.norm(null), '');
  assert.equal(lib.norm('Reabrir DIÁRIO'), 'reabrir diario');
});

test('plural and brDate', () => {
  assert.equal(lib.plural(1, 'diário', 'diários'), '1 diário');
  assert.equal(lib.plural(0, 'diário', 'diários'), '0 diários');
  assert.equal(lib.plural(3, 'diário', 'diários'), '3 diários');
  assert.equal(lib.brDate('2026-12-02'), '02/12/2026');
});

test('reasonCategory heuristics', () => {
  assert.equal(lib.reasonCategory('Lançar NOTAS do 2º bimestre'), 'Notas');
  assert.equal(lib.reasonCategory('faltas e presença'), 'Frequência');
  assert.equal(lib.reasonCategory('parecer descritivo'), 'Conceitos');
  assert.equal(lib.reasonCategory('Pendências'), 'Pendências');
  assert.equal(lib.reasonCategory('outra coisa'), 'Outros');
  assert.equal(lib.reasonCategory(''), 'Não informado');
  assert.equal(lib.reasonCategory(null), 'Não informado');
});

test('fillTemplate resolves variables and never prints NaN', () => {
  const out = lib.fillTemplate('Prof. {professor}, {escola}: até {data} ({dias} dias). Motivo: {motivo}. Ano {ano}. {x}', {
    date: '2026-12-02', today: '2026-11-30', cells: ['Ana', 'Escola X', 'A', 'Mat', '1'], reason: 'Notas', id: '9', year: '2026',
  });
  assert.equal(out, 'Prof. Ana, Escola X: até 02/12/2026 (2 dias). Motivo: Notas. Ano 2026. {x}');
  assert.equal(lib.fillTemplate('{dias}', { date: '', today: '2026-11-30' }), '{dias}');
  assert.equal(lib.fillTemplate('{data}', { date: '', today: '2026-11-30' }), '');
  assert.equal(lib.fillTemplate('{professor}', { date: '2026-12-02', today: '2026-11-30' }), '{professor}');
});

test('cell: unread reason and category', () => {
  assert.equal(lib.cell({ motivo: null }, 'motivo'), '[Não lido]');
  assert.equal(lib.cell({ motivo: null }, 'categoria'), 'Não lido');
  assert.equal(lib.cell({ motivo: 'faltas' }, 'categoria'), 'Frequência');
  assert.equal(lib.cell({ motivo: 'x', categoria: 'Notas' }, 'categoria'), 'Notas');
  assert.equal(lib.cell({}, 'observacao'), '');
});

test('csvCell blocks formula injection and escapes quotes', () => {
  assert.equal(lib.csvCell('=1+1'), '"\'=1+1"');
  assert.equal(lib.csvCell('  @SUM(A1)'), '"\'  @SUM(A1)"');
  assert.equal(lib.csvCell('-2'), '"\'-2"');
  assert.equal(lib.csvCell('\tx'), '"\'\tx"');
  assert.equal(lib.csvCell('diz "oi"'), '"diz ""oi"""');
  assert.equal(lib.csvCell('Ana'), '"Ana"');
});

test('mdCell and xml escaping', () => {
  assert.equal(lib.mdCell('a|b\\c<d>\r\ne'), 'a\\|b\\\\c&lt;d&gt;<br>e');
  assert.equal(lib.xml('<a b="c">\'&\u0001'), '&lt;a b=&quot;c&quot;&gt;&apos;&amp;');
});

test('crc32 matches zlib', () => {
  const data = new TextEncoder().encode('123456789');
  assert.equal(lib.crc32(data), 0xcbf43926);
  if (zlib.crc32) assert.equal(lib.crc32(new TextEncoder().encode('Diário ção')), zlib.crc32('Diário ção'));
});

test('zip produces a valid archive with UTF-8 names', async () => {
  const blob = lib.zip({ 'a.txt': 'olá', 'pasta/ç.xml': '<x/>' });
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'be-')), 't.zip');
  fs.writeFileSync(file, Buffer.from(await blob.arrayBuffer()));
  const out = execFileSync('python3', ['-I', '-c', 'import zipfile,sys;z=zipfile.ZipFile(sys.argv[1]);assert z.testzip() is None;print(sorted(z.namelist()), z.read("a.txt").decode())', file]).toString();
  assert.match(out, /\['a\.txt', 'pasta\/ç\.xml'\] olá/);
});

test('mergeHistory adds, upgrades pending to confirmed, never deletes', () => {
  const base = [
    { timestamp: '2026-01-01T00:00:00Z', id: '1', professor: 'A', status: 'Resultado pendente de confirmação' },
    { timestamp: '2026-01-02T00:00:00Z', id: '2', professor: 'B', status: 'Reabertura confirmada' },
  ];
  const incoming = [
    { timestamp: '2026-01-01T00:00:00Z', id: '1', professor: 'A', status: 'Reabertura confirmada' },
    { timestamp: '2026-01-02T00:00:00Z', id: '2', professor: 'B', status: 'Resultado pendente de confirmação' },
    { timestamp: '2026-01-03T00:00:00Z', id: '3', professor: 'C', status: 'Reabertura confirmada' },
  ];
  const r = lib.mergeHistory(base, incoming);
  assert.equal(r.added, 1);
  assert.equal(r.upgraded, 1);
  assert.deepEqual(plain(r.list.map(x => [x.id, x.status])), [
    ['3', 'Reabertura confirmada'], ['2', 'Reabertura confirmada'], ['1', 'Reabertura confirmada'],
  ]);
});

test('anonymizeText keeps shape, removes content', () => {
  assert.equal(lib.anonymizeText('João Silva 7º ano, sala 12'), 'Xxxx Xxxxx 0x xxx, xxxx 00');
});

test('validAutoInterval and durationText', () => {
  assert.equal(lib.validAutoInterval(59, 'seconds'), false);
  assert.equal(lib.validAutoInterval(60, 'seconds'), true);
  assert.equal(lib.validAutoInterval(1, 'minutes'), true);
  assert.equal(lib.validAutoInterval(1.5, 'minutes'), false);
  assert.equal(lib.validAutoInterval(0, 'hours'), false);
  assert.equal(lib.durationText(3723000), '1h 2min 3s');
  assert.equal(lib.durationText(5000), '5s');
});

test('validSettings sanitizes everything', () => {
  const d = lib.validSettings(null);
  assert.equal(d.dock, 'auto');
  assert.equal(d.notify, true);
  const s = lib.validSettings({
    panelwidth: 9999, defaultdays: 3, themechoice: 'neon', dock: 'bl', drag: { side: 'x', dx: 5, dy: 5 }, notify: false,
    seenversion: '3.5.0', models: [{ name: 'a', text: 'b' }, { name: 1 }], extraformats: ['csv', 'exe', 'csv'],
  });
  assert.equal(s.panelwidth, 570);
  assert.equal(s.defaultdays, 3);
  assert.equal(s.themechoice, 'auto');
  assert.equal(s.dock, 'bl');
  assert.equal(s.drag, null);
  assert.equal(s.notify, false);
  assert.equal(s.seenversion, '3.5.0');
  assert.equal(s.models.length, 1);
  assert.deepEqual(plain(s.extraformats), ['csv']);
  assert.deepEqual(plain(lib.validSettings({ drag: { side: 'r', dx: 40, dy: 120 } }).drag), { side: 'r', dx: 40, dy: 120 });
  // Old fraction-based positions are dropped (they moved the button when the panel opened or closed).
  assert.equal(lib.validSettings({ drag: { x: 1, y: 1 } }).drag, null);
  assert.equal(lib.validSettings({ drag: { side: 'l', dx: -1, dy: 0 } }).drag, null);
  assert.equal(lib.validSettings({ dock: 'auto' }).dock, 'auto');
});

test('validateImport accepts only well-formed records', () => {
  const ok = { timestamp: '2026-01-01T00:00:00Z', id: '1', professor: 'A', escola: 'E', status: 'Reabertura confirmada', extra: 'x' };
  const [clean] = lib.validateImport([ok]);
  assert.equal(clean.extra, undefined);
  assert.throws(() => lib.validateImport({}), /lista/);
  assert.throws(() => lib.validateImport([{ ...ok, timestamp: 'ontem' }]), /inválido/);
  assert.throws(() => lib.validateImport([{ ...ok, motivo: 5 }]), /Campo inválido/);
});
