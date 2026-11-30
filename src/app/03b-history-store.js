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
