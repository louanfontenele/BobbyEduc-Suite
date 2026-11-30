// Gera src/app/01b-icons.js a partir do pacote lucide-static (ícones SVG, licença ISC).
// Uso: npm i --no-save lucide-static && node scripts/icons.mjs
// O script resultante não baixa nada: os desenhos ficam embutidos no userscript.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const base = process.env.LUCIDE_DIR || require.resolve('lucide-static/package.json').replace(/package\.json$/, '');
const pkg = JSON.parse(readFileSync(base + 'package.json', 'utf8'));
// Reads the drawing elements of icons/<name>.svg (works for aliases too).
function iconNodes(name) {
  let svg;
  try {
    svg = readFileSync(base + 'icons/' + name + '.svg', 'utf8');
  } catch {
    throw new Error('Ícone inexistente no Lucide: ' + name);
  }
  const inner = svg.slice(svg.indexOf('>', svg.indexOf('<svg')) + 1, svg.lastIndexOf('</svg>'));
  return [...inner.matchAll(/<(\w+)([^>]*?)\/?>/g)].map(([, tag, attrs]) => [
    tag,
    Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v])),
  ]);
}
const license = readFileSync(base + 'LICENSE', 'utf8').trim();
// Nome usado no código -> nome do ícone no Lucide.
const map = {
  inbox: 'inbox', history: 'history', chart: 'chart-column', settings: 'settings', refresh: 'refresh-cw',
  unlock: 'lock-open', check: 'check', square: 'square', list: 'list-checks', filter: 'funnel',
  calendar: 'calendar-days', file: 'file-text', download: 'download', upload: 'upload', folder: 'folder-open',
  link: 'unlink', pause: 'pause', play: 'play', stop: 'circle-stop', left: 'chevron-left', right: 'chevron-right',
  print: 'printer', trash: 'trash-2', edit: 'pencil', info: 'info', moon: 'moon', sun: 'sun', minus: 'minus',
  x: 'x', save: 'save', clock: 'timer', copy: 'copy', bell: 'bell', layout: 'panels-top-left',
  camera: 'scan-line', sparkle: 'sparkles', shield: 'shield-check', book: 'book-open-check', plus: 'plus',
  diagnose: 'scan-search', test: 'flask-conical',
};
const out = {};
for (const [name, lucide] of Object.entries(map)) {
  out[name] = iconNodes(lucide);
  if (!out[name].length) throw new Error('Ícone vazio: ' + lucide);
}
const body = Object.entries(out).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n');
const file = `// Ícones: Lucide ${pkg.version} (https://lucide.dev), embutidos; gerado por scripts/icons.mjs, não edite à mão.
/*
${license}
*/
const ICONS = {
${body}
};
`;
writeFileSync(new URL('../src/app/01b-icons.js', import.meta.url), file);
console.log(`01b-icons.js: ${Object.keys(out).length} ícones do Lucide ${pkg.version}`);
