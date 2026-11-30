"""New requests that appear during a batch join the queue (synthetic page, fake storage, no real requests)."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
script = (root/'BobbyEduc.user.js').read_text().replace(r"  if (location.pathname.replace(/\/$/, '').toLowerCase() !== '/admin/diarios/solicitacoes') return;", '')
# window.arrivals = {savedId: [[newId, prof, escola, turma, disc, per], ...]}: rows the "system" adds after a save.
html = '''<a href="#" onclick="document.querySelector('#list').style.display='block'">Ver solicitações</a>
<div id="list" class="modal" style="display:none"><input value="2026"><table><tbody id="tb"><tr><th>Professor</th><th>Escola</th><th>Turma</th><th>Disciplina</th><th>Período</th><th></th></tr></tbody></table></div>
<div id="forms"></div><div class="sweet-alert" style="display:none"><h2>Solicitação atendida com sucesso</h2><button onclick="this.parentNode.style.display='none'">OK</button></div>
<script>
window.saved=[];window.arrivals={};
function addRow(id,...c){const tr=document.createElement('tr');tr.id='r'+id;tr.innerHTML=c.map(v=>'<td>'+v+'</td>').join('')+'<td><button onclick="openRow('+id+')">Solicitação</button></td>';tb.append(tr)}
function openRow(id){forms.innerHTML=`<div class="modal"><textarea id="text_solicitacao${id}" disabled>motivo ${id}</textarea><textarea id="text_resposta${id}"></textarea><select id="select_situacao${id}"><option>Selecione</option><option value="1">Reabrir diário</option></select><input id="data_limite${id}" type="date"><button onclick="document.getElementById('forms').innerHTML=''">Fechar</button><button onclick="save(${id})">Salvar</button></div>`}
function save(id){saved.push(id);document.querySelector('#r'+id).remove();forms.innerHTML='';for(const row of (arrivals[id]||[]))addRow(...row);document.querySelector('.sweet-alert').style.display='block'}
</script>'''
STUBS = """Object.defineProperty(window,'localStorage',{value:{data:{},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=v},removeItem(k){delete this.data[k]}}});Object.defineProperty(navigator,'locks',{value:{request:async(name,opts,fn)=>fn({name})}});window.showDirectoryPicker=undefined;"""
BASE = [[1, 'Ana', 'Escola X', 'A', 'Mat', '1'], [2, 'Bruno', 'Escola Y', 'B', 'Port', '1'], [3, 'Carla', 'Escola X', 'C', 'Hist', '2']]

def run(b, arrivals, setup=None, action='start', direct=False, autoinclude=True, rows=BASE):
    p = b.new_page(viewport={'width': 1280, 'height': 900}); p.set_default_timeout(10000); p.set_content(html); p.evaluate(STUBS)
    p.on('dialog', lambda d: d.accept())
    for r in rows: p.evaluate('r=>addRow(...r)', r)
    p.evaluate('a=>{window.arrivals=a}', {str(k): v for k, v in arrivals.items()})
    p.add_script_tag(content=script); l = lambda x: p.locator('#be-lote-host').locator(x)
    l('#launcher').click()
    p.wait_for_function(f"document.querySelector('#be-lote-host').shadowRoot.querySelector('#chosen').textContent==='{len(rows)}'")
    if not autoinclude or direct:
        l('#tabsettings').click()
        if not autoinclude: l('#autoinclude').uncheck()
        if direct: l('#skipconfirmation').check()
        l('#tabwork').click()
    if setup: setup(p, l)
    l('#' + action).click()
    note = None
    if not direct:
        note = l('#reviewinclude').is_visible()
        l('#reviewconfirm').click()
    p.wait_for_function("/(Concluído|Interrompido)\\.|INTERROMPIDO/.test(document.querySelector('#be-lote-host').shadowRoot.querySelector('#log').textContent)", timeout=60000)
    out = {'saved': p.evaluate('saved'), 'log': l('#log').inner_text(), 'note': note, 'chosen': l('#chosen').inner_text(),
           'total': l('#total').inner_text(), 'job': p.evaluate("localStorage.getItem('bobbyeduc.reabertura.v3.job')"),
           'hist': p.evaluate("JSON.parse(localStorage.getItem('bobbyeduc.reabertura.v2.history')||'[]').map(h=>[h.professor,h.status])")}
    p.close()
    return out

with sync_playwright() as pw:
    b = pw.chromium.launch(**({'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}), args=['--no-sandbox'])

    # 1. No filters: new teacher mid-batch and one arriving during the last diary are included;
    #    a new request for a diary already reopened in this batch is not.
    r = run(b, {1: [[4, 'Davi Novo', 'Escola Z', 'D', 'Geo', '1'], [6, 'Ana', 'Escola X', 'A', 'Mat', '1']], 4: [[5, 'Eva Nova', 'Escola X', 'E', 'Art', '3']]})
    assert r['saved'] == [1, 2, 3, 4, 5], r
    assert r['note'] is True
    assert 'Nova solicitação incluída no lote: Davi Novo' in r['log'] and 'Eva Nova' in r['log']
    assert '5 de 5 confirmados (2 novas incluídas durante o lote). Concluído.' in r['log'], r['log']
    assert r['job'] is None, r
    assert 'Ana | Mat tem um novo pedido na lista; ele fica para o próximo lote' in r['log'], r['log']  # re-request: not included, not a failure
    assert len(r['hist']) == 5 and all(s == 'Reabertura confirmada' for _, s in r['hist']), r['hist']

    # 2. School filter active (only Escola X): new rows of other schools are ignored, new teachers of X are included.
    def only_x(p, l):
        l('#advanced > summary').click()
        esc = l('#filters details').nth(1); esc.locator('summary').click(); esc.get_by_text('Escola Y', exact=True).click()
        p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#chosen').textContent==='2'")
    r = run(b, {1: [[4, 'Davi Novo', 'Escola X', 'D', 'Geo', '1'], [5, 'Eva Nova', 'Escola Y', 'E', 'Art', '1'], [6, 'Fabio', 'Escola Z', 'F', 'Bio', '1']]}, setup=only_x)
    assert r['saved'] == [1, 3, 4], r

    # 3. A row deselected at the start is never pulled back in, but a truly new one is.
    def deselect_bruno(p, l):
        l('#listdetails > summary').click()
        p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelectorAll('#items .item').length===3")
        l('#items .item').nth(1).locator('input').uncheck()
        p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#chosen').textContent==='2'")
    r = run(b, {1: [[4, 'Davi Novo', 'Escola Z', 'D', 'Geo', '1']]}, setup=deselect_bruno)
    assert r['saved'] == [1, 3, 4], r

    # 4. Testar 1 never includes anything.
    r = run(b, {1: [[4, 'Davi Novo', 'Escola Z', 'D', 'Geo', '1']]}, action='test')
    assert r['saved'] == [1] and r['note'] is False and 'incluída' not in r['log'], r

    # 5. Option turned off: the batch processes only what was confirmed; no popup note.
    r = run(b, {1: [[4, 'Davi Novo', 'Escola Z', 'D', 'Geo', '1']]}, autoinclude=False)
    assert r['saved'] == [1, 2, 3] and r['note'] is False, r

    # 6. Direct mode (no popup) also includes; a search term limits what may join.
    def search_ana(p, l):
        l('#search').fill('escola x')
        p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#chosen').textContent==='2'")
    r = run(b, {1: [[4, 'Davi Novo', 'Escola X', 'D', 'Geo', '1'], [5, 'Eva Nova', 'Escola Z', 'E', 'Art', '1']]}, setup=search_ana, direct=True)
    assert r['saved'] == [1, 3, 4], r

    # 7. Stop after the current diary: nothing is added after the stop request.
    p = b.new_page(viewport={'width': 1280, 'height': 900}); p.set_default_timeout(10000); p.set_content(html); p.evaluate(STUBS); p.on('dialog', lambda d: d.accept())
    for row in BASE: p.evaluate('r=>addRow(...r)', row)
    p.evaluate("window.arrivals={1:[[4,'Davi Novo','Escola Z','D','Geo','1']]};const s=window.save;window.save=function(id){s(id);if(id===1)window.stopNow=true};0")
    p.add_script_tag(content=script); l = lambda x: p.locator('#be-lote-host').locator(x)
    l('#launcher').click(); p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#chosen').textContent==='3'")
    l('#start').click(); l('#reviewconfirm').click()
    p.wait_for_function('window.stopNow===true'); l('#stop').click()
    p.wait_for_function("/Interrompido\\./.test(document.querySelector('#be-lote-host').shadowRoot.querySelector('#log').textContent)", timeout=30000)
    assert 4 not in p.evaluate('saved') and len(p.evaluate('saved')) <= 2, p.evaluate('saved')
    job = p.evaluate("JSON.parse(localStorage.getItem('bobbyeduc.reabertura.v3.job'))")
    assert any('davi novo' in k for k in job['remaining']), job  # kept in the queue for "Conferir restantes"
    assert not l('#resumearea').is_hidden()

    # 8. Continuous automation (real reload on an HTTPS fixture): a request arriving mid-cycle is reopened too.
    import base64
    auto_html = """<a href="#" onclick="document.querySelector('#list').style.display='block'">Ver solicitações</a>
<div id="list" class="modal" style="display:none"><input value="2026"><table><tbody id="tb"><tr><th>Professor</th><th>Escola</th><th>Turma</th><th>Disciplina</th><th>Período</th><th></th></tr></tbody></table></div>
<div id="forms"></div><div class="sweet-alert" style="display:none"><h2>Solicitação atendida com sucesso</h2><button onclick="this.parentNode.style.display='none'">OK</button></div>
<script>
const base=[[1,'Ana','Escola X','A','Mat','1'],[2,'Bruno','Escola Y','B','Port','1']];
window.saved=JSON.parse(sessionStorage.getItem('saved')||'[]');const extra=JSON.parse(sessionStorage.getItem('extra')||'[]');
function addRow(id,...c){const tr=document.createElement('tr');tr.id='r'+id;tr.innerHTML=c.map(v=>'<td>'+v+'</td>').join('')+'<td><button onclick="openRow('+id+')">Solicitação</button></td>';tb.append(tr)}
for(const r of [...base,...extra])if(!saved.includes(r[0]))addRow(...r);
function openRow(id){forms.innerHTML=`<div class="modal"><textarea id="text_solicitacao${id}" disabled>motivo</textarea><textarea id="text_resposta${id}"></textarea><select id="select_situacao${id}"><option>Selecione</option><option value="1">Reabrir diário</option></select><input id="data_limite${id}" type="date"><button onclick="document.getElementById('forms').innerHTML=''">Fechar</button><button onclick="save(${id})">Salvar</button></div>`}
function save(id){saved.push(id);sessionStorage.setItem('saved',JSON.stringify(saved));document.querySelector('#r'+id).remove();forms.innerHTML='';
 if(id===1){const n=[3,'Caio Novo','Escola Z','C','Geo','2'];extra.push(n);sessionStorage.setItem('extra',JSON.stringify(extra));addRow(...n)}
 document.querySelector('.sweet-alert').style.display='block'}
</script>"""
    auto_html += '<script>eval(new TextDecoder().decode(Uint8Array.from(atob("' + base64.b64encode((root/'BobbyEduc.user.js').read_text().encode()).decode() + '"),c=>c.charCodeAt(0))))</script>'
    url = 'https://fixture.bobbyeduc.com.br/Admin/Diarios/Solicitacoes'
    ctx = b.new_context(); ctx.route(url, lambda rq: rq.fulfill(status=200, content_type='text/html; charset=utf-8', body=auto_html))
    p = ctx.new_page(); p.set_default_timeout(15000); p.on('dialog', lambda d: d.accept()); l = lambda x: p.locator('#be-lote-host').locator(x)
    p.goto(url); l('#launcher').click(); p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#chosen').textContent==='2'")
    l('#tabsettings').click(); l('#autoconfig > summary').click(); l('#autounit').select_option('seconds'); l('#autoevery').fill('60'); l('#autostart').click()
    p.wait_for_function("JSON.parse(localStorage.getItem('bobbyeduc.reabertura.v3.auto')||'{}').phase==='waiting'")
    with p.expect_event('load', timeout=20000):
        p.evaluate("const k='bobbyeduc.reabertura.v3.auto',a=JSON.parse(localStorage.getItem(k));a.due=Date.now()-1;localStorage.setItem(k,JSON.stringify(a))")
    p.wait_for_function("JSON.parse(sessionStorage.getItem('saved')||'[]').length===3", timeout=40000)
    p.wait_for_function("JSON.parse(localStorage.getItem('bobbyeduc.reabertura.v3.auto')||'{}').phase==='waiting'", timeout=20000)
    assert sorted(p.evaluate("JSON.parse(sessionStorage.getItem('saved'))")) == [1, 2, 3]
    assert '3 diários reabertos' in l('#log').evaluate('e=>e.textContent'), l('#log').evaluate('e=>e.textContent')
    ctx.close()
    b.close()
print('PASS automation cycle, includes new requests (no filters, last-diary arrival), respects filters, search, deselected rows, re-requests, Testar 1, option off, direct mode, stop')
