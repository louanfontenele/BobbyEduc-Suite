"""Optional management features: entirely synthetic fixtures, no external requests."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
s=(root/'BobbyEduc.user.js').read_text().replace(r"  if (location.pathname.replace(/\/$/, '').toLowerCase() !== '/admin/diarios/solicitacoes') return;",'')
html=(root/'tests/test_flow.py').read_text().split("html='''",1)[1].split("'''",1)[0]
with sync_playwright() as pw:
    b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}),args=['--no-sandbox'])
    p=b.new_page();p.set_default_timeout(6000);p.set_content(html)
    p.evaluate("""Object.defineProperty(window,'localStorage',{value:{data:{},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=v},removeItem(k){delete this.data[k]}}});Object.defineProperty(navigator,'locks',{value:{request:async(name,opts,fn)=>fn({name})}});window.showDirectoryPicker=undefined;""")
    p.on('dialog',lambda d:d.accept())
    p.add_script_tag(content=s);l=lambda x:p.locator('#be-lote-host').locator(x)
    l('#launcher').click();p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#chosen').textContent==='2'")
    l('#tabsettings').click();l('#settings summary').get_by_text('Modelos de resposta',exact=True).click();l('#modelname').fill('Personalizada');l('#modeltext').fill('Olá {professor}; reaberto até {data}. Motivo: {motivo}');l('#modelsav').click();l('#modelitems').get_by_text('Usar',exact=True).click();assert 'Ana' in l('#responsepreview').inner_text()
    l('#tabsettings').click();l('#settings summary').get_by_text('Regras de sugestão (não salvam automaticamente)',exact=True).click();l('#rulefield').select_option('1');l('#rulevalue').fill('Escola X');l('#ruledays').fill('3');l('#rulesav').click();l('#rulesuggest').click();assert 'Ana' in l('#ruleoutput').inner_text() and 'Bruno' not in l('#ruleoutput').inner_text()
    l('#tabwork').click();l('#test').click();l('#reviewconfirm').click();p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#chosen').textContent==='1'");assert 'Ana' in p.evaluate('saved[0][2]') and 'Pendências' in p.evaluate('saved[0][2]')
    l('#tabdashboard').click();assert 'Confirmadas' in l('#dashstats').inner_text();assert 'Escola X' in l('#dashrank').inner_text()
    l('#tabhistory').click();l('#histstatus').select_option('Resultado pendente de confirmação');assert '0 de 1' in l('#historycount').inner_text();l('#histstatus').select_option('Reabertura confirmada');assert '1 de 1' in l('#historycount').inner_text()
    l('#tabsettings').click();assert not l('#skipconfirmation').is_checked()
    l('#skipconfirmation').check();assert l('#skipconfirmation').is_checked();assert p.evaluate("JSON.parse(localStorage.getItem('bobbyeduc.reabertura.v3.settings')).skipconfirmation")
    l('#tabwork').click();assert 'Modo direto ativo' in l('#actionhint').inner_text();l('#start').click();p.wait_for_function('saved.length===2');assert not l('#review').evaluate('(e)=>e.open');p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#processcontrols').hidden")
    l('#tabsettings').click();l('#skipconfirmation').uncheck();assert not p.evaluate("JSON.parse(localStorage.getItem('bobbyeduc.reabertura.v3.settings')).skipconfirmation")
    print('PASS templates, suggestions, personalized save, dashboard, history filters and direct mode')
    b.close()
