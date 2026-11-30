"""Regressions fixed in 3.5.0: synthetic page, no real requests or saves."""
from pathlib import Path
import os, json
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
script = (root/'BobbyEduc.user.js').read_text().replace(r"  if (location.pathname.replace(/\/$/, '').toLowerCase() !== '/admin/diarios/solicitacoes') return;", '')
html = '<meta name="viewport" content="width=device-width, initial-scale=1">' + (root/'tests/test_flow.py').read_text().split("html='''",1)[1].split("'''",1)[0]
stubs = """Object.defineProperty(window,'localStorage',{value:{data:{},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=v},removeItem(k){delete this.data[k]}}});Object.defineProperty(navigator,'locks',{value:{request:async(name,opts,fn)=>fn({name})}});window.showDirectoryPicker=undefined;"""
hist = [
    {'timestamp':'2026-11-20T12:00:00.000Z','year':'2026','id':'10','professor':'Ana','escola':'Escola X','turma':'A','disciplina':'Mat','periodo':'1','motivo':'Notas','categoria':'Notas','resposta':'r','dataLimite':'2026-11-22','status':'Reabertura confirmada'},
    {'timestamp':'2026-11-21T12:00:00.000Z','year':'2026','id':'11','professor':'Ana','escola':'Escola Y','turma':'B','disciplina':'Port','periodo':'2','motivo':'Faltas','categoria':'Frequência','resposta':'r','dataLimite':'2026-11-23','status':'Reabertura confirmada'},
]

def open_page(b, **kw):
    p = b.new_page(**kw); p.set_default_timeout(6000); p.set_content(html); p.evaluate(stubs)
    return p

with sync_playwright() as pw:
    b = pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}), args=['--no-sandbox'])

    # 1. Very short viewport: Confirm must be visible without scrolling the dialog (footer pinned).
    for size in ({'width':600,'height':200},{'width':844,'height':240}):
        p = open_page(b, viewport=size)
        p.add_script_tag(content=script); l = lambda x: p.locator('#be-lote-host').locator(x)
        l('#launcher').click(); p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#chosen').textContent==='2'")
        l('#start').click(); l('#reviewdetails > summary').click(); p.wait_for_timeout(100)
        box = p.evaluate("""()=>{const s=document.querySelector('#be-lote-host').shadowRoot,r=s.getElementById('reviewconfirm').getBoundingClientRect(),d=s.getElementById('review').getBoundingClientRect();return {top:r.top,bottom:r.bottom,dtop:d.top,dbottom:d.bottom,vh:visualViewport.height}}""")
        assert box['top'] >= box['dtop'] - 1 and box['bottom'] <= box['dbottom'] + 1 and box['bottom'] <= box['vh'] + 1, box
        l('#reviewcancel').click(); assert p.evaluate('saved.length') == 0; p.close()

    # 1b. Launcher hover keeps its solid color, even with aggressive page CSS on generic divs.
    p = open_page(b, viewport={'width':1280,'height':900})
    p.add_style_tag(content='div:hover{opacity:.2!important;background:red!important;filter:blur(2px)!important}button:hover{background:transparent!important}')
    p.add_script_tag(content=script); l = lambda x: p.locator('#be-lote-host').locator(x)
    l('#launcher').hover(); p.wait_for_timeout(300)
    assert l('#launcher').evaluate('e=>getComputedStyle(e).backgroundColor') == 'rgb(44, 61, 111)', l('#launcher').evaluate('e=>getComputedStyle(e).backgroundColor')
    st = p.evaluate("(()=>{const c=getComputedStyle(document.querySelector('#be-lote-host'));return [c.opacity,c.filter,c.backgroundColor]})()")
    assert st == ['1', 'none', 'rgba(0, 0, 0, 0)'], st
    p.close()

    # 2. Active tab keeps the accent color while hovered; no inline handlers in the markup.
    p = open_page(b, viewport={'width':1280,'height':900})
    p.add_script_tag(content=script); l = lambda x: p.locator('#be-lote-host').locator(x)
    l('#launcher').click(); p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#chosen').textContent==='2'")
    l('#tabwork').hover(); p.wait_for_timeout(250)
    bg = l('#tabwork').evaluate('e=>getComputedStyle(e).backgroundColor'); assert bg == 'rgb(79, 70, 229)' or bg == 'rgb(81, 84, 214)', bg
    assert p.evaluate("document.querySelector('#be-lote-host').shadowRoot.querySelectorAll('[onclick]').length") == 0

    # 3. {dias} never renders NaN when the date is cleared.
    l('#responsedetails > summary').click(); l('#response').fill('Prazo {dias} dias'); l('#date').fill('')
    assert 'NaN' not in l('#responsepreview').inner_text(), l('#responsepreview').inner_text()

    # 4. Pending export: unread reasons are categorized as "Não lido", not "Não informado".
    l('#date').fill('2030-01-01'); l('#tabwork').click()
    shadow_export = l('#export')
    l('#work details.section > summary').click(); l('#format').select_option('json')
    with p.expect_download() as dl: shadow_export.click()
    data = json.loads(Path(dl.value.path()).read_text())
    assert data and all(r['categoria'] == 'Não lido' and r['motivo'] is None for r in data), data
    with p.expect_download() as dl: l('#format').select_option('csv'); shadow_export.click()
    assert 'Não informado' not in Path(dl.value.path()).read_text(encoding='utf-8-sig')
    p.close()

    # 5. History search matches every term, in any order.
    p = open_page(b, viewport={'width':1280,'height':900})
    p.evaluate("h=>localStorage.setItem('bobbyeduc.reabertura.v2.history',JSON.stringify(h))", hist)
    p.add_script_tag(content=script); l = lambda x: p.locator('#be-lote-host').locator(x)
    l('#launcher').click(); l('#tabhistory').click()
    l('#historysearch').fill('escola y ana'); assert l('#historycount').inner_text().startswith('1 de 2'), l('#historycount').inner_text()
    l('#historysearch').fill('ana'); assert l('#historycount').inner_text().startswith('2 de 2')
    l('#historysearch').fill('ana frequencia'); assert l('#historycount').inner_text().startswith('1 de 2')
    p.close(); b.close()
print('PASS pinned confirm on short screens, active tab hover, no inline handlers, {dias}, unread category, multi-term history search')
