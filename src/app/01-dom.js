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
