"""Features of 3.6.0 on an intercepted synthetic HTTPS page (real origin: IndexedDB, Web Locks, BroadcastChannel)."""
from pathlib import Path
import base64, json, os, re
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
script = (root/'BobbyEduc.user.js').read_text()
html = (root/'tests/test_flow.py').read_text().split("html='''", 1)[1].split("'''", 1)[0]
html = '<meta name="viewport" content="width=device-width, initial-scale=1"><title>Solicitações</title>' + html
html += ' <script>eval(new TextDecoder().decode(Uint8Array.from(atob("' + base64.b64encode(script.encode()).decode() + '"),c=>c.charCodeAt(0))))</script>'
url = 'https://fixture.bobbyeduc.com.br/Admin/Diarios/Solicitacoes'
HIST = 'bobbyeduc.reabertura.v2.history'
IDB = """()=>new Promise((res,rej)=>{const q=indexedDB.open('bobbyeduc-suite-history',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>{const g=q.result.transaction('kv').objectStore('kv').get('history');g.onsuccess=()=>{res(g.result||null);q.result.close()};g.onerror=()=>rej(g.error)};q.onerror=()=>rej(q.error)})"""
legacy = [
    {'timestamp': '2026-11-20T12:00:00.000Z', 'year': '2026', 'id': '10', 'professor': 'Ana', 'escola': 'Escola X', 'turma': 'A', 'disciplina': 'Mat', 'periodo': '1', 'motivo': 'Notas', 'categoria': 'Notas', 'resposta': 'r', 'dataLimite': '2026-11-22', 'status': 'Reabertura confirmada'},
    {'timestamp': '2026-11-21T12:00:00.000Z', 'year': '2026', 'id': '11', 'professor': 'Caio', 'escola': 'Escola Z', 'turma': 'C', 'disciplina': 'Hist', 'periodo': '2', 'motivo': 'Faltas', 'categoria': 'Frequência', 'resposta': 'r', 'dataLimite': '2026-11-23', 'status': 'Reabertura confirmada'},
]
# Notification stub: records every notification shown by the page.
notify_stub = "window.__notes=[];window.Notification=class{constructor(t,o){window.__notes.push([t,o&&o.body])}};Notification.permission='granted';Notification.requestPermission=async()=>'granted';"

def chosen(p, n):
    p.wait_for_function(f"document.querySelector('#be-lote-host')?.shadowRoot.querySelector('#chosen').textContent==='{n}'")

with sync_playwright() as pw:
    b = pw.chromium.launch(**({'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}), args=['--no-sandbox'])
    ctx = b.new_context(viewport={'width': 1366, 'height': 860}, accept_downloads=True, timezone_id='America/Fortaleza')
    ctx.grant_permissions(['clipboard-read', 'clipboard-write'], origin='https://fixture.bobbyeduc.com.br')
    ctx.add_init_script(notify_stub)
    ctx.route(url, lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=html))
    p = ctx.new_page(); p.set_default_timeout(8000); p.on('dialog', lambda d: d.accept())
    l = lambda x: p.locator('#be-lote-host').locator(x)

    # 1. Legacy localStorage history migrates to IndexedDB and the localStorage copy is released.
    p.goto(url)
    p.evaluate("([k,v])=>localStorage.setItem(k,JSON.stringify(v))", [HIST, legacy])
    p.reload()
    p.wait_for_function(f"(async()=>{{const h=await ({IDB})();return !!h&&h.length===2}})()")
    assert p.evaluate(f"localStorage.getItem('{HIST}')") is None
    l('#launcher').click(); chosen(p, '2')
    l('#tabhistory').click()
    assert l('#historycount').inner_text().startswith('2 de 2'), l('#historycount').inner_text()
    p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#storageinfo').textContent.includes('IndexedDB')")
    assert '2 registros' in l('#storageinfo').inner_text()

    # 2. A second tab sees new records through BroadcastChannel, without reloading.
    q = ctx.new_page(); q.set_default_timeout(8000); q.on('dialog', lambda d: d.accept()); q.goto(url)
    m = lambda x: q.locator('#be-lote-host').locator(x)
    m('#launcher').click(); chosen(q, '2'); m('#tabhistory').click()
    assert m('#historycount').inner_text().startswith('2 de 2')
    l('#tabwork').click(); l('#test').click(); l('#reviewconfirm').click(); chosen(p, '1')
    q.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#historycount').textContent.startsWith('3 de 3')")
    assert len(p.evaluate(f"(async()=>await ({IDB})())()")) == 3
    q.close()

    # 3. Plural texts, neutral hint, lazy list.
    assert l('#start').inner_text().strip() == 'Reabrir 1 diário', l('#start').inner_text()
    assert l('#actionhint').get_attribute('class') == 'hint'
    assert l('#items .item').count() == 0
    l('#listdetails > summary').click(); p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelectorAll('#items .item').length===1"); l('#listdetails > summary').click()

    # 4. Tabs follow the WAI-ARIA pattern: arrows, Home and End.
    l('#tabwork').focus(); p.keyboard.press('ArrowRight')
    assert l('#tabhistory').get_attribute('aria-selected') == 'true' and not l('#history').is_hidden()
    assert l('#tabwork').get_attribute('tabindex') == '-1'
    p.keyboard.press('End'); assert l('#tabsettings').get_attribute('aria-selected') == 'true'
    p.keyboard.press('ArrowRight'); assert l('#tabwork').get_attribute('aria-selected') == 'true'
    assert l('#work').get_attribute('role') == 'tabpanel'

    # 5. Settings are grouped; width shows its value; dock and drag positions.
    l('#tabsettings').click()
    assert l('#setdaily').evaluate('e=>e.open') and not l('#setlook').evaluate('e=>e.open')
    l('#setlook > summary').click(); assert l('#panelwidthvalue').inner_text() == '570 px'
    box = lambda: p.evaluate("()=>{const r=document.querySelector('#be-lote-host').getBoundingClientRect();return {x:r.left,y:r.top,r:r.right,b:r.bottom}}")
    vw, vh = 1366, 860
    d = box(); assert abs(d['r'] - (vw - 16)) <= 2 and abs(d['y'] - 85) <= 2, d
    l('#dock').select_option('bl'); p.wait_for_timeout(150)
    d = box(); assert abs(d['x'] - 16) <= 2 and abs(d['b'] - (vh - 16)) <= 2, d
    l('#dock').select_option('tr'); p.wait_for_timeout(150); d = box()
    hb = l('header').bounding_box()
    p.mouse.move(hb['x'] + 60, hb['y'] + 20); p.mouse.down(); p.mouse.move(hb['x'] - 400, hb['y'] + 120, steps=6); p.mouse.up()
    moved = box(); assert moved['x'] < d['x'] - 300, (moved, d)
    saved = p.evaluate("JSON.parse(localStorage.getItem('bobbyeduc.reabertura.v3.settings')).drag")
    assert saved and saved['side'] in ('l', 'r') and saved['dx'] >= 0 and saved['dy'] >= 0, saved
    p.set_viewport_size({'width': 1280, 'height': 800}); p.wait_for_timeout(200)
    d2 = box(); assert d2['x'] >= 14 and d2['r'] <= 1280 - 14 and d2['b'] <= 800 - 14, d2
    l('header strong').dblclick(); p.wait_for_timeout(150)
    assert p.evaluate("JSON.parse(localStorage.getItem('bobbyeduc.reabertura.v3.settings')).drag") is None
    d3 = box(); assert abs(d3['r'] - (1280 - 16)) <= 2, d3
    p.set_viewport_size({'width': vw, 'height': vh})

    # 6. Timestamped log, capped at 200 lines, copy button.
    assert re.match(r'^\[\d\d:\d\d:\d\d\] ', l('#log').inner_text()), l('#log').inner_text()
    l('#settings summary').get_by_text('Configurações, diagnóstico e créditos', exact=True).click()
    for _ in range(3): l('#diagnose').click()
    l('#copylog').click(); p.wait_for_timeout(100)
    assert p.evaluate('navigator.clipboard.readText()') == l('#log').evaluate('e=>e.textContent')

    # 7. Anonymized structure capture: labels kept, personal data replaced, our panel removed.
    with p.expect_download() as dl: l('#capture').click()
    cap = Path(dl.value.path()).read_text(encoding='utf-8'); open('/tmp/cap.html','w').write(cap)
    assert '<th>Professor</th>' in cap and '>Solicitação</button>' in cap and 'be-lote-host' not in cap
    assert 'Bruno' not in cap and 'Escola Y' not in cap and '<td>Xxxxx</td>' in cap
    assert '<script' not in cap and 'data-be-hidden="1"' in cap
    assert 'onclick="openRow(2)"' in cap

    # 8. Continuous automation stop raises a notification (queue that needs review stops the cycle).
    l('#autoconfig > summary').click(); l('#autounit').select_option('seconds'); l('#autoevery').fill('60'); l('#autostart').click()
    p.wait_for_function("JSON.parse(localStorage.getItem('bobbyeduc.reabertura.v3.auto')||'{}').phase==='waiting'")
    p.evaluate("localStorage.setItem('bobbyeduc.reabertura.v3.job',JSON.stringify({remaining:['x'],rows:[]}));const k='bobbyeduc.reabertura.v3.auto',a=JSON.parse(localStorage.getItem(k));a.due=Date.now()-1;localStorage.setItem(k,JSON.stringify(a))")
    p.wait_for_function("window.__notes.length>0")
    notes = p.evaluate('window.__notes'); assert 'parou' in notes[0][0] and 'fila anterior' in notes[0][1], notes
    p.evaluate("localStorage.removeItem('bobbyeduc.reabertura.v3.job')")
    p.close()

    # 9. "What's new" appears once after an update, not on a fresh install.
    p = ctx.new_page(); p.set_default_timeout(8000); p.goto(url); l = lambda x: p.locator('#be-lote-host').locator(x)
    version = re.search(r'^// @version\s+(\S+)', script, re.M)[1]
    p.evaluate("v=>{const k='bobbyeduc.reabertura.v3.settings',s=JSON.parse(localStorage.getItem(k)||'{}');s.seenversion='3.4.0';localStorage.setItem(k,JSON.stringify(s))}", version)
    p.reload(); l('#launcher').click()
    assert l('#whatsnew').is_visible() and version in l('#whatsnewtitle').inner_text() and l('#whatsnewlist li').count() > 0
    l('#whatsnewok').click(); assert l('#whatsnew').is_hidden()
    assert p.evaluate("JSON.parse(localStorage.getItem('bobbyeduc.reabertura.v3.settings')).seenversion") == version
    p.reload(); l('#launcher').click(); assert l('#whatsnew').is_hidden()
    fresh = b.new_context(); fresh.route(url, lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=html))
    f = fresh.new_page(); f.goto(url); f.locator('#be-lote-host').locator('#launcher').click()
    assert f.locator('#be-lote-host').locator('#whatsnew').is_hidden()
    fresh.close(); b.close()
print('PASS IndexedDB migration, cross-tab sync, plurals, lazy list, ARIA tabs, settings groups, dock/drag, log, capture, stop notification, what is new')
