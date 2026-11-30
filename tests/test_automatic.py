"""Continuous automation, actual reloads on an intercepted synthetic HTTPS page."""
from pathlib import Path
import base64, os, re
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
script=(root/'BobbyEduc.user.js').read_text()
html=(root/'tests/test_flow.py').read_text().split("html='''",1)[1].split("'''",1)[0]
html=html.replace('window.saved=[];',"""window.saved=JSON.parse(sessionStorage.getItem('fixture.saved')||'[]');for(const row of saved)document.querySelector('#r'+row[0])?.remove();""").replace("document.querySelector('#r'+id).remove();","sessionStorage.setItem('fixture.saved',JSON.stringify(saved));document.querySelector('#r'+id).remove();")
encoded=base64.b64encode(script.encode()).decode()
html+=' <script>eval(new TextDecoder().decode(Uint8Array.from(atob("'+encoded+'"),c=>c.charCodeAt(0))))</script>'
url='https://fixture.bobbyeduc.com.br/Admin/Diarios/Solicitacoes'
key='bobbyeduc.reabertura.v3.auto'
with sync_playwright() as pw:
    b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}),args=['--no-sandbox'])
    p=b.new_page(timezone_id='America/Fortaleza');p.set_default_timeout(12000)
    loads=[];dialogs=[]
    def route(req):
        loads.append(req.request.url)
        req.fulfill(status=200,content_type='text/html; charset=utf-8',body=html)
    p.route(url,route)
    p.on('dialog',lambda d:(dialogs.append(d.message),d.accept()))
    p.goto(url)
    l=lambda x:p.locator('#be-lote-host').locator(x)
    l('#launcher').click();p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#chosen').textContent==='2'")
    l('#tabsettings').click();l('#autoconfig > summary').click()
    l('#autounit').select_option('seconds');l('#autoevery').fill('59');l('#autostart').click()
    assert p.evaluate("(k)=>localStorage.getItem(k)",key) is None
    l('#autoevery').fill('60');l('#autostart').click()
    p.wait_for_function("(k)=>JSON.parse(localStorage.getItem(k)||'{}').phase==='waiting'",arg=key)
    state=p.evaluate("(k)=>JSON.parse(localStorage.getItem(k))",key)
    assert state['interval']==60000 and state['year']=='2026'
    assert p.evaluate("(k)=>JSON.parse(localStorage.getItem(k)).due-Date.now()",key)>55000
    assert len(loads)==1 and len(dialogs)==1
    # Advance the persisted due time only in this fixture; production uses real time.
    def due():
        p.evaluate("(k)=>{const a=JSON.parse(localStorage.getItem(k));a.due=Date.now()-1;localStorage.setItem(k,JSON.stringify(a))}",key)
    due()
    p.wait_for_function("JSON.parse(sessionStorage.getItem('fixture.saved')||'[]').length===2",timeout=20000)
    p.wait_for_function("(k)=>JSON.parse(localStorage.getItem(k)||'{}').phase==='waiting'",arg=key,timeout=20000)
    assert len(loads)==2 and len(dialogs)==1
    # History lives in IndexedDB on a real origin; localStorage no longer holds it.
    idb=p.evaluate("""()=>new Promise((res,rej)=>{const q=indexedDB.open('bobbyeduc-suite-history',1);q.onsuccess=()=>{const g=q.result.transaction('kv').objectStore('kv').get('history');g.onsuccess=()=>{res(g.result);q.result.close()};g.onerror=()=>rej(g.error)};q.onerror=()=>rej(q.error)})""")
    assert len(idb)==2 and all(x['status']=='Reabertura confirmada' for x in idb), idb
    assert p.evaluate("localStorage.getItem('bobbyeduc.reabertura.v2.history')") is None
    assert not l('#review').evaluate('(e)=>e.open')
    with p.expect_event('load',timeout=20000):
        due()
    p.wait_for_function("performance.getEntriesByType('navigation')[0].type==='reload' && document.querySelector('#be-lote-host')?.shadowRoot.querySelector('#log').textContent.includes('Ciclo automático concluído')",timeout=20000)
    assert len(loads)==3 and p.evaluate("JSON.parse(sessionStorage.getItem('fixture.saved')).length")==2
    # An unresolved queue must stop the next automatic cycle before a new reload.
    p.evaluate("localStorage.setItem('bobbyeduc.reabertura.v3.job',JSON.stringify({remaining:['x'],rows:[]}))")
    due()
    p.wait_for_function("(k)=>localStorage.getItem(k)===null",arg=key)
    assert len(loads)==3 and len(dialogs)==1
    l('#launcher').click();assert 'interrompida' in l('#autostatus').inner_text()
    print('PASS interval minimum, authorization, actual reload, automatic saves, empty cycle, no duplicate and queue stop')
    b.close()
