"""Responsive regression: synthetic page, no authenticated requests or real saves."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
script = (root/'BobbyEduc.user.js').read_text().replace(r"  if (location.pathname.replace(/\/$/, '').toLowerCase() !== '/admin/diarios/solicitacoes') return;", '')
html = '<meta name="viewport" content="width=device-width, initial-scale=1">' + (root/'tests/test_flow.py').read_text().split("html='''",1)[1].split("'''",1)[0]
# CSS viewport sizes, not physical-device certification.
cases = [(280,653,True),(320,568,True),(360,640,True),(390,844,True),(412,915,True),(568,320,True),(844,390,True),(768,1024,True),(1024,768,True),(820,1180,True),(800,800,False),(1280,720,False),(1366,768,False),(1920,1080,False),(2560,1080,False),(1280,400,False),(320,240,True),(480,480,False),(640,480,False),(720,1280,True),(900,1600,False),(3440,1440,False)]

def bounded(page, ident):
    info = page.evaluate('''id=>{const e=document.querySelector('#be-lote-host').shadowRoot.getElementById(id),r=e.getBoundingClientRect(),v=visualViewport;return {x:r.x,y:r.y,w:r.width,h:r.height,l:v.offsetLeft,t:v.offsetTop,vw:v.width,vh:v.height,scroll:e.scrollWidth,client:e.clientWidth}}''', ident)
    assert info['w']>0 and info['h']>0, (ident,info)
    assert info['x']>=info['l']-2 and info['y']>=info['t']-2 and info['x']+info['w']<=info['l']+info['vw']+2 and info['y']+info['h']<=info['t']+info['vh']+2, (ident,info)
    assert info['scroll']<=info['client']+2, (ident,info)

with sync_playwright() as pw:
    b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}),args=['--no-sandbox'])
    for i,(w,h,touch) in enumerate(cases):
        p=b.new_page(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch,color_scheme='dark' if i%2==0 else 'light');p.set_default_timeout(6000);p.set_content(html)
        p.evaluate("""Object.defineProperty(window,'localStorage',{value:{data:{},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=v},removeItem(k){delete this.data[k]}}});Object.defineProperty(navigator,'locks',{value:{request:async(name,opts,fn)=>fn({name})}});window.showDirectoryPicker=undefined;""")
        # Simulate a host table wider than the screen without modifying the page's viewport meta.
        p.evaluate("document.querySelector('table').style.minWidth='480px';document.querySelector('#r1 td:nth-child(2)').textContent='Escola '+ 'MuitoLonga'.repeat(12)")
        p.add_script_tag(content=script);l=lambda x:p.locator('#be-lote-host').locator(x)
        bounded(p,'launcher');l('#launcher').click();p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#chosen').textContent==='2'")
        bounded(p,'panel');bounded(p,'main');assert l('#start').is_enabled()
        for ident in ('tabwork','tabhistory','tabdashboard','tabsettings','scan','start','theme','toggle'):
            assert l('#'+ident+' svg.be-icon').count()==1 and l('#'+ident+' svg.be-icon').get_attribute('aria-hidden')=='true'
        assert l('#search').get_attribute('aria-label') and l('#progressbar').get_attribute('role')=='progressbar'
        if touch: assert l('#start').bounding_box()['height']>=44 and l('#search').evaluate('(e)=>parseFloat(getComputedStyle(e).fontSize)')>=16
        for tab in ('tabhistory','tabdashboard','tabsettings','tabwork'):
            l('#'+tab).click();bounded(p,'main');assert l('#'+tab).get_attribute('aria-selected')=='true'
        if h>=240:
            l('#tabhistory').click();l('#backupsection > summary').click();bounded(p,'main');assert l('#backupsync svg.be-icon').count()==1
            l('#tabsettings').click();l('#autoconfig > summary').click();bounded(p,'main');assert l('#autoevery').is_visible()
            l('#autoconfig > summary').click();l('#settings summary').get_by_text('Modelos de resposta',exact=True).click();bounded(p,'main');assert l('#modelname').is_visible();l('#tabwork').click()
        l('#advanced > summary').click();l('#filters details').first.locator('summary').click();bounded(p,'main');l('#advanced > summary').click()
        l('#start').click();bounded(p,'review');
        if h<260: l('#reviewconfirm').scroll_into_view_if_needed()
        bounded(p,'reviewconfirm');l('#reviewdetails > summary').click();bounded(p,'review');
        if h<260: l('#reviewconfirm').scroll_into_view_if_needed()
        bounded(p,'reviewconfirm');l('#reviewsearch').fill('Ana');assert l('#reviewmatches').inner_text().startswith('1 de 2')
        if (w,h)==(390,844):
            p.set_viewport_size({'width':844,'height':390});p.wait_for_timeout(150);bounded(p,'review');bounded(p,'reviewconfirm')
            p.set_viewport_size({'width':390,'height':300});p.wait_for_timeout(150);bounded(p,'review');bounded(p,'reviewconfirm')
            p.set_viewport_size({'width':390,'height':844});p.wait_for_timeout(150)
        l('#reviewcancel').click();assert p.evaluate('saved.length')==0;l('#toggle').click();bounded(p,'launcher');p.close()
        print(f'PASS {w}x{h} ({"touch" if touch else "desktop"})')
    b.close()
