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
