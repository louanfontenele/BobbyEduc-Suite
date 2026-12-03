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
