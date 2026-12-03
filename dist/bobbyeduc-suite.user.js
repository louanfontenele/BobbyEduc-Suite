// ==UserScript==
// @name         BobbyEduc - Reabertura de diarios em lote
// @namespace    local.bobbyeduc.chapadinha
// @version      3.9.0
// @author       Louan Fontenele
// @copyright    Louan Fontenele
// @license      BobbyEduc Suite License 1.0; https://github.com/louanfontenele/BobbyEduc-Suite/blob/main/LICENSE
// @description  BobbyEduc Suite: reabertura rápida, filtros, histórico, relatórios e backup local.
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAABmJLR0QA/wD/AP+gvaeTAAAF50lEQVR4nO2bW2wUVRjHf2d2i4XS0nu3Qm+AgkC7KsZLUhKIaExUoIZCWyQaKAGjETFoiO2LUEsEhCghGmw0kdAWUC4lJvIgBoWEBxsKpYAQaJfSbi+7vQFF2t09PsAuXUopzu7MlNDfy8755pxv/9+355w5Z2ZHMDgiOT3vWaF45grEDCARGAeEPUBbPbkJOIBqIeXvioddF0+X1w/WSNzvXJo1N1vCOuDJYKnUETdS7HKbPJ/UnyhvHKjSPROQNG3hBJNJKQWe10yefnQJREHtydJtgLz7ZL8EjLfmZnrgFyBeD3W6IfgpxhSeX1m5vdff3IcUa94sgTwEhOgqTi8EFTGm8Pl9k2DyHqRkLE4TwnMICDdEnD5MuuHpHdPRXP2b16Dc/hRCuMqBOGN06Yn8MOXpnDxvSQCkWnMWgig3TpTutHs8YsLl6tJ2BRAg1hqtSGeiFEV+CrcWOdMVRf5ttCL9Ed1hrt4ERSjMM1qKMchR100hbygCmWm0FMMQMssMjA3Uz9TJqSyYN5PJTyQzcuRjQVA2MFevdVNzro7yvYe5VGcPzJlgskix5l4VMFpNe7PZxMrlb7FiyRzMJtPgDYKIy+Xmq227+e7Hg4G46TRFWdKL1bZe9d58PliWhaIog1cOMoqikPliOs62Tk7VXFLrJtSstuXUyamsWDLHz3alsZX2jmtqXT4Q8XGRJMRF+cprVubxx19VNNgdqvypTsCCrJl+3X7j1l18+0MFUvbbcAUVk8nE52veYVH2bADCwkJ5e8ErfPl1mSp/qvvupIlJvuMGu0OX4AHcbjdrN+7A2dbls2VMHa/an+oEjBoZ6jtua7+qS/Beenp6aWxy+srho0ep9qX/7DXEGE6A0QKMRvVVYDCSxsZRuHoxiQkxAfmxNzsp2rSD+obWICnzR7MEFK5ezKuzngvYT/qUNACWr9ocsK97MTwEtHJctGkHQNCGgFZoloD6hlbNum0weeSHwHACjBZgNMPrAE28MrwOeGgYUuuAuJgxWBKifeXuGzc5erz60VgHpKUkUlZS6Gc7erxa87XEkBgC3uD73utrbm2nePNOzb/b8ASkJlso/b7AL3iHs5PFy4ux1Tdr/v2GJiA12UJZSSGW+Dvj3uHsJG9ZERcuNeiiQfN1AEDx5p39fs2Bun1ufhG1tgCf+PwPdFkHWKdN8AtsqAQPOg2BhLgoykoKSUtJHFLBg4Y9YP2WUqzTJvgC9SbBe+zFyOBBwx5Qd7mJ3PwimlvbfbaEuKghFTxoPARqbfZ+SfAyFIIHHeaAWpudnKXraGpp89m813mjgwcN54C+1F1uImfpOj77eBFw78uiUahOQFNLm2+rOjYxhhEjQujp6R2wvq2+OWjreiEEsdERvvL17huqfakeAidOXfAdR0dFsHbNu5jN2v9LRAjB+/nzSLTc2WWeO39Zvb9Ua66qx7pjE2M59PMGwsLuPCVucXTQ3NJ/wgsmsdERfsG7XG7ezCtQnQTVQ6DB7qB4y06+KFzqs8XHRhIfG6nWpSq2lewPqAeYIi3pq4DQQWveg+oztTTaHWS+lE6IWZf51IfL5WZbyQG+2b4vkP8mdIlUa+4pID0QMSlJCSzKns2USSlEhGv7Jk33jX85+4+N3fuPcPa8LVB350SqNXc3kB0EbQ8jhxUk+4xWYSBHlDC36yCIbqOVGIIQFUpNzZ5r4NlqtBbdkZytqyqtUgAUs3u9vPXO3SODFLIAbq8EL1Xu6USIj4yVpB8Cecx2snw/9HlpqrOpujrSkhENvGCYMj2QON0e+XpXS00b3LUXiDGPXo2gwhhlutAjkFn1p3dd9Br8di92e6WnY8ZTeyKdwgJiuv76NETilELMrTtVdqSvuf/27cwZ2dF8+tcoS4YDyAS0fQNCBwTyGAqv2U6WVfU/dx+Snsl53OwRGzywUOh08ySoSM5KIQptJ0v3DlTlvgnwMjFj0bhe4VkgJC9LQYaAWFRuoLRCwjUBV4BGpPwTRTlQV1Xa7xe/m/8AM18ZUNoDnegAAAAASUVORK5CYII=
// @match        https://*.bobbyeduc.com.br/Admin/Diarios/Solicitacoes*
// @run-at       document-idle
// @grant        none
// @noframes
// @homepage     https://github.com/louanfontenele/BobbyEduc-Suite
// @homepageURL  https://github.com/louanfontenele/BobbyEduc-Suite
// @source       https://github.com/louanfontenele/BobbyEduc-Suite
// @supportURL   https://github.com/louanfontenele/BobbyEduc-Suite/issues
// @updateURL    https://raw.githubusercontent.com/louanfontenele/BobbyEduc-Suite/main/dist/bobbyeduc-suite.meta.js
// @downloadURL  https://raw.githubusercontent.com/louanfontenele/BobbyEduc-Suite/main/dist/bobbyeduc-suite.user.js
// ==/UserScript==

/*
LICENÇA DE USO DO BOBBYEDUC SUITE — VERSÃO 1.0
Copyright (c) 2026 Louan Fontenele. Todos os direitos reservados,
exceto pelas permissões expressas nesta licença.

1. PERMISSÕES
É concedida a qualquer pessoa, gratuitamente, licença não exclusiva,
mundial e por prazo indeterminado para instalar, executar e utilizar o
BobbyEduc Suite em sua forma original, para fins pessoais, educacionais,
institucionais, profissionais e comerciais internos, em qualquer
dispositivo, organização ou município. É permitida a cópia necessária à
instalação, ao uso e ao backup, e a redistribuição gratuita de cópias
integrais e inalteradas, desde que acompanhadas desta licença e dos avisos
de autoria. A configuração das opções oferecidas pelo próprio programa
não constitui modificação do código.

2. RESTRIÇÕES
Sem autorização prévia, expressa e por escrito de Louan Fontenele, não é
permitido:
(a) modificar, adaptar, traduzir ou criar obras derivadas do código ou
da documentação licenciada, inclusive para uso próprio;
(b) distribuir versões modificadas;
(c) vender, revender, sublicenciar mediante pagamento, alugar ou cobrar
pelo acesso, pela distribuição ou pelo fornecimento do software, inclusive
como componente de produto ou serviço pago;
(d) remover ou alterar avisos de autoria, direitos autorais ou licença,
ou apresentar o software como criação de outra pessoa.

A utilização interna por uma empresa, inclusive no exercício de sua
atividade econômica, não constitui por si só venda do software.
As permissões e restrições acima aplicam-se na medida admitida pela
legislação aplicável e não afastam direitos legais inderrogáveis.

3. DIREITOS E TERCEIROS
O código-fonte é disponibilizado para consulta sob esta licença; não
é software de código aberto no sentido das licenças aprovadas pela OSI.
Nenhum direito sobre marcas, sistemas ou dados de terceiros é concedido.
A licença não autoriza acesso a sistemas sem permissão, nem substitui
regras institucionais ou obrigações de proteção de dados. Componentes de
terceiros, se houver, permanecem sujeitos às suas respectivas licenças.

4. GARANTIAS E RESPONSABILIDADE
O software é fornecido no estado em que se encontra, sem garantias
expressas ou implícitas, na máxima extensão permitida pela legislação.
O usuário deve verificar as operações e manter backups adequados.
Na máxima extensão legalmente permitida, o titular não responde por
danos decorrentes do uso ou da impossibilidade de uso do software.
Esta cláusula não exclui responsabilidades que a lei não permita excluir.

5. DESCUMPRIMENTO E AUTORIZAÇÕES
Os direitos concedidos por esta licença cessam em caso de descumprimento
de suas condições, ressalvadas as disposições legais aplicáveis.
Permissões adicionais devem ser solicitadas diretamente ao titular
Louan Fontenele, pelo repositório oficial:
https://github.com/louanfontenele/BobbyEduc-Suite

Não há concessão de direitos além daqueles expressamente previstos.
*/

(() => {
  'use strict';
  if (location.pathname.replace(/\/$/, '').toLowerCase() !== '/admin/diarios/solicitacoes') return;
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
// Adaptador da página do BobbyEduc: utilitários de DOM, tabela, formulário e avisos.
if (document.getElementById('be-lote-host')) return;
const txt = el => (el?.innerText || el?.textContent || '').trim().replace(/\s+/g, ' ');
const visible = el =>
  !!el &&
  el.isConnected &&
  el.getClientRects().length > 0 &&
  getComputedStyle(el).visibility !== 'hidden' &&
  !el.closest('[hidden]');
const usable = el => visible(el) && !el.disabled && el.getAttribute('aria-disabled') !== 'true';
const all = (sel, root = document) => [...root.querySelectorAll(sel)];
// Test hook: only the synthetic test pages (fixture host or about:blank) may shorten waits, 0.05 to 1.
// Real BobbyEduc domains always run at 1, whatever the page sets.
const timeScale = (() => {
  const v = Number(window.__beTimeScale);
  const testPage = location.hostname === 'fixture.bobbyeduc.com.br' || location.protocol === 'about:';
  return testPage && v >= 0.05 && v < 1 ? v : 1;
})();
const sleep = ms => new Promise(r => setTimeout(r, ms * timeScale));
const waitFor = async (fn, desc, timeout = 15000) => {
  const end = Date.now() + timeout * timeScale;
  while (Date.now() < end) {
    const result = fn();
    if (result) return result;
    await sleep(125);
  }
  throw new Error('Tempo esgotado: ' + desc);
};
const unique = (items, desc) => {
  if (items.length > 1) throw new Error('Mais de um elemento encontrado: ' + desc);
  return items[0] || null;
};
const button = (root, label) =>
  unique(
    all('button, a, input[type=button], input[type=submit]', root).filter(
      el => usable(el) && norm(el.value && el.tagName === 'INPUT' ? el.value : txt(el)) === norm(label),
    ),
    label,
  );
function setField(el, value) {
  if (!usable(el) || el.readOnly) throw new Error('Campo indisponivel: ' + el.id);
  const proto =
    el.tagName === 'SELECT'
      ? HTMLSelectElement.prototype
      : el.tagName === 'TEXTAREA'
        ? HTMLTextAreaElement.prototype
        : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
  if (el.value !== value) throw new Error('O campo nao aceitou o valor: ' + el.id);
}
function formFields() {
  const responses = all('textarea[id^="text_resposta"]').filter(visible);
  const response = unique(responses, 'campo Resposta visivel');
  if (!response) return null;
  const suffix = response.id.slice('text_resposta'.length);
  if (!suffix) throw new Error('ID da solicitacao ausente.');
  const situation = document.getElementById('select_situacao' + suffix);
  const date = document.getElementById('data_limite' + suffix);
  if (!visible(situation) || !visible(date)) return null;
  let root = response.closest('.modal, [role="dialog"], .modal-content');
  if (!root || !root.contains(situation) || !root.contains(date)) {
    root = response.parentElement;
    while (
      root &&
      root !== document.body &&
      !(root.contains(situation) && root.contains(date) && button(root, 'Salvar'))
    )
      root = root.parentElement;
  }
  if (!root || root === document.body) throw new Error('Nao foi possivel isolar o formulario.');
  const save = button(root, 'Salvar');
  if (!save) return null;
  return { response, situation, date, root, save, suffix };
}
function listTable() {
  const tables = all('table').filter(t => {
    if (!visible(t)) return false;
    const headers = norm(all('th', t).map(txt).join(' '));
    return ['professor', 'escola', 'turma', 'disciplina', 'periodo'].every(h => headers.includes(h));
  });
  return unique(tables, 'tabela de solicitacoes');
}
function scan(table) {
  if (!table) return [];
  const rows = [];
  for (const tr of all('tr', table)) {
    if (!visible(tr)) continue;
    const action = button(tr, 'Solicitação');
    if (!action) continue;
    const cells = [...tr.cells].slice(0, 5).map(txt);
    if (cells.length !== 5 || cells.some(v => !v)) throw new Error('Linha com estrutura inesperada.');
    // A identidade usa os cinco campos da tabela. Pedidos repetidos do mesmo diário (mesmos cinco campos)
    // não podem ser distinguidos: só o primeiro é processável; os demais ficam marcados e bloqueados,
    // sem impedir o resto da lista. Depois que o primeiro sai da lista, o próximo passa a ser único.
    const base = JSON.stringify(cells.map(norm));
    const seen = rows.filter(r => r.base === base).length;
    rows.push({ key: seen ? base + '#' + (seen + 1) : base, base, cells, action, duplicate: seen > 0 });
  }
  return rows;
}
// Any other visible system alert (an error message after Save, for example), with its text and OK button.
const alertSelector = '.swal2-popup, .sweet-alert, .swal-modal, [role="alertdialog"]';
function otherAlert(ignore = new Set()) {
  const roots = all(alertSelector).filter(visible);
  for (const root of roots) {
    if (ignore.has(root)) continue;
    const text = txt(root);
    if (!text || norm(text).includes('solicitacao atendida com sucesso')) continue;
    const ok =
      button(root, 'OK') ||
      unique(all('button.swal2-confirm, button.confirm, button.swal-button--confirm', root).filter(usable), 'confirmação do aviso');
    return { root, ok, text: text.replace(/\s*OK\s*$/i, '').slice(0, 300) };
  }
  return null;
}
function successAlert() {
  const expected = 'solicitacao atendida com sucesso';
  const roots = all('.swal2-popup, .sweet-alert, .swal-modal, [role="alertdialog"]').filter(visible);
  for (const root of roots) {
    if (!norm(txt(root)).includes(expected)) continue;
    const ok =
      button(root, 'OK') ||
      unique(
        all('button.swal2-confirm, button.confirm, button.swal-button--confirm', root).filter(usable),
        'confirmacao de sucesso',
      );
    if (ok) return { root, ok };
  }
  // Fallback para versoes diferentes do SweetAlert, sem clicar em OK de outros avisos.
  const headings = all('h1,h2,h3,[role="heading"]').filter(el => visible(el) && norm(txt(el)) === expected);
  for (const heading of headings) {
    let root = heading.parentElement;
    for (let i = 0; root && root !== document.body && i < 5; i++, root = root.parentElement) {
      const ok = button(root, 'OK');
      if (ok) return { root, ok };
    }
  }
  return null;
}
function currentYear(table) {
  const root = table?.closest('.modal, [role="dialog"], .modal-content');
  if (!root) return '';
  const candidates = all('input,select', root).filter(el => visible(el) && /^\d{4}$/.test(el.value));
  return candidates.length === 1 ? candidates[0].value : '';
}
// Ícones: Lucide 1.84.0 (https://lucide.dev), embutidos; gerado por scripts/icons.mjs, não edite à mão.
/*
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const ICONS = {
  "inbox": [["polyline",{"points":"22 12 16 12 14 15 10 15 8 12 2 12"}],["path",{"d":"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}]],
  "history": [["path",{"d":"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{"d":"M3 3v5h5"}],["path",{"d":"M12 7v5l4 2"}]],
  "chart": [["path",{"d":"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{"d":"M18 17V9"}],["path",{"d":"M13 17V5"}],["path",{"d":"M8 17v-3"}]],
  "settings": [["path",{"d":"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{"cx":"12","cy":"12","r":"3"}]],
  "refresh": [["path",{"d":"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{"d":"M21 3v5h-5"}],["path",{"d":"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{"d":"M8 16H3v5"}]],
  "unlock": [["rect",{"width":"18","height":"11","x":"3","y":"11","rx":"2","ry":"2"}],["path",{"d":"M7 11V7a5 5 0 0 1 9.9-1"}]],
  "check": [["path",{"d":"M20 6 9 17l-5-5"}]],
  "square": [["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}]],
  "list": [["path",{"d":"M13 5h8"}],["path",{"d":"M13 12h8"}],["path",{"d":"M13 19h8"}],["path",{"d":"m3 17 2 2 4-4"}],["path",{"d":"m3 7 2 2 4-4"}]],
  "filter": [["path",{"d":"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"}]],
  "calendar": [["path",{"d":"M8 2v3"}],["path",{"d":"M16 2v3"}],["rect",{"x":"3","y":"3","width":"18","height":"18","rx":"2"}],["path",{"d":"M3 9h18"}],["path",{"d":"M8 13h.01"}],["path",{"d":"M12 13h.01"}],["path",{"d":"M16 13h.01"}],["path",{"d":"M8 17h.01"}],["path",{"d":"M12 17h.01"}],["path",{"d":"M16 17h.01"}]],
  "file": [["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{"d":"M10 9H8"}],["path",{"d":"M16 13H8"}],["path",{"d":"M16 17H8"}]],
  "download": [["path",{"d":"M12 15V3"}],["path",{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{"d":"m7 10 5 5 5-5"}]],
  "upload": [["path",{"d":"M12 3v12"}],["path",{"d":"m17 8-5-5-5 5"}],["path",{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]],
  "folder": [["path",{"d":"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]],
  "link": [["path",{"d":"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{"d":"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{"x1":"8","x2":"8","y1":"2","y2":"5"}],["line",{"x1":"2","x2":"5","y1":"8","y2":"8"}],["line",{"x1":"16","x2":"16","y1":"19","y2":"22"}],["line",{"x1":"19","x2":"22","y1":"16","y2":"16"}]],
  "pause": [["rect",{"x":"14","y":"3","width":"5","height":"18","rx":"1"}],["rect",{"x":"5","y":"3","width":"5","height":"18","rx":"1"}]],
  "play": [["path",{"d":"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]],
  "stop": [["circle",{"cx":"12","cy":"12","r":"10"}],["rect",{"x":"9","y":"9","width":"6","height":"6","rx":"1"}]],
  "left": [["path",{"d":"m15 18-6-6 6-6"}]],
  "right": [["path",{"d":"m9 18 6-6-6-6"}]],
  "print": [["path",{"d":"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{"d":"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{"x":"6","y":"14","width":"12","height":"8","rx":"1"}]],
  "trash": [["path",{"d":"M10 11v6"}],["path",{"d":"M14 11v6"}],["path",{"d":"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{"d":"M3 6h18"}],["path",{"d":"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]],
  "edit": [["path",{"d":"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{"d":"m15 5 4 4"}]],
  "info": [["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M12 16v-4"}],["path",{"d":"M12 8h.01"}]],
  "moon": [["path",{"d":"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]],
  "sun": [["circle",{"cx":"12","cy":"12","r":"4"}],["path",{"d":"M12 2v2"}],["path",{"d":"M12 20v2"}],["path",{"d":"m4.93 4.93 1.41 1.41"}],["path",{"d":"m17.66 17.66 1.41 1.41"}],["path",{"d":"M2 12h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"m6.34 17.66-1.41 1.41"}],["path",{"d":"m19.07 4.93-1.41 1.41"}]],
  "minus": [["path",{"d":"M5 12h14"}]],
  "x": [["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],
  "save": [["path",{"d":"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{"d":"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{"d":"M7 3v4a1 1 0 0 0 1 1h7"}]],
  "clock": [["line",{"x1":"10","x2":"14","y1":"2","y2":"2"}],["line",{"x1":"12","x2":"15","y1":"14","y2":"11"}],["circle",{"cx":"12","cy":"14","r":"8"}]],
  "copy": [["rect",{"width":"14","height":"14","x":"8","y":"8","rx":"2","ry":"2"}],["path",{"d":"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]],
  "bell": [["path",{"d":"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{"d":"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]],
  "layout": [["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M3 9h18"}],["path",{"d":"M9 21V9"}]],
  "camera": [["path",{"d":"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{"d":"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{"d":"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{"d":"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{"d":"M7 12h10"}]],
  "sparkle": [["path",{"d":"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{"d":"M20 2v4"}],["path",{"d":"M22 4h-4"}],["circle",{"cx":"4","cy":"20","r":"2"}]],
  "shield": [["path",{"d":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{"d":"m9 12 2 2 4-4"}]],
  "book": [["path",{"d":"M12 5v16"}],["path",{"d":"m16 12 2 2 4-4"}],["path",{"d":"M22 6V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2h4.001A2 2 0 0022 17v-1.344"}]],
  "plus": [["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]],
  "diagnose": [["path",{"d":"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{"d":"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{"d":"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{"d":"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{"cx":"12","cy":"12","r":"3"}],["path",{"d":"m16 16-1.9-1.9"}]],
  "test": [["path",{"d":"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"}],["path",{"d":"M6.453 15h11.094"}],["path",{"d":"M8.5 2h7"}]],
};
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
shadow.innerHTML = `<style>
  /* BobbyEduc Suite UI 3.5: one stylesheet, no overrides between layers. Order: tokens, base, layout, components, dialog, responsive. */
  :host{font:14px/1.45 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#0f1b3d;-webkit-text-size-adjust:100%;text-size-adjust:100%}
  *{box-sizing:border-box}[hidden]{display:none!important}

  /* Tokens */
  .panel{color-scheme:light;--bg:#fff;--surface:#f4f6fb;--surface-2:#e9edf5;--ink:#0f1b3d;--muted:#55657e;--line:#dbe2ec;--line-strong:#c3ccdb;
    --accent:#4f46e5;--button-accent:#4f46e5;--accent-hover:#4338ca;--accent-soft:#eef0ff;--accent-text:#4338ca;--focus:#4338ca;
    --danger:#b91c1c;--danger-soft:#fdecec;--warn:#a14a06;--warn-soft:#fff5e8;--ok:#047857;
    --head:#1e2b52;--head-ink:#fff;--head-muted:#c7d2f2;--shadow:0 18px 50px #0f172a3d,0 2px 6px #0f172a1f;
    --radius:12px;--radius-sm:8px;--control-gap:8px;--section-gap:10px}
  .panel.dark{color-scheme:dark;--bg:#0f1522;--surface:#172033;--surface-2:#202b41;--ink:#e6ebf4;--muted:#a2b0c6;--line:#2b364c;--line-strong:#3b4863;
    --accent:#6366f1;--button-accent:#5154d6;--accent-hover:#5f62e4;--accent-soft:#23285a;--accent-text:#b4bffd;--focus:#a5b4fc;
    --danger:#fca5a5;--danger-soft:#3a1e26;--warn:#fbbf24;--warn-soft:#33270f;--ok:#6ee7b7;
    --head:#162039;--head-ink:#f1f4fb;--head-muted:#a9b6d3;--shadow:0 18px 50px #00000080,0 0 0 1px #ffffff0d}
  .compact{--control-gap:6px;--section-gap:7px}

  /* Launcher (outside the panel: fixed brand colors work on both themes) */
  .launcher{display:flex;align-items:center;gap:8px;width:100%;min-width:0;min-height:40px;padding:9px 12px;background:#1e2b52;color:#fff;border:1px solid #ffffff38;border-radius:12px;box-shadow:0 6px 18px #0f172a33;text-align:left;cursor:pointer;font:600 13px/1.35 inherit;transition:background .15s ease,transform .15s ease}
  /* Explicit :not(:disabled) so no generic button rule can win here (the launcher lives outside .panel tokens). */
  .launcher:hover,.launcher:hover:not(:disabled){background:#2c3d6f;border-color:#ffffff59}.launcher:active{transform:translateY(1px)}.launcher:focus-visible{outline:2px solid #93c5fd;outline-offset:2px}
  .launcher .launch-title{flex:1;min-width:0;overflow-wrap:anywhere}.launcher .launch-icon{flex:none;width:18px;height:18px;flex-basis:18px;vertical-align:middle}.launcher .launch-plus{flex:none;display:inline-flex;opacity:.85}.launcher .launch-plus-icon{width:16px;height:16px}

  /* Panel shell */
  .panel{display:flex;flex-direction:column;min-width:0;max-height:var(--be-available-height,calc(100vh - 32px));background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:16px;overflow:hidden;box-shadow:var(--shadow)}
  header{flex:none;display:flex;align-items:center;gap:8px;min-width:0;padding:10px 12px;background:var(--head);color:var(--head-ink);border-bottom:1px solid #ffffff14}
  header div{flex:1;min-width:0;overflow-wrap:anywhere}header strong{font-size:16px;letter-spacing:.1px}header small{display:block;font-size:12px;color:var(--head-muted)}
  header button{background:#ffffff14;color:var(--head-ink);border-color:#ffffff2e}.panel header button:hover:not(:disabled){background:#ffffff26;border-color:#ffffff4d}
  header button.be-icon-control{flex:0 0 auto;width:36px;height:36px;padding:6px}.panel header button:focus-visible{outline-color:#bfdbfe}
  main{flex:1 1 auto;min-width:0;min-height:0;overflow:auto;overscroll-behavior:contain;padding:12px;scroll-padding:12px;scrollbar-width:thin;scrollbar-color:var(--line-strong) transparent}
  .compact main{padding:9px}

  /* Base controls */
  button,input,textarea,select{font:inherit;color:inherit}
  button,select,input,textarea,summary{max-width:100%;min-width:0}
  button{min-height:36px;padding:7px 11px;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-sm);font-weight:600;line-height:1.35;white-space:normal;overflow-wrap:anywhere;cursor:pointer;transition:background .15s ease,border-color .15s ease,color .15s ease}
  .panel button:hover:not(:disabled){background:var(--surface-2);border-color:var(--line-strong)}
  button:active:not(:disabled){transform:translateY(1px)}
  button:disabled{opacity:.55;cursor:not-allowed}
  .panel button.primary,.panel .tabs .active,.panel .quick button[aria-pressed=true]{background:var(--button-accent);border-color:var(--button-accent);color:#fff}
  .panel button.primary:hover:not(:disabled){background:var(--accent-hover);border-color:var(--accent-hover)}
  button.stop,button.danger{color:var(--danger)}
  .panel button.stop:hover:not(:disabled),.panel button.danger:hover:not(:disabled){background:var(--danger-soft);border-color:var(--danger)}
  input:not([type=checkbox]):not([type=range]),textarea,select{width:100%;min-width:0;padding:8px 10px;background:var(--bg);border:1px solid var(--line-strong);border-radius:var(--radius-sm);transition:border-color .15s ease,box-shadow .15s ease}
  input:not([type=checkbox]):not([type=range]):hover:not(:disabled),textarea:hover:not(:disabled),select:hover:not(:disabled){border-color:var(--muted)}
  input:not([type=checkbox]):not([type=range]):focus,textarea:focus,select:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
  input[type=date],input[type=number],select{min-inline-size:0;max-inline-size:100%}
  input[type=range]{width:100%;padding:0;accent-color:var(--accent)}
  input[type=checkbox]{accent-color:var(--accent)}
  ::placeholder{color:var(--muted);opacity:1}
  textarea{resize:vertical;min-height:58px}
  label{font-weight:600}
  a{color:var(--accent-text);text-decoration:underline;text-underline-offset:2px}
  small,.hint{color:var(--muted);font-size:12px;overflow-wrap:anywhere}.hint{margin:4px 0}
  .warning{color:var(--warn);font-size:12px;overflow-wrap:anywhere}
  .panel button:focus-visible,.panel input:focus-visible,.panel textarea:focus-visible,.panel select:focus-visible,.panel summary:focus-visible,.panel a:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
  .full{width:100%}.mt{margin-top:7px}.my{margin-block:7px}

  /* Icons */
  .be-icon{display:inline-block;width:16px;height:16px;flex:0 0 16px;vertical-align:-3px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
  button.be-icon-control{display:inline-flex;align-items:center;justify-content:center;gap:6px;text-align:center}
  .be-label{min-width:0;overflow-wrap:anywhere}
  .section h3 .be-icon,#autobar strong .be-icon{margin-inline-end:6px;color:var(--accent-text)}

  /* Disclosure: one chevron for every <details>, no native marker */
  summary{display:flex;align-items:center;gap:8px;cursor:pointer;list-style:none;font-weight:650;line-height:1.45;overflow-wrap:anywhere}
  summary::-webkit-details-marker{display:none}
  summary::after{content:'';flex:none;width:7px;height:7px;margin-left:auto;border:solid var(--muted);border-width:0 2px 2px 0;transform:translateY(-2px) rotate(45deg);transition:transform .15s ease}
  details[open]>summary::after{transform:translateY(1px) rotate(-135deg)}
  summary .be-icon{color:var(--accent-text)}

  /* Layout primitives */
  .row{display:flex;flex-wrap:wrap;gap:var(--control-gap);align-items:center;min-width:0}
  .row>*{flex:1 1 120px;min-width:0}.row.quick>*{flex:0 1 auto}.row input[type=checkbox]{flex:none}
  .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
  .field{margin:6px 0}
  .section{min-width:0;margin-block:var(--section-gap);padding:11px;border:1px solid var(--line);border-radius:var(--radius);background:var(--bg);overflow-wrap:anywhere}
  .compact .section{padding:7px}
  .section>h3{display:flex;align-items:center;font-size:13px;line-height:1.4;margin:0 0 9px}
  details.section>summary{padding-block:3px}details.section[open]>summary{margin-bottom:8px}
  .section .section{background:var(--surface);border-color:transparent}
  .section .section .section{background:var(--bg);border-color:var(--line)}
  .section>label:not(.choice),#responsedetails>label{display:block;margin-block:8px 4px}

  /* Tabs: segmented control */
  .tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-bottom:10px;padding:4px;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius)}
  .tabs button{min-width:0;padding:7px 5px;background:transparent;border-color:transparent;color:var(--muted)}
  .panel .tabs button:hover:not(:disabled){background:var(--surface-2);border-color:transparent;color:var(--ink)}
  .panel .tabs button.active,.panel .tabs button.active:hover:not(:disabled){background:var(--button-accent);border-color:var(--button-accent);color:#fff;box-shadow:0 1px 3px #0f172a33}

  /* Stats */
  .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:8px 0}
  .stats div{min-width:0;padding:8px 10px;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-sm);overflow-wrap:anywhere}
  .compact .stats div{padding:6px}
  .stats small{display:block;line-height:1.3}
  .stats b{display:block;font-size:clamp(18px,4vw,23px);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
  #chosen{color:var(--accent-text)}

  /* Action card */
  .sticky{margin:8px 0;padding:10px;border:1px solid var(--accent);border-radius:var(--radius);background:var(--accent-soft)}
  #actiondate{margin:0 0 6px;color:var(--ink);font-weight:650}#actionhint{margin-top:6px}
  #actionhint.warning{color:var(--warn)}

  /* Accordions inside the work tab */
  .advanced{margin:8px 0;border:1px solid var(--line);border-radius:10px;overflow:hidden}
  .advanced>summary{padding:10px;background:var(--surface)}
  #advanced>summary::after{margin-left:0}
  .advanced-body{padding:9px}
  .advanced-count{min-width:0;color:var(--muted);font-size:11px;font-weight:500;overflow-wrap:anywhere;text-align:end}
  .advanced-count:not(:empty){margin-left:auto;padding:1px 8px;border-radius:99px;background:var(--bg);border:1px solid var(--line)}
  .filters{margin:7px 0}
  .filters details{min-width:0;padding:8px;border:1px solid var(--line);border-radius:var(--radius-sm);background:var(--bg)}
  .filters details[open]>summary{margin-bottom:7px}
  .filters summary{font-weight:600}
  .filter-actions{display:flex;flex-wrap:wrap;gap:5px;margin:5px 0}.filter-actions button{flex:1 1 95px;min-width:0;min-height:30px;padding:4px 6px;font-size:11px}
  .choices{max-height:135px;overflow:auto;margin-top:4px;scrollbar-width:thin}
  .choice{display:flex;align-items:flex-start;gap:8px;min-width:0;padding:4px 0;font-weight:400;line-height:1.45;overflow-wrap:anywhere;cursor:pointer}
  .choice input,.item input{flex:none;width:16px;height:16px;margin:.18em 0 0}
  .choice>span,.item>span{flex:1;min-width:0;overflow-wrap:anywhere}
  .quick{margin:6px 0}.date-note{margin-top:4px}

  /* Lists */
  .items{max-height:270px;overflow:auto;overscroll-behavior:contain;margin-top:7px;border:1px solid var(--line);border-radius:var(--radius-sm);scrollbar-width:thin}
  .items:empty{display:none}
  .item{display:flex;gap:8px;align-items:flex-start;min-width:0;padding:9px;border-bottom:1px solid var(--line);font-weight:400;overflow-wrap:anywhere}
  label.item{cursor:pointer}label.item:hover{background:var(--surface)}
  .item:last-child{border-bottom:0}.compact .item{padding:6px}
  .item b,.item small{display:block}
  .reason{display:block;margin-top:4px;padding:5px 8px;border-radius:6px;background:var(--surface);color:var(--ink);font-size:12px;white-space:pre-wrap;overflow-wrap:anywhere}
  .group{padding:6px 9px;background:var(--surface);border-bottom:1px solid var(--line);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.3px;overflow-wrap:anywhere}
  .log{max-height:110px;overflow:auto;overscroll-behavior:contain;padding:8px 10px;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-sm);font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}
  .bar{height:7px;margin:6px 0;background:var(--surface-2);border-radius:99px;overflow:hidden}.bar div{width:0;height:100%;background:var(--accent);border-radius:99px;transition:width .25s ease}
  #processcontrols{margin-block:9px}

  /* History */
  .historyrow{display:block}.historyrow b{display:block}.historyrow>small{margin-top:3px}.historyrow>button{margin-top:7px}
  #historyclear{margin-top:8px}
  #history .be-pagination{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:6px;margin:7px 0}
  #history .be-pagination #histprint{grid-column:1/-1}#history .be-pagination button{min-width:0}
  #histpage{min-width:38px;font-size:11px;text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums}
  #history>.section>input[type=search]{margin:8px 0}
  #historyitems{margin-top:6px}
  #backupsection .section{margin-block:8px}#backuphelp p{margin:8px 0;line-height:1.7;overflow-wrap:anywhere}
  #backupstatus{padding:8px 9px;border:1px solid var(--line);border-radius:var(--radius-sm);background:var(--bg);overflow-wrap:anywhere}
  #backuphelp details{margin:6px 0}#backuphelp details>summary{font-weight:600}

  /* Settings */
  #settings .section>label:not(.choice) input,#settings .section>label:not(.choice) select{display:block;margin-top:5px}
  #settings .section>input:not([type=checkbox]):not([type=file]),#settings .section>textarea,#settings .section>select{margin-block:4px}
  #settings .section>button:not(.full){margin-block:4px}
  #modelitems>.row,#profileitems>.row,#ruleitems>.row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;padding:7px 0;border-top:1px solid var(--line)}
  #modelitems>.row>span,#profileitems>.row>span,#ruleitems>.row>span{min-width:0;overflow-wrap:anywhere}
  #ruleoutput{white-space:pre-wrap}#resumearea{border-color:var(--warn);background:var(--warn-soft)}
  #responsedetails{margin-top:6px}#responsedetails[open]>summary{margin-bottom:8px}

  /* Dashboard */
  #dashboard .section>div[id^=dash]:not(.stats){margin-top:14px}
  #dashboard .section>div[id^=dash]:not(.stats)>.row{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(36px,.65fr);gap:8px;min-height:25px}
  #dashboard .row>small{min-width:0;overflow-wrap:anywhere}#dashboard .row>b{text-align:end;font-variant-numeric:tabular-nums}
  .dashbar{height:8px;background:var(--surface-2);border-radius:99px;overflow:hidden}.dashbar i{display:block;height:100%;background:var(--accent);border-radius:99px}

  /* Continuous automation bar */
  #autobar{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;align-items:center;margin-top:0;padding:10px;background:var(--accent-soft);border-color:var(--accent)}
  #autobar strong{display:flex;align-items:center;min-width:0;overflow-wrap:anywhere}
  #autostatus{grid-column:1;min-width:0;margin:0;font-variant-numeric:tabular-nums}
  #autostop{grid-column:2;grid-row:1/3;width:auto;max-width:160px}

  /* Review dialog: centered on the visual viewport, header and footer fixed, body scrolls */
  dialog.review{position:fixed;inset:auto;margin:0;padding:0;overflow:hidden;
    left:calc(var(--be-left,0px) + var(--be-vw,100vw)/2 + (env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px))/2);
    top:calc(var(--be-top-offset,0px) + var(--be-vh,100vh)/2 + (env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px))/2);
    transform:translate(-50%,-50%);
    width:min(620px,calc(var(--be-vw,100vw) - 16px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)));
    max-height:calc(var(--be-vh,100vh) - 16px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));
    background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:16px;box-shadow:0 24px 80px #0006}
  dialog.review[open]{display:flex;flex-direction:column}
  dialog.review::backdrop{background:#0f172a99;backdrop-filter:blur(2px)}
  .review-head{flex:none;display:flex;gap:12px;align-items:center;min-width:0;padding:16px 18px;border-bottom:1px solid var(--line)}
  .review-head>div{min-width:0;overflow-wrap:anywhere}
  .review-icon{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:11px;background:var(--accent-soft);color:var(--accent-text)}
  .review-icon .be-icon{width:22px;height:22px;flex:none}
  .review-head h2{margin:0;font-size:18px;line-height:1.3}.review-head p{margin:3px 0 0;color:var(--muted)}
  .review-body{flex:1 1 auto;min-width:0;min-height:0;overflow:auto;overscroll-behavior:contain;padding:12px 16px;overflow-wrap:anywhere}
  .review-body>p{margin:12px 0 6px}
  .review-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
  .review-stats div{min-width:0;padding:10px;background:var(--surface);border:1px solid var(--line);border-radius:9px;overflow-wrap:anywhere}
  .review-stats b{display:block;margin-top:3px;font-size:17px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
  .review-response{max-height:100px;overflow:auto;overscroll-behavior:contain;margin:5px 0 12px;padding:10px;background:var(--surface);border:1px solid var(--line);border-left:3px solid var(--accent);border-radius:8px;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}
  .review-summary{margin:9px 0;color:var(--muted);font-size:12px;overflow-wrap:anywhere}
  .review-details{margin-top:12px;border:1px solid var(--line);border-radius:10px;overflow:hidden}
  .review-details summary{padding:10px 12px;background:var(--surface)}
  .review-details-content{padding:10px}
  .review-list{max-height:240px;overflow:auto;overscroll-behavior:contain;margin-top:6px;border:1px solid var(--line);border-radius:9px}
  .review-list .group{position:sticky;top:0}
  .review-list .item,.review-list .item span{display:block}
  .review-list .item small{margin:2px 0;white-space:pre-wrap}
  .review-list .item .reason{max-height:90px;overflow:auto}
  .review-note{margin:10px 0 0;padding:8px 10px;border-radius:8px;background:var(--warn-soft);color:var(--warn);font-size:12px;line-height:1.45}
  .review-footer{flex:none;z-index:1;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;padding:10px 12px;background:var(--bg);border-top:1px solid var(--line)}
  .review-footer button{flex:0 1 auto;max-width:100%;min-height:40px;padding:9px 14px}

  /* Host-driven responsive states (set by fitViewport) */
  :host([data-be-smallpanel]) .tabs{grid-template-columns:repeat(2,minmax(0,1fr))}
  :host([data-be-smallpanel]) .grid{grid-template-columns:minmax(0,1fr)}
  :host([data-be-smallpanel]) #autobar{grid-template-columns:minmax(0,1fr)}
  :host([data-be-smallpanel]) #autostop{grid-column:1;grid-row:auto;width:100%;max-width:none;margin-top:4px}
  :host([data-be-xs]) .stats,:host([data-be-xs]) .review-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
  :host([data-be-xs]) #work .stats>div:last-child{grid-column:1/-1}
  :host([data-be-xs]) .review-stats>div:nth-child(2){grid-column:1/-1;grid-row:2}
  :host([data-be-xs]) .review-stats b{font-size:15px}
  :host([data-be-xs]) #dashboard .section>div[id^=dash]:not(.stats)>.row{grid-template-columns:minmax(0,1fr) auto;gap:4px 8px;margin-bottom:8px}
  :host([data-be-xs]) #dashboard .dashbar{grid-column:1/-1}
  :host([data-be-xs]) #modelitems>.row,:host([data-be-xs]) #profileitems>.row,:host([data-be-xs]) #ruleitems>.row{grid-template-columns:repeat(2,minmax(0,1fr))}
  :host([data-be-xs]) #modelitems>.row>span,:host([data-be-xs]) #profileitems>.row>span,:host([data-be-xs]) #ruleitems>.row>span{grid-column:1/-1}
  :host([data-be-xs]) .tabs button{gap:4px;flex-wrap:wrap}
  :host([data-be-narrow]) main{padding:9px}
  :host([data-be-narrow]) .review-head{padding:10px 12px}:host([data-be-narrow]) .review-head h2{font-size:16px}:host([data-be-narrow]) .review-icon{width:32px;height:32px}
  :host([data-be-narrow]) .review-stats b{font-size:14px}
  :host([data-be-narrow]) .review-footer button{flex:1 1 110px}
  :host([data-be-narrow]) .review-list,:host([data-be-short]) .review-list{max-height:none;overflow:visible}
  :host([data-be-narrow]) .review-list .group,:host([data-be-short]) .review-list .group{position:static}
  :host([data-be-short]) header{padding:6px 9px}
  :host([data-be-short]) .review-head{padding:7px 10px}:host([data-be-short]) .review-head p{font-size:12px}
  :host([data-be-short]) .review-body{padding:9px 10px}:host([data-be-short]) .review-footer{padding:6px 8px}
  /* Very short screens: the whole dialog scrolls, the footer with Confirm stays pinned at the bottom. */
  :host([data-be-tiny]) dialog.review[open]{display:block;overflow:auto}
  :host([data-be-tiny]) .review-body{overflow:visible}
  :host([data-be-tiny]) .review-footer{position:sticky;bottom:0}

  /* Input modes and accessibility preferences */
  @media (any-pointer:coarse){
    .panel button,.launcher,.panel .review-footer button{min-height:44px}
    .panel header button.be-icon-control{width:44px;height:44px}
    .panel input:not([type=checkbox]):not([type=file]):not([type=range]),.panel textarea,.panel select{font-size:16px;min-height:44px}
    .panel .choice,.panel details>summary,.panel .item{min-height:44px}.panel .choice{align-items:center}
    .panel .choice input,.panel .item input{width:20px;height:20px}
    .filter-actions button{min-height:44px}
    .panel .review-footer button{padding:8px}
  }
  @media (prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
  @media (forced-colors:active){.panel .tabs .active,.panel button.primary,.panel .quick button[aria-pressed=true]{border:2px solid Highlight}.panel button:focus-visible,.panel summary:focus-visible{outline-color:Highlight}summary::after{border-color:CanvasText}}
  
  /* Drag handle: the header moves the panel on wide screens */
  :host(:not([data-be-narrow])) header{cursor:grab;touch-action:none;user-select:none}
  :host(:not([data-be-narrow])) header:active{cursor:grabbing}
  header button{cursor:pointer}
  #panelwidthvalue{font-weight:500;color:var(--muted);font-variant-numeric:tabular-nums}
  .logbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:10px 0 4px}
  @media not (any-pointer:coarse){.logbar button{min-height:28px;padding:3px 9px;font-size:12px}}
  /* What's new (shown once after an update) */
  .whatsnew{margin-bottom:10px;padding:10px 12px;border:1px solid var(--accent);border-radius:var(--radius);background:var(--accent-soft)}
  .whatsnew-head{display:flex;align-items:center;gap:8px}.whatsnew-head strong{flex:1;display:flex;align-items:center;min-width:0}
  .whatsnew-head .be-icon{margin-inline-end:6px;color:var(--accent-text)}
  @media not (any-pointer:coarse){.whatsnew-head button{min-height:28px;padding:3px 10px;font-size:12px}}
  .whatsnew ul{margin:8px 0 0;padding-left:18px;max-height:180px;overflow:auto;font-size:12px;line-height:1.5}
  .whatsnew li{margin:3px 0}
  #reviewinclude{background:var(--accent-soft);color:var(--ink)}
  /* Status pills in the history; blocked (repeated) requests in the list */
  .pill{display:inline-block;margin-left:4px;padding:1px 8px;border-radius:99px;font-size:11px;font-weight:600;vertical-align:1px;border:1px solid transparent}
  .pill-ok{color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,transparent);border-color:color-mix(in srgb,var(--ok) 30%,transparent)}
  .pill-warn{color:var(--warn);background:var(--warn-soft);border-color:color-mix(in srgb,var(--warn) 30%,transparent)}
  .pill-bad{color:var(--danger);background:var(--danger-soft);border-color:color-mix(in srgb,var(--danger) 30%,transparent)}
  label.item.item-blocked{cursor:not-allowed;background:var(--warn-soft)}
  label.item.item-blocked b,label.item.item-blocked>span>small:first-of-type{opacity:.75}
</style>
<button class="launcher" id="launcher" type="button" aria-label="Abrir automação BobbyEduc" aria-controls="panel" aria-expanded="false"><span class="launch-icon"></span><span class="launch-title" id="launchTitle">BobbyEduc · Automação</span><span class="launch-plus" aria-hidden="true">+</span></button>
<div class="panel" id="panel" hidden>
<header><div><strong>BobbyEduc Suite</strong><small>Gestão de reaberturas · v3.9.0</small></div><button id="theme" aria-label="Alternar tema" title="Alternar tema">◐</button><button id="toggle" type="button" aria-label="Minimizar automação" title="Minimizar painel (Alt+Shift+B)" aria-keyshortcuts="Alt+Shift+B">−</button></header>
<main id="main">
  
<div id="whatsnew" class="whatsnew" role="region" aria-labelledby="whatsnewtitle" hidden><div class="whatsnew-head"><strong id="whatsnewtitle"></strong><button id="whatsnewok" type="button">Entendi</button></div><ul id="whatsnewlist"></ul></div>
<nav class="tabs" role="tablist" aria-label="Seções da automação"><button id="tabwork" class="active" role="tab" aria-selected="true" aria-controls="work">Solicitações</button><button id="tabhistory" role="tab" aria-selected="false" aria-controls="history" tabindex="-1">Histórico</button><button id="tabdashboard" role="tab" aria-selected="false" aria-controls="dashboard" tabindex="-1">Painel</button><button id="tabsettings" role="tab" aria-selected="false" aria-controls="settings" tabindex="-1">Ajustes</button></nav>
  
<div id="autobar" class="section" hidden><strong>Automação contínua</strong>
<div id="autostatus" class="hint" role="timer" aria-live="off"></div><button id="autostop" class="stop full" type="button">Desativar automático</button></div>
<div id="work" role="tabpanel" aria-labelledby="tabwork"><button id="scan" class="full primary">Carregar solicitações pendentes</button>
  <div class="stats"><div><small>Pendentes</small><b id="total">0</b></div><div><small>Filtradas</small><b id="matched">0</b></div><div><small>Selecionadas</small><b id="chosen">0</b></div></div>
  
<div class="section"><h3>Filtrar e selecionar</h3><input id="search" type="search" placeholder="Pesquisar em todos os campos e motivos">
<details class="advanced" id="advanced"><summary>Filtros avançados <span class="advanced-count" id="filtercount">Todos</span></summary><div class="advanced-body"><div class="hint">Marque ou desmarque opções. Combine os filtros como desejar.</div><div class="grid filters" id="filters"></div><button id="clearfilters" class="full">Restaurar todos os filtros</button><div class="field"><label for="group">Agrupar por</label><select id="group"><option value="">Sem agrupamento</option><option value="0">Professor</option><option value="1">Escola</option><option value="2">Turma</option><option value="3">Disciplina</option><option value="4">Período</option></select></div></div></details><div class="row"><button id="all">Marcar filtradas</button><button id="none">Desmarcar todas</button></div><div class="hint" id="count"></div>
<details id="listdetails" class="advanced"><summary>Conferir lista</summary><div class="items" id="items"></div></details><div class="row mt"><button id="reasons">Ler motivos das filtradas (sem salvar)</button></div><div class="hint">A leitura abre e fecha cada solicitação. Não altera os campos.</div></div>
  
<div class="section"><h3>Prazo de reabertura</h3><label for="date">Data limite</label><input id="date" type="date"><div class="hint date-note" id="datenote"></div><div class="row quick" id="quick"><button data-days="0">Hoje</button><button data-days="1">Amanhã</button><button data-days="2">+2 dias</button><button data-days="3">+3 dias</button><button data-days="7">+7 dias</button></div>
<details id="responsedetails"><summary>Editar resposta automática</summary><div class="row"><select id="templatepick" aria-label="Modelo de resposta"></select></div><label for="response">Resposta automática</label><textarea id="response"></textarea></details><div class="hint">{data} = DD/MM/AAAA · deixe em branco para não responder.</div><div class="hint" id="responsepreview"></div></div>
  
<details class="section"><summary>Exportar lista</summary><div class="row"><select id="scope"><option value="filtered">Solicitações filtradas</option><option value="selected">Selecionadas visíveis</option><option value="all">Todas carregadas</option></select><select id="format"><option value="xlsx">Excel (.xlsx)</option><option value="csv">CSV</option><option value="txt">TXT</option><option value="md">Markdown</option><option value="json">JSON</option><option value="html">HTML</option></select><button id="export">Exportar</button></div><div class="hint">Motivos não lidos serão identificados como tal.</div></details>
  
<div id="resumearea" class="section" hidden>
<div id="resumetext"></div><div class="row"><button id="resumebtn">Conferir restantes</button><button id="resumedismiss" class="danger">Descartar fila</button></div></div><div class="sticky" id="workactions">
<div id="actiondate" class="hint"></div><div class="row"><button id="test">Testar 1 (real)</button><button id="start" class="primary">Reabrir selecionadas</button></div>
<div id="actionhint" class="hint" role="status"></div></div></div>
  
<div id="history" role="tabpanel" aria-labelledby="tabhistory" hidden>
<div class="section"><h3>Histórico local de operações</h3><div class="hint">Salvo neste perfil do navegador. Não é sincronizado; exporte antes de limpar os dados. Não compartilhe relatórios sem autorização.</div>
<details class="section" id="backupsection"><summary>Backup em arquivo</summary><div class="hint">Relatório cumulativo de todo o histórico, independente da busca. Escolha uma pasta para criar um arquivo novo. O mesmo arquivo será atualizado após cada registro.</div><div class="row my"><select id="backupformat" aria-label="Formato do backup"><option value="xlsx">Excel (.xlsx)</option><option value="csv">CSV</option><option value="txt">TXT</option><option value="md">Markdown</option><option value="json">JSON (restaurável)</option><option value="html">HTML</option></select><button id="backupchoose">Escolher pasta</button></div>
<details class="section"><summary>Formatos adicionais por download</summary>
<div id="extraformats" class="grid"></div><div class="hint">Após cada lote com novos registros, baixa cópias cumulativas dos formatos marcados. O navegador pode pedir autorização para múltiplos downloads. Não substitui arquivos existentes.</div></details><div class="hint" id="backupstatus" role="status">Carregando configuração…</div>
<details class="section" id="backuphelp"><summary>Compatibilidade e solução de problemas</summary><div class="hint" id="backupbrowser" role="status"></div><button id="backupcheck" type="button" class="full">Verificar compatibilidade</button><div class="hint" id="backupdiagnostic" style="white-space:pre-wrap"></div>
<details id="helpgecko"><summary>Waterfox / Firefox / Zen / Floorp</summary><div class="hint">Não há seletor de pasta nativo. Se optar pela extensão File System Access, instale também o aplicativo auxiliar do mesmo autor, com autorização da organização. O erro webext.fsa.app indica aplicativo ausente ou não registrado neste navegador. Reinicie o navegador. Se persistir, consulte o suporte do projeto. A extensão pede acesso amplo a sites; o modo download não precisa dela. A vinculação pode precisar ser refeita após reiniciar.</div><p><a href="https://addons.mozilla.org/pt-BR/firefox/addon/file-system-access/" target="_blank" rel="noopener noreferrer">Extensão oficial</a> · <a href="https://github.com/ichaoX/ext-file/releases" target="_blank" rel="noopener noreferrer">Aplicativo auxiliar</a> · <a href="https://github.com/ichaoX/ext-file/issues" target="_blank" rel="noopener noreferrer">Suporte</a></p></details>
<details id="helpbrave"><summary>Brave</summary><div class="hint">Se a API não estiver disponível e for permitido pela organização, abra o endereço abaixo, habilite File System Access API (se a opção existir) e reinicie o Brave. Essa alteração habilita acesso a arquivos mediante autorização do usuário; não é necessária para downloads comuns. Se o navegador oferecer Permitir em todas as visitas ao recuperar o arquivo vinculado, escolha essa opção para evitar novas autorizações.</div><input id="braveflag" readonly value="brave://flags/#file-system-access-api" aria-label="Endereço da configuração Brave"></details>
<details id="helpchromium"><summary>Chrome / Edge / Opera / Vivaldi</summary><div class="hint">Use versão desktop atualizada, página HTTPS e janela normal. Vincule a pasta. Se o navegador pedir autorização novamente ao voltar ao site, clique em Autorizar acesso ao arquivo e escolha Permitir em todas as visitas, se disponível. O backup continuará automaticamente enquanto a permissão estiver concedida. Nem todos os derivados Chromium oferecem acesso persistente; não desative proteções.</div></details>
<details id="helpfallback"><summary>Safari / outros / alternativa universal</summary><div class="hint">Ative “Baixar cópia cumulativa ao final de cada lote”. Cada download contém todo o histórico; não substitui automaticamente o mesmo arquivo. Use Backup JSON para restaurar em outro perfil. O histórico local permanece separado por navegador.</div></details></details><div class="row my"><button id="backupsync">Atualizar arquivo</button><button id="backupdisconnect">Desvincular</button></div><label class="choice"><input type="checkbox" id="backupauto"> Baixar cópia cumulativa ao final de cada lote (alternativa à pasta vinculada)</label><div class="row my"><button id="backupdownload">Baixar cópia completa</button><button id="backupjson">Backup JSON</button><button id="backupimport">Restaurar JSON</button></div><input type="file" id="backupfile" accept=".json,application/json" hidden><div class="hint">A restauração mescla registros, sem apagar o histórico atual. Apenas JSON é restaurável. Use uma pasta protegida; os relatórios contêm dados profissionais.</div></details><input id="historysearch" type="search" placeholder="Pesquisar no histórico"><div class="row"><select id="histstatus"><option value="">Todas situações</option><option>Reabertura confirmada</option><option>Resultado pendente de confirmação</option><option>Não salva (continuou na lista)</option></select><select id="histcategory"><option value="">Todos os motivos</option><option>Notas</option><option>Frequência</option><option>Conceitos</option><option>Pendências</option><option>Outros</option><option>Não informado</option></select><select id="histperiod"><option value="all">Todo período</option><option value="month">Este mês</option><option value="week">Últimos 7 dias</option></select></div><div class="row be-pagination"><button id="histprev">Anterior</button><span id="histpage"></span><button id="histnext">Próxima</button><button id="histprint">Imprimir / PDF</button></div><div class="row my"><select id="historyformat"><option value="xlsx">Excel (.xlsx)</option><option value="csv">CSV</option><option value="txt">TXT</option><option value="md">Markdown</option><option value="json">JSON</option><option value="html">HTML</option></select><button id="historyexport">Exportar histórico</button></div><div class="hint" id="historycount"></div><div class="hint" id="storageinfo" role="status"></div><div class="items" id="historyitems"></div><button id="historyclear" class="danger">Limpar histórico local</button></div></div>
  
<div id="dashboard" role="tabpanel" aria-labelledby="tabdashboard" hidden>
<div class="section"><h3>Visão geral · histórico deste navegador</h3><select id="dashperiod"><option value="month">Este mês</option><option value="week">Últimos 7 dias</option><option value="all">Todo o histórico</option></select><div class="stats" id="dashstats"></div>
<div id="dashchart"></div>
<div id="dashrank"></div>
<div id="dashteachers"></div>
<div id="dashreasons"></div><div class="hint">Indicadores baseados apenas nas operações locais confirmadas.</div></div></div>
  
<div id="settings" role="tabpanel" aria-labelledby="tabsettings" hidden>
<details class="section" id="setdaily" open><summary>Uso diário</summary><label class="choice"><input type="checkbox" id="autoload"> Carregar ao abrir o painel</label><label class="choice"><input type="checkbox" id="skipconfirmation"> Ignorar confirmação de reabertura (modo direto)</label><div class="hint">Ao ativar, clicar em Reabrir ou Testar 1 inicia uma operação real sem o popup do lote. Desativado por padrão. A revisão de uma fila anterior continua obrigatória.</div><label class="choice"><input type="checkbox" id="autoinclude"> Incluir no lote as novas solicitações que aparecerem durante a reabertura</label><div class="hint">Elas entram no fim da fila se passarem pelos filtros do lote. Não vale para Testar 1. Um diário já reaberto no mesmo lote não entra de novo.</div><label class="choice"><input type="checkbox" id="blankreason"> Interromper antes de salvar se o motivo estiver vazio</label><label class="choice"><input type="checkbox" id="recurrence"> Avisar sobre reaberturas anteriores</label><label>Tempo manual estimado por diário (segundos)<input id="seconds" type="number" min="1" max="600"></label></details>
<details class="section" id="setdeadline" open><summary>Prazo padrão</summary><label>Dias corridos a partir de hoje<input id="defaultdays" type="number" min="0" max="30"></label><label class="choice"><input type="checkbox" id="weekend"> Sugerir próximo dia útil quando o prazo cair no fim de semana</label></details>
<details class="section" id="setalerts"><summary>Monitoramento e avisos</summary><label class="choice"><input type="checkbox" id="monitor"> Monitorar lista já aberta (sem abrir formulários)</label><label>Intervalo do monitoramento (minutos)<input id="monitorinterval" type="number" min="1" max="60"></label><label class="choice"><input type="checkbox" id="sound"> Aviso sonoro (quando permitido)</label><label class="choice"><input type="checkbox" id="notify"> Notificar quando a automação contínua parar ou reabrir diários</label><div class="hint" id="notifyhint">Usa as notificações do navegador; a permissão é pedida ao ativar a automação. O título da aba também pisca quando a automação para.</div></details>
<details class="section" id="setlook"><summary>Aparência e posição</summary><label>Tema<select id="themechoice"><option value="auto">Sistema</option><option value="light">Claro</option><option value="dark">Escuro</option></select></label><label class="choice"><input type="checkbox" id="compact"> Modo compacto</label><label for="panelwidth">Largura do painel <output id="panelwidthvalue" for="panelwidth"></output></label><input id="panelwidth" type="range" min="400" max="850" step="10"><label>Posição<select id="dock"><option value="auto">Automático (celular: inferior esquerdo; computador: superior direito)</option><option value="tr">Canto superior direito</option><option value="tl">Canto superior esquerdo</option><option value="br">Canto inferior direito</option><option value="bl">Canto inferior esquerdo</option></select></label><div class="hint">Também é possível arrastar o painel pelo cabeçalho. Duplo clique no cabeçalho volta ao canto escolhido.</div><button id="dockreset" type="button" class="full">Voltar ao canto escolhido</button></details>
<details class="section" id="autoconfig"><summary>Automação contínua (opcional)</summary><div class="hint">Recarrega a página e reabre todas as solicitações identificadas no ano autorizado, sem popup. Use apenas quando autorizado pela organização. Os filtros manuais não limitam este modo.</div><label for="autoevery">Intervalo entre ciclos</label><div class="row"><input id="autoevery" type="number" min="1" step="1" inputmode="numeric" aria-label="Quantidade do intervalo"><select id="autounit" aria-label="Unidade do intervalo"><option value="seconds">Segundos</option><option value="minutes">Minutos</option><option value="hours">Horas</option></select></div>
<div id="autoconfighint" class="hint">Mínimo de 60 segundos. O prazo e a resposta padrão serão usados. A aba precisa permanecer aberta e autenticada.</div><button id="autostart" type="button" class="primary full">Ativar automação contínua</button></details>
<details class="section"><summary>Modelos de resposta</summary><input id="modelname" placeholder="Nome"><textarea id="modeltext" placeholder="Resposta"></textarea><div class="hint">Variáveis: {data}, {hoje}, {professor}, {escola}, {turma}, {disciplina}, {periodo}, {motivo}, {id}, {ano}, {dias}.</div><button id="modelsav">Salvar modelo</button>
<div id="modelitems"></div></details>
  
<details class="section"><summary>Perfis de filtros</summary><input id="profilename" placeholder="Nome do perfil"><button id="profilesav">Salvar filtros atuais</button>
<div id="profileitems"></div></details>
  
<details class="section"><summary>Regras de sugestão (não salvam automaticamente)</summary><select id="rulefield"><option value="0">Professor</option><option value="1">Escola</option><option value="2">Turma</option><option value="3">Disciplina</option><option value="4">Período</option><option value="5">Motivo lido</option></select><input id="rulevalue" placeholder="Contém…"><input id="ruledays" type="number" min="0" max="30" value="3"><button id="rulesav">Adicionar regra de prazo</button>
<div id="ruleitems"></div><button id="rulesuggest">Consultar sugestões para seleção</button>
<div id="ruleoutput" class="hint"></div></details>
  
<details class="section"><summary>Configurações, diagnóstico e créditos</summary><div class="row"><button id="configexport">Exportar ajustes</button><button id="configimport">Importar ajustes</button></div><input id="configfile" type="file" accept=".json" hidden><div class="row"><button id="diagnose">Verificar página</button><button id="capture">Capturar estrutura (anonimizada)</button></div><div class="hint">A captura baixa um HTML só com a estrutura da página (tags, ids, classes e rótulos de botões). Nomes, turmas, motivos e valores digitados são trocados por caracteres genéricos. Capture com a lista aberta, com um formulário aberto e com o aviso de sucesso. Confira o arquivo antes de enviar.</div><pre id="diagout" class="log"></pre><div class="hint">BobbyEduc Suite 3.9.0 · Autor: Louan Fontenele · Licença de uso própria · Projeto independente.</div></details></div>
  
<div id="processcontrols" hidden><div class="bar" id="progressbar" role="progressbar" aria-label="Progresso do lote" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
<div id="progress"></div></div><div class="row"><button id="pause" hidden disabled>Pausar</button><button id="stop" class="stop" hidden disabled>Parar após a atual</button></div></div>
<div class="logbar"><small id="loglabel">Registro de atividades</small><button id="copylog" type="button">Copiar</button></div><div id="log" class="log" role="status" aria-live="polite" aria-labelledby="loglabel"></div></main>
<dialog class="review" id="review" aria-labelledby="reviewtitle" aria-describedby="reviewsubtitle"><div class="review-head"><div class="review-icon" aria-hidden="true">✓</div><div><h2 id="reviewtitle">Confirmar reabertura</h2><p id="reviewsubtitle"></p></div></div><div class="review-body"><div class="review-stats"><div><small>Diários</small><b id="reviewcount"></b></div><div><small>Data limite</small><b id="reviewdate"></b></div><div><small>Ano letivo</small><b id="reviewyear"></b></div></div><p><strong>Resposta automática</strong></p><div class="review-response" id="reviewresponse"></div><div class="review-summary" id="reviewscope"></div>
<details class="review-details" id="reviewdetails"><summary id="reviewdetailtitle">Conferir solicitações</summary><div class="review-details-content"><input type="search" id="reviewsearch" placeholder="Buscar professor, escola, turma, disciplina…" aria-label="Buscar no lote"><div class="hint" id="reviewmatches"></div><div class="review-list" id="reviewitems"></div></div></details><p class="review-note" id="reviewinclude" hidden></p><p class="review-note">Esta ação altera os diários no BobbyEduc. Confira a lista e a data antes de confirmar.</p></div><div class="review-footer"><button id="reviewcancel" type="button" autofocus>Cancelar</button><button id="reviewconfirm" class="primary" type="button">Confirmar reabertura</button></div></dialog></div>`;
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
// Estado, preferências, ajustes e armazenamento local.
const VERSION = "3.9.0";
const RELEASE_NOTES = ["Correção: no computador, o botão BobbyEduc Suite às vezes ia parar lá embaixo depois de fechar o painel. Um clique com um leve tremor no cabeçalho era tratado como arrastar e a posição era guardada de um jeito que mudava com o tamanho do painel. Agora só conta como arrastar a partir de 5 px, e a posição livre fica fixa, sem pular ao abrir ou fechar.", "Nova posição Automático (padrão): no celular o botão fica no canto inferior esquerdo, longe do menu do sistema; no computador continua no canto superior direito.", "Quem estava com o canto superior direito passa para Automático; outro canto escolhido é mantido. Posições salvas no formato antigo voltam ao canto padrão."];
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
// Histórico local: IndexedDB (sem o limite de ~5 MB do localStorage), com localStorage como alternativa
// quando o IndexedDB não estiver disponível. A lista em memória (history) continua sendo a fonte da aba;
// cada gravação é aguardada antes de qualquer clique em Salvar.
const historyDBName = 'bobbyeduc-suite-history',
  historyDBKey = 'history',
  localQuotaBytes = 5 * 1024 * 1024,
  storageWarnRatio = 0.8;
const historyChannel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('bobbyeduc-history') : null;
const historyStore = {
  backend: 'localStorage',
  db: null,
  usage: null,
  async init() {
    try {
      if (!window.indexedDB) throw Error('IndexedDB indisponível');
      this.db = await new Promise((resolve, reject) => {
        const req = indexedDB.open(historyDBName, 1);
        req.onupgradeneeded = () => req.result.createObjectStore('kv');
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
        req.onblocked = () => reject(Error('Banco do histórico bloqueado por outra aba'));
      });
      this.db.onversionchange = () => this.db.close();
      this.backend = 'indexedDB';
    } catch {
      this.db = null;
      this.backend = 'localStorage';
    }
    return this.load();
  },
  tx(mode, action) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('kv', mode);
      const req = action(tx.objectStore('kv'));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || Error('Gravação do histórico cancelada'));
    });
  },
  // Lê o histórico. Na primeira execução (ou se uma aba com versão antiga gravou no localStorage),
  // mescla os registros legados no IndexedDB e só então libera o localStorage.
  async load() {
    const legacy = readStore(storageKey, null);
    if (this.backend !== 'indexedDB') return Array.isArray(legacy) ? legacy : [];
    let list = await this.tx('readonly', s => s.get(historyDBKey));
    if (!Array.isArray(list)) list = [];
    if (Array.isArray(legacy) && legacy.length) {
      list = mergeHistory(list, legacy).list;
      await this.tx('readwrite', s => s.put(list, historyDBKey));
      const check = await this.tx('readonly', s => s.get(historyDBKey));
      if (Array.isArray(check) && check.length === list.length) {
        try {
          localStorage.removeItem(storageKey);
        } catch {}
      }
    }
    return list;
  },
  async save(list) {
    if (this.backend === 'indexedDB') await this.tx('readwrite', s => s.put(list, historyDBKey));
    else localStorage.setItem(storageKey, JSON.stringify(list));
    historyChannel?.postMessage('changed');
  },
  async measure() {
    if (this.backend === 'indexedDB') {
      const est = await navigator.storage?.estimate?.().catch(() => null);
      this.usage = est?.quota ? { used: est.usage || 0, quota: est.quota } : null;
    } else {
      let used = 0;
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          used += (k.length + (localStorage.getItem(k) || '').length) * 2;
        }
      } catch {
        used = JSON.stringify(history).length * 2;
      }
      this.usage = { used, quota: localQuotaBytes };
    }
    return this.usage;
  },
};
// Incremented on every change, so derived caches (repeat counts) know when to rebuild.
let historyVersion = 0;
async function storeHistory() {
  historyVersion++;
  await historyStore.save(history);
  scheduleBackup();
  renderStorageInfo();
}
async function reloadHistory() {
  const list = await historyStore.load();
  history = Array.isArray(list) ? list : [];
  historyVersion++;
  return history;
}
function formatBytes(n) {
  return n < 1024 * 1024 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1024 / 1024).toFixed(1).replace('.', ',') + ' MB';
}
let storageWarned = false;
async function renderStorageInfo() {
  const el = $('storageinfo');
  if (!el) return;
  const u = await historyStore.measure();
  const where = historyStore.backend === 'indexedDB' ? 'IndexedDB' : 'localStorage (alternativa)';
  const ratio = u ? u.used / u.quota : 0;
  el.textContent =
    `Armazenamento: ${where} · ${plural(history.length, 'registro', 'registros')}` +
    (u ? ` · ${formatBytes(u.used)} usados` + (historyStore.backend === 'localStorage' ? ` de ~${formatBytes(u.quota)}` : '') : '');
  el.className = ratio >= storageWarnRatio ? 'warning' : 'hint';
  if (ratio >= storageWarnRatio) {
    el.textContent += ` · ${Math.round(ratio * 100)}% ocupado: exporte o histórico e limpe registros antigos.`;
    if (!storageWarned) {
      storageWarned = true;
      log(`Atenção: o espaço do histórico está ${Math.round(ratio * 100)}% ocupado. Exporte e limpe registros antigos.`);
    }
  }
}
historyChannel?.addEventListener('message', async () => {
  if (running || exclusive) return;
  try {
    await reloadHistory();
  } catch {
    return;
  }
  renderHistory();
  render();
  if (!$('dashboard').hidden) renderDashboard();
});

// Settles attempts left "pending" by a dropped connection, a reload or a closed tab, using the list just
// loaded: still listed = the save never reached the system (safe to try again); gone from the list =
// the request was answered, the same signal a normal batch uses to confirm.
// Only a list from a newer page load is trusted: in the same page the system does not refresh the table
// without an answer, so a stale row could look "not saved". Recent attempts also wait, so a slow request
// still in flight is not mistaken for a lost one.
const pageSession = crypto.randomUUID?.() || String(Math.random()).slice(2);
const settleAfterMs = 60000;
async function reconcileUncertain() {
  const pend = history.filter(h => h.status === STATUS.pending && (!year || !h.year || h.year === year));
  if (!pend.length) return null;
  const nowMs = Date.now(),
    now = new Date(nowMs).toISOString();
  let retry = 0,
    done = 0,
    samePage = 0,
    recent = 0;
  for (const h of pend) {
    if (h.sessao === pageSession) {
      samePage++;
      continue;
    }
    if (nowMs - Date.parse(h.timestamp) < settleAfterMs * timeScale) {
      recent++;
      continue;
    }
    const listed = snapshot.filter(r => sameDiary(h, r));
    // The same diary may be listed again because a teacher sent a new request. Read the request id of each
    // listed row (open and close its form, nothing is saved) and compare it with the id of the attempt.
    let sameRequest = listed.length > 0 && !h.id;
    if (listed.length && h.id) {
      try {
        for (const r of listed) {
          const f = await openRow(r);
          const id = f.suffix;
          if (!(await closeForm())) throw Error('formulário não fechou');
          if (id === h.id) sameRequest = true;
        }
      } catch {
        await closeForm();
        continue; // could not check now: stays pending, nothing is assumed
      }
    }
    if (sameRequest) {
      h.status = STATUS.notSaved;
      h.verificacao = 'Continuou na lista ao carregar a página de novo: não foi salva e pode ser reaberta.';
      retry++;
    } else if (listed.length) {
      h.status = STATUS.confirmed;
      h.confirmadoEm = now;
      h.verificacao =
        'Confirmada ao carregar a página de novo: o pedido original saiu da lista; o diário tem um novo pedido, que é outra solicitação.';
      done++;
    } else {
      h.status = STATUS.confirmed;
      h.confirmadoEm = now;
      h.verificacao = 'Confirmada ao carregar a página de novo: saiu da lista de pendentes depois da tentativa.';
      done++;
    }
    h.verificadoEm = now;
  }
  if (retry || done) await storeHistory();
  return { retry, done, samePage, recent };
}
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
// Backup em arquivo vinculado, downloads cumulativos e restauração JSON.
// Backup: handle persistido no IndexedDB; relatórios gerados a partir do histórico completo.
const backupKey = 'bobbyeduc.reabertura.v2.backupPrefs';
const backupFormats = { xlsx: 'Excel', csv: 'CSV', txt: 'TXT', md: 'Markdown', json: 'JSON', html: 'HTML' };
let directSupported = typeof window.showDirectoryPicker === 'function';
let backupPrefs = readStore(backupKey, {});
if (!backupPrefs || typeof backupPrefs !== 'object') backupPrefs = {};
$('backupformat').value = Object.hasOwn(backupFormats, backupPrefs.format) ? backupPrefs.format : 'xlsx';
$('backupauto').checked = !!backupPrefs.auto;
let backupHandle = null,
  backupBusy = true,
  backupWriting = false,
  backupDirty = false,
  backupReady = false,
  backupNeedsPermission = false,
  backupPermissionState = 'unknown';
let backupQueue = Promise.resolve();
const backupStatus = m => {
  $('backupstatus').textContent = m;
};
function browserFamily() {
  const ua = navigator.userAgent;
  if (/Waterfox/i.test(ua)) return 'Waterfox';
  if (/Firefox|Gecko\//i.test(ua) && !/Chrome|Chromium|Safari/i.test(ua))
    return 'Firefox / Gecko (pode ser Waterfox)';
  if (navigator.brave) return 'Brave';
  if (/Edg\//.test(ua)) return 'Edge';
  if (/OPR\//.test(ua)) return 'Opera';
  if (/Vivaldi/.test(ua)) return 'Vivaldi';
  if (/Chrome|Chromium/.test(ua)) return 'Chrome / Chromium';
  if (/Safari/.test(ua)) return 'Safari';
  return 'Navegador não identificado';
}
function diagnoseBackup() {
  directSupported = typeof window.showDirectoryPicker === 'function';
  const family = browserFamily();
  $('backupbrowser').textContent =
    family +
    ' · ' +
    (directSupported
      ? 'Seletor detectado; a gravação ainda precisa ser autorizada e testada.'
      : 'Seletor de pasta indisponível.');
  $('backupdiagnostic').textContent =
    'Contexto seguro: ' +
    (window.isSecureContext ? 'sim' : 'não') +
    '\nSeletor de pasta: ' +
    (directSupported ? 'disponível' : 'indisponível') +
    '\nHistórico local: ' +
    plural(history.length, 'registro', 'registros') +
    ' (' +
    historyStore.backend +
    ')\nVínculo: ' +
    (backupHandle ? 'arquivo vinculado' : 'nenhum arquivo vinculado') +
    '\nEste diagnóstico não lê nem escreve arquivos externos.';
  if (/Gecko|Waterfox/.test(family)) $('helpgecko').open = true;
  else if (family === 'Brave') $('helpbrave').open = true;
  else if (/Chrom|Edge|Opera|Vivaldi/.test(family)) $('helpchromium').open = true;
  else $('helpfallback').open = true;
  backupControls();
}
function backupError(prefix, e) {
  const raw = String(e?.message || e || 'Erro desconhecido');
  let hint = 'Confira as permissões ou use o download cumulativo.';
  let help = 'helpfallback';
  if (/no such native application|webext\.fsa\.app|native messaging/i.test(raw)) {
    hint =
      'Instale ou verifique o registro do aplicativo auxiliar da extensão File System Access e reinicie o navegador.';
    help = 'helpgecko';
  } else if (/clone|queryPermission.*not a function|createWritable.*not a function/i.test(raw)) {
    hint =
      'O vínculo pode não ser restaurável neste navegador. Use download cumulativo ou desvincule e escolha uma nova pasta.';
    help = 'helpgecko';
  } else if (/NotAllowedError|SecurityError/.test(e?.name || '')) {
    hint = 'Acesso negado ou bloqueado. Revise a permissão do site, ou use download cumulativo.';
  }
  backupStatus(prefix + ': ' + raw + '. ' + hint + ' Histórico local preservado.');
  $('backuphelp').open = true;
  $(help).open = true;
  diagnoseBackup();
}
$('backupcheck').onclick = diagnoseBackup;

function backupControls() {
  $('backupchoose').disabled = !!backupHandle || !directSupported || running || backupBusy || backupWriting;
  $('backupsync').disabled = !backupHandle || running || backupBusy || backupWriting;
  const needsAuth = backupNeedsPermission || ['prompt', 'denied'].includes(backupPermissionState);
  iconLabel(
    $('backupsync'),
    needsAuth ? 'unlock' : 'refresh',
    needsAuth ? 'Autorizar acesso ao arquivo' : 'Atualizar arquivo',
  );
  $('backupdisconnect').disabled = !backupHandle || running || backupBusy || backupWriting;
  $('backupformat').disabled = !!backupHandle || running || backupBusy;
  $('backupauto').disabled = !!backupHandle || running || backupBusy;
  for (const id of ['backupdownload', 'backupjson', 'backupimport']) $(id).disabled = running || backupBusy;
}
function saveBackupPrefs() {
  try {
    localStorage.setItem(
      backupKey,
      JSON.stringify({ format: $('backupformat').value, auto: $('backupauto').checked }),
    );
  } catch (e) {
    backupStatus('Não foi possível guardar a preferência: ' + e.message);
  }
}
function backupDB() {
  return new Promise((res, rej) => {
    const req = indexedDB.open('bobbyeduc-reabertura-backup', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('settings');
    req.onsuccess = () => res(req.result);
    req.onerror = () => rej(req.error);
    req.onblocked = () => rej(Error('Banco de backup bloqueado'));
  });
}
async function backupDBAction(mode, action) {
  const db = await backupDB();
  try {
    return await new Promise((res, rej) => {
      const tx = db.transaction('settings', mode);
      const req = action(tx.objectStore('settings'));
      tx.oncomplete = () => res(req.result);
      tx.onerror = () => rej(tx.error);
      tx.onabort = () => rej(tx.error || Error('Transação cancelada'));
    });
  } finally {
    db.close();
  }
}
function setHandle(h) {
  return backupDBAction('readwrite', s =>
    h ? s.put({ handle: h, format: $('backupformat').value }, 'file') : s.delete('file'),
  );
}
function getHandle() {
  return backupDBAction('readonly', s => s.get('file'));
}
// Uma única fila de escrita. Se chegar outro registro durante a escrita, regrava com o estado mais recente.
function scheduleBackup() {
  if (!backupReady || !backupHandle) return;
  backupDirty = true;
  if (backupWriting) return;
  backupWriting = true;
  backupControls();
  const target = backupHandle;
  backupQueue = backupQueue
    .then(async () => {
      while (backupDirty && target === backupHandle) {
        backupDirty = false;
        try {
          backupPermissionState = await target.queryPermission({ mode: 'readwrite' });
          if (backupPermissionState !== 'granted') {
            backupNeedsPermission = true;
            backupDirty = true;
            backupStatus(
              'Arquivo ' +
                target.name +
                ' · autorização necessária. Clique em Autorizar acesso ao arquivo. No Chrome/Brave, escolha Permitir em todas as visitas se disponível. Histórico local preservado.',
            );
            break;
          }
          backupNeedsPermission = false;
          const blob = reportBlob(history.slice(), $('backupformat').value, 'historico');
          const count = history.length;
          const w = await target.createWritable();
          try {
            await w.write(blob);
            await w.close();
          } catch (e) {
            try {
              await w.abort();
            } catch {}
            throw e;
          }
          backupStatus(
            `${target.name} · backup automático ativo · ${plural(count, 'registro', 'registros')} · atualizado às ${new Date().toLocaleString('pt-BR')}`,
          );
        } catch (e) {
          backupDirty = true;
          backupNeedsPermission = true;
          backupError('Backup não atualizado', e);
          break;
        }
      }
    })
    .finally(() => {
      backupWriting = false;
      backupControls();
    });
}
// Retry pending local writes on returning to the tab, without requesting permission or showing a prompt.
function recoverBackup() {
  if (
    document.visibilityState === 'visible' &&
    backupReady &&
    backupHandle &&
    backupDirty &&
    !backupBusy &&
    !backupWriting
  )
    scheduleBackup();
}
window.addEventListener('focus', recoverBackup, { passive: true });
document.addEventListener('visibilitychange', recoverBackup);
function finishBackup() {
  if (backupHandle) {
    scheduleBackup();
    return;
  }
  if ($('backupauto').checked && history.length) {
    try {
      download(history, $('backupformat').value, 'backup-completo');
      backupStatus('Download de cópia cumulativa solicitado. Confira a pasta de downloads.');
    } catch (e) {
      backupStatus('Falha no download: ' + e.message);
    }
  }
}
$('backupformat').onchange = saveBackupPrefs;
$('backupauto').onchange = saveBackupPrefs;
$('backupchoose').onclick = async () => {
  if (backupBusy || running || backupWriting) return;
  backupBusy = true;
  backupControls();
  try {
    const folder = await window.showDirectoryPicker({ mode: 'readwrite', id: 'bobbyeduc-backup' });
    const ext = $('backupformat').value;
    const name = `BobbyEduc-historico-${localDate()}-${crypto.randomUUID().slice(0, 12)}.${ext}`;
    const h = await folder.getFileHandle(name, { create: true });
    await setHandle(h);
    backupHandle = h;
    backupNeedsPermission = false;
    $('backupauto').checked = false;
    saveBackupPrefs();
    backupStatus('Arquivo vinculado: ' + h.name);
    scheduleBackup();
  } catch (e) {
    if (e.name !== 'AbortError') backupError('Não foi possível vincular', e);
  } finally {
    backupBusy = false;
    backupControls();
  }
};
$('backupsync').onclick = async () => {
  if (!backupHandle || backupBusy || running || backupWriting) return;
  backupBusy = true;
  backupControls();
  try {
    const target = backupHandle;
    let p = await target.queryPermission({ mode: 'readwrite' });
    if (p !== 'granted') p = await target.requestPermission({ mode: 'readwrite' });
    backupPermissionState = p;
    if (p !== 'granted') {
      backupNeedsPermission = true;
      backupDirty = true;
      backupStatus('Permissão não concedida. Histórico local preservado.');
      return;
    }
    backupNeedsPermission = false;
    scheduleBackup();
  } catch (e) {
    backupError('Não foi possível autorizar', e);
  } finally {
    backupBusy = false;
    backupControls();
  }
};
$('backupdisconnect').onclick = async () => {
  if (!backupHandle || running || backupBusy || backupWriting) return;
  backupBusy = true;
  backupControls();
  try {
    await setHandle(null);
    backupHandle = null;
    backupDirty = false;
    backupNeedsPermission = false;
    backupPermissionState = 'unknown';
    backupStatus('Arquivo desvinculado. A cópia existente não foi apagada.');
  } catch (e) {
    backupStatus('Não foi possível desvincular: ' + e.message);
  } finally {
    backupBusy = false;
    backupControls();
  }
};
$('backupdownload').onclick = () => {
  download(history, $('backupformat').value, 'backup-completo');
};
$('backupjson').onclick = () => download(history, 'json', 'backup-restauravel');
$('backupimport').onclick = () => {
  if (!running && !backupBusy) $('backupfile').click();
};
$('backupfile').onchange = async () => {
  const file = $('backupfile').files[0];
  $('backupfile').value = '';
  if (!file || running || backupBusy) return;
  backupBusy = true;
  backupControls();
  try {
    if (file.size > 25 * 1024 * 1024) throw Error('Arquivo maior que 25 MB.');
    const rows = validateImport(JSON.parse((await file.text()).replace(/^\uFEFF/, '')));
    const merged = mergeHistory(history, rows),
      { added, upgraded } = merged;
    if (
      !confirm(
        `Importar ${plural(added, 'novo registro', 'novos registros')} e atualizar ${plural(upgraded, 'confirmação', 'confirmações')}? Nenhum registro existente será excluído.`,
      )
    )
      return;
    const old = history;
    history = merged.list;
    try {
      await storeHistory();
    } catch (e) {
      history = old;
      throw e;
    }
    renderHistory();
    backupStatus(`Restauração concluída: ${plural(added, 'novo', 'novos')}, ${plural(upgraded, 'atualizado', 'atualizados')}.`);
  } catch (e) {
    backupStatus('Importação não realizada: ' + e.message);
  } finally {
    backupBusy = false;
    backupControls();
  }
};
async function initBackup() {
  try {
    if (directSupported) {
      const saved = await getHandle();
      if (saved?.handle && Object.hasOwn(backupFormats, saved.format)) {
        const restored = saved.handle;
        const parsed =
          typeof restored.createWritable === 'function'
            ? restored
            : typeof window.__FILE_SYSTEM_TOOLS__?.parseHandle === 'function'
              ? await window.__FILE_SYSTEM_TOOLS__.parseHandle(restored)
              : restored;
        if (typeof parsed?.createWritable !== 'function' || typeof parsed?.queryPermission !== 'function')
          throw Error('Vínculo restaurado sem métodos createWritable/queryPermission (clone incompatível)');
        backupHandle = parsed;
        $('backupformat').value = saved.format;
        $('backupauto').checked = false;
        if (!history.length) {
          const oldName = backupHandle.name;
          backupHandle = null;
          await setHandle(null);
          backupStatus(
            'Histórico local vazio. Arquivo anterior preservado: ' +
              oldName +
              '. Restaure um JSON ou vincule nova pasta.',
          );
        } else backupStatus('Arquivo vinculado: ' + backupHandle.name);
      } else backupStatus('Nenhum arquivo vinculado. Escolha uma pasta ou baixe uma cópia.');
    } else
      backupStatus(
        'Este navegador não permite vincular uma pasta. Use cópias automáticas por download ou exportação manual.',
      );
  } catch (e) {
    backupError('Não foi possível recuperar a configuração', e);
  } finally {
    backupBusy = false;
    backupReady = true;
    diagnoseBackup();
    if (backupHandle && history.length) scheduleBackup();
  }
}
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
// Automação contínua com recarga programada.
// Continuous automation: explicit authorization in this tab, shared origin ownership,
// one reload per interval, and a one-time reload ticket consumed under the write lock.
function autoIntervalUI() {
  $('autoevery').min = $('autounit').value === 'seconds' ? '60' : '1';
}
function readAuto() {
  if (!autoToken) return null;
  const a = readStore(autoKey, null);
  return a &&
    a.token === autoToken &&
    ['waiting', 'reload', 'processing'].includes(a.phase) &&
    Number.isSafeInteger(a.interval) &&
    a.interval >= 60000 &&
    Number.isSafeInteger(a.due) &&
    /^\d{4}$/.test(a.year)
    ? a
    : null;
}
function putAuto(a) {
  localStorage.setItem(autoKey, JSON.stringify(a));
}
function autoPolicy() {
  return JSON.stringify([suite.defaultdays, suite.weekend, suite.blankreason, $('response').value]);
}
function storedAutoPolicy() {
  const settings = validSettings(readStore(suiteKey, suite)),
    p = readStore(prefsKey, {});
  return JSON.stringify([
    settings.defaultdays,
    settings.weekend,
    settings.blankreason,
    typeof p?.response === 'string' ? p.response : 'Reaberto até dia {data}.',
  ]);
}
function autoUI() {
  const a = readAuto();
  $('autobar').hidden = !a && !autoMessage;
  $('autostop').hidden = !a;
  const autoStatus = a
    ? a.phase === 'waiting'
      ? 'Ativa · próximo ciclo em ' + durationText(a.due - Date.now()) + ' · ano ' + a.year
      : a.phase === 'reload'
        ? 'Ativa · recarregando a página…'
        : 'Ativa · verificando e processando solicitações…'
    : autoMessage;
  if ($('autostatus').textContent !== autoStatus) $('autostatus').textContent = autoStatus;
  if (a) {
    if (!running) $('launchTitle').textContent = 'BobbyEduc · Automático';
    $('actionhint').textContent = 'Automação contínua ativa. Desative para voltar aos controles manuais.';
    all('button,input,select,textarea', $('work')).forEach(e => (e.disabled = true));
    all('button,input,select,textarea', $('settings')).forEach(e => (e.disabled = true));
    $('historyclear').disabled = true;
  }
  if (!a) $('autostart').disabled = running || exclusive;
}
function stopAuto(message, operatorStop = false) {
  const a = readAuto();
  try {
    if (a) localStorage.removeItem(autoKey);
    sessionStorage.removeItem(autoSessionKey);
  } catch (e) {
    message += ' Não foi possível limpar o armazenamento: ' + e.message;
  }
  autoToken = '';
  reloadBoot = false;
  reloadIssued = false;
  autoMessage = message;
  if (a?.phase === 'processing' && running && operation === 'batch') stopping = true;
  if (a && !operatorStop) notifyUser('Automação do BobbyEduc parou', message, true);
  update();
}
function rememberAutoInterval() {
  const value = Number($('autoevery').value),
    unit = $('autounit').value;
  autoIntervalUI();
  if (!validAutoInterval(value, unit)) {
    $('autoconfighint').textContent = 'Informe um intervalo inteiro equivalente a pelo menos 60 segundos.';
    return false;
  }
  suite.autoevery = value;
  suite.autounit = unit;
  saveSuite();
  $('autoconfighint').textContent =
    'Intervalo salvo: ' + durationText(value * { seconds: 1000, minutes: 60000, hours: 3600000 }[unit]) + '.';
  return true;
}
$('autoevery').onchange = rememberAutoInterval;
$('autounit').onchange = rememberAutoInterval;
$('autostop').onclick = () => stopAuto('Automação desativada pelo operador.', true);
$('autostart').onclick = async () => {
  // Ask for notification permission inside the click (user gesture), before the confirmation dialog.
  if (suite.notify && window.Notification?.permission === 'default') Notification.requestPermission().catch(() => {});
  if (running || exclusive || readAuto() || !rememberAutoInterval()) return;
  if (!navigator.locks?.request) {
    autoMessage =
      'Automação contínua indisponível: o navegador não oferece uma trava segura entre abas. Use o modo manual.';
    update();
    return;
  }
  const interval = suite.autoevery * { seconds: 1000, minutes: 60000, hours: 3600000 }[suite.autounit],
    targetYear = year || String(new Date().getFullYear());
  if (
    !confirm(
      'Ativar automação contínua nesta aba?\nAno: ' +
        targetYear +
        '\nIntervalo: ' +
        durationText(interval) +
        '\nPrazo: hoje + ' +
        plural(suite.defaultdays, 'dia', 'dias') +
        (suite.weekend ? ' (ajuste de fim de semana)' : '') +
        '\nResposta: ' +
        $('response').value +
        '\n\nTODAS as solicitações identificadas neste ano serão reabertas sem popup. Os filtros manuais não se aplicam. Uma automação anterior deste município será substituída. Confirme somente se autorizado.',
    )
  )
    return;
  exclusive = true;
  try {
    await navigator.locks.request('bobbyeduc-reabertura-write', { ifAvailable: true }, async lock => {
      if (!lock) throw Error('Outra aba está processando.');
      if (readStore(jobKey, null)?.remaining?.length)
        throw Error('Existe uma fila anterior. Revise antes de ativar.');
      if (formFields() || successAlert()) throw Error('Feche o formulário ou aviso do sistema.');
      savePrefs();
      saveSuite();
      const policy = autoPolicy();
      if (storedAutoPolicy() !== policy) throw Error('Não foi possível confirmar os ajustes salvos.');
      const token = crypto.randomUUID(),
        due = Date.now() + interval;
      sessionStorage.setItem(autoSessionKey, token);
      autoToken = token;
      try {
        putAuto({ token, interval, due, phase: 'waiting', year: targetYear, policy });
      } catch (e) {
        autoToken = '';
        sessionStorage.removeItem(autoSessionKey);
        throw e;
      }
      autoMessage = '';
      reloadBoot = false;
      reloadIssued = false;
    });
  } catch (e) {
    autoMessage = 'Não foi possível ativar: ' + e.message;
  } finally {
    exclusive = false;
    update();
  }
};
async function autoTick() {
  if (!autoToken) return;
  const a = readAuto();
  if (!a) {
    stopAuto('Automação desativada ou transferida para outra aba.');
    return;
  }
  autoUI();
  if (running || exclusive || backupBusy || backupWriting || $('review').open) return;
  if (reloadIssued) {
    if (Date.now() - a.due > 30000) stopAuto('A página não confirmou o recarregamento. Ative novamente.');
    return;
  }
  if (a.phase === 'waiting' && Date.now() < a.due) return;
  if (a.phase === 'reload' && (!reloadBoot || performance.timeOrigin + 5 < a.due)) {
    if (Date.now() - a.due > 30000)
      stopAuto('O recarregamento esperado não foi identificado. Reative manualmente.');
    return;
  }
  if (!navigator.locks?.request) {
    stopAuto('Trava entre abas indisponível.');
    return;
  }
  exclusive = true;
  try {
    await navigator.locks.request('bobbyeduc-reabertura-write', { ifAvailable: true }, async lock => {
      if (!lock) return;
      const state = readAuto();
      if (!state) return;
      if (state.policy !== autoPolicy() || state.policy !== storedAutoPolicy())
        throw Error('Os ajustes de prazo, motivo ou resposta mudaram. Reative para autorizar.');
      if (readStore(jobKey, null)?.remaining?.length)
        throw Error('Existe uma fila anterior que precisa de revisão.');
      if (formFields() || successAlert()) throw Error('Há um formulário ou aviso aberto. Revise o sistema.');
      if (state.phase === 'processing')
        throw Error('Ciclo anterior interrompido. Confira o histórico antes de reativar.');
      if (state.phase === 'waiting') {
        if (Date.now() < state.due) return;
        // Require a recognizable authenticated page before reloading, not a login/error page.
        const link = unique(
          all('a').filter(e => usable(e) && /^ver solicitacoes(?:\s*\d+)?$/.test(norm(txt(e)))),
          'Ver solicitações',
        );
        if (!link && !listTable()) throw Error('Página de solicitações não identificada.');
        putAuto({ ...state, phase: 'reload', due: Date.now() });
        reloadIssued = true;
        location.reload();
        return;
      }
      if (state.phase !== 'reload' || !reloadBoot || performance.timeOrigin + 5 < state.due) return;
      reloadBoot = false;
      putAuto({ ...state, phase: 'processing' });
      await reloadHistory();
      let processed = 0;
      const link = unique(
        all('a').filter(e => usable(e) && /^ver solicitacoes(?:\s*\d+)?$/.test(norm(txt(e)))),
        'Ver solicitações',
      );
      const zero = link && /^ver solicitacoes\s*0$/.test(norm(txt(link))) && !listTable();
      if (!zero) {
        await $('scan').onclick();
        if (!readAuto()) return;
        if (locked || !loadedOnce) throw Error('Não foi possível carregar a lista com segurança.');
        if (year !== state.year) throw Error('Ano letivo diferente ou não identificado.');
        if (snapshot.length) {
          autoDate = true;
          $('date').min = localDate();
          $('date').value = defaultDate();
          update();
          processed = (await runCore(false, true)) || 0;
          if (!readAuto()) return;
          if (locked || snapshot.length || readStore(jobKey, null)?.remaining?.length)
            throw Error('Lote não concluído. Confira os resultados antes de reativar.');
        }
      }
      if (!readAuto()) return;
      const due = Date.now() + state.interval;
      if (!Number.isSafeInteger(due)) throw Error('Intervalo fora da capacidade numérica do navegador.');
      putAuto({ ...state, phase: 'waiting', due });
      log(
        'Ciclo automático concluído' +
          (processed ? ': ' + plural(processed, 'diário reaberto', 'diários reabertos') : '') +
          '. Próxima verificação em ' +
          durationText(state.interval) +
          '.',
        true,
      );
      if (processed)
        notifyUser('BobbyEduc: ' + plural(processed, 'diário reaberto', 'diários reabertos'), 'Ciclo automático concluído.');
    });
  } catch (e) {
    stopAuto('Automação interrompida: ' + e.message);
  } finally {
    exclusive = false;
    update();
  }
}
window.addEventListener('storage', e => {
  if (e.key === autoKey && autoToken && !readAuto())
    stopAuto('Automação desativada ou transferida para outra aba.');
});
setInterval(autoTick, 1000);

document.addEventListener('keydown', e => {
  if (e.altKey && e.shiftKey && e.code === 'KeyB' && !e.repeat && !$('review').open) {
    e.preventDefault();
    if ($('panel').hidden) $('launcher').click();
    else setExpanded(false);
  }
});
fillSettings();
fitViewport();
// "What's new" after an update (not on a fresh install). Notes come from CHANGELOG.md at build time.
// Up to 3.8 the top-right corner was saved as an explicit choice for everyone; it becomes "Automático"
// (bottom-left on phones). Any other corner the person picked is kept.
const olderThan = (v, ref) => {
  const a = String(v || '0.0.0').split('.').map(Number),
    b = ref.split('.').map(Number);
  for (let i = 0; i < 3; i++) if ((a[i] || 0) !== b[i]) return (a[i] || 0) < b[i];
  return false;
};
if (readStore(suiteKey, null) && olderThan(suite.seenversion, '3.9.0') && suite.dock === 'tr') {
  suite.dock = 'auto';
  saveSuite();
  $('dock').value = 'auto';
  fitViewport();
}
if (!readStore(suiteKey, null) && !readStore(prefsKey, null)) {
  suite.seenversion = VERSION;
  saveSuite();
} else if (suite.seenversion !== VERSION && RELEASE_NOTES.length) {
  $('whatsnewtitle').textContent = 'Novidades da versão ' + VERSION;
  $('whatsnewlist').replaceChildren(...RELEASE_NOTES.map(n => make('li', n)));
  $('whatsnew').hidden = false;
  iconLabel($('whatsnewtitle'), 'sparkle');
}
$('whatsnewok').onclick = () => {
  suite.seenversion = VERSION;
  saveSuite();
  $('whatsnew').hidden = true;
};
log('Pronto. Carregue as solicitações.', true);
$('copylog').onclick = async () => {
  const text = logLines.join('\n');
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Clipboard API blocked (permissions or non-secure context): select the text for Ctrl+C.
    const range = document.createRange();
    range.selectNodeContents($('log'));
    const sel = shadow.getSelection?.() || getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
  iconLabel($('copylog'), 'check', 'Copiado');
  setTimeout(() => iconLabel($('copylog'), 'copy', 'Copiar'), 1500);
};

renderFilters();
render();
renderResume();
// Histórico assíncrono: o backup só inicia depois dele (backupBusy bloqueia lotes até lá).
historyStore
  .init()
  .then(list => {
    history = list;
    historyVersion++;
  })
  .catch(e => log('Não foi possível ler o histórico local: ' + e.message))
  .finally(() => {
    renderHistory();
    render();
    renderStorageInfo();
    initBackup();
  });
if (autoToken && !readAuto()) stopAuto('Automação anterior não está mais ativa.');
})();
