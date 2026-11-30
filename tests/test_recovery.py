"""Interrupted batch (connection dropped during Save), page reload and resume. Synthetic HTTPS page only."""
from pathlib import Path
import base64, os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
script = (root/'BobbyEduc.user.js').read_text()
# Rows persist across reloads in sessionStorage. window.mode controls the next Save:
#   'lost'   = request never reaches the system (no alert, row stays)
#   'silent' = system saves it but the answer is lost (no alert, row disappears after reload)
html = '''<a href="#" onclick="document.querySelector('#list').style.display='block'">Ver solicitações</a>
<div id="list" class="modal" style="display:none"><input value="2026"><table><tbody id="tb"><tr><th>Professor</th><th>Escola</th><th>Turma</th><th>Disciplina</th><th>Período</th><th></th></tr></tbody></table></div>
<div id="forms"></div><div class="sweet-alert" style="display:none"><h2>Solicitação atendida com sucesso</h2><button onclick="this.parentNode.style.display='none'">OK</button></div>
<script>
const all=[[1,'JOELIA SOBRINHO SILVA','PRE ANJO','CRECHE A','Corpo','2'],[2,'ILZENIR LOPES','PRE ANJO','CRECHE B','Escuta','1'],[3,'MARIA SANTOS','PRE ANJO','INF I','Traços','1']];
window.done=JSON.parse(sessionStorage.getItem('done')||'[]');window.saves=JSON.parse(sessionStorage.getItem('saves')||'[]');window.mode=sessionStorage.getItem('mode')||'ok';
for(const [id,...c] of all){if(done.includes(id))continue;const tr=document.createElement('tr');tr.id='r'+id;tr.innerHTML=c.map(v=>'<td>'+v+'</td>').join('')+'<td><button onclick="openRow('+id+')">Solicitação</button></td>';tb.append(tr)}
function openRow(id){forms.innerHTML=`<div class="modal"><textarea id="text_solicitacao${id}" disabled>motivo ${id}</textarea><textarea id="text_resposta${id}"></textarea><select id="select_situacao${id}"><option>Selecione</option><option value="1">Reabrir diário</option></select><input id="data_limite${id}" type="date"><button onclick="document.getElementById('forms').innerHTML=''">Fechar</button><button onclick="save(${id})">Salvar</button></div>`}
function save(id){
  if(mode==='lost'){mode='ok';sessionStorage.setItem('mode','ok');return}
  saves.push(id);sessionStorage.setItem('saves',JSON.stringify(saves));done.push(id);sessionStorage.setItem('done',JSON.stringify(done));
  if(mode==='silent'){mode='ok';sessionStorage.setItem('mode','ok');return}
  document.querySelector('#r'+id).remove();forms.innerHTML='';document.querySelector('.sweet-alert').style.display='block'}
</script>'''
html += '<script>eval(new TextDecoder().decode(Uint8Array.from(atob("' + base64.b64encode(script.encode()).decode() + '"),c=>c.charCodeAt(0))))</script>'
url = 'https://fixture.bobbyeduc.com.br/Admin/Diarios/Solicitacoes'
IDB = """(async()=>await new Promise((res,rej)=>{const q=indexedDB.open('bobbyeduc-suite-history',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>{const g=q.result.transaction('kv').objectStore('kv').get('history');g.onsuccess=()=>{res(g.result||[]);q.result.close()};g.onerror=()=>rej(g.error)};q.onerror=()=>rej(q.error)}))()"""

def text(p, ident):
    return p.locator('#be-lote-host').locator('#' + ident).inner_text()

def chosen(p, n):
    p.wait_for_function(f"document.querySelector('#be-lote-host')?.shadowRoot.querySelector('#chosen').textContent==='{n}'", timeout=15000)

def interrupted_batch(p, mode):
    """Batch of 3 in direct mode; the first Save is hit by the given failure. Returns after the interruption."""
    l = lambda x: p.locator('#be-lote-host').locator(x)
    p.goto(url); p.evaluate(f"sessionStorage.setItem('mode','{mode}')"); p.reload()
    l('#launcher').click(); chosen(p, '3')
    l('#tabsettings').click(); l('#skipconfirmation').check(); l('#tabwork').click()
    l('#start').click()
    p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#log').textContent.includes('INTERROMPIDO')", timeout=40000)
    assert 'Salvar clicado sem confirmação' in text(p, 'log'), text(p, 'log')
    assert 'Se a internet caiu' in text(p, 'log')
    pend = [h for h in p.evaluate(IDB) if h['status'] == 'Resultado pendente de confirmação']
    assert len(pend) == 1 and pend[0]['professor'] == 'JOELIA SOBRINHO SILVA', pend

with sync_playwright() as pw:
    b = pw.chromium.launch(**({'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}), args=['--no-sandbox'])

    # A. The save never reached the system: after reload, Carregar frees JOELIA and the whole batch completes.
    ctx = b.new_context(); ctx.add_init_script('window.__beTimeScale=0.2'); ctx.route(url, lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=html))
    p = ctx.new_page(); p.set_default_timeout(10000); p.on('dialog', lambda d: d.accept()); l = lambda x: p.locator('#be-lote-host').locator(x)
    interrupted_batch(p, 'lost')
    assert p.evaluate('saves') == []
    p.reload(); l('#launcher').click(); chosen(p, '3')
    assert 'aguarde 1 minuto' in text(p, 'log'), text(p, 'log')  # a recent attempt could still be in flight
    p.wait_for_timeout(12500); p.reload(); l('#launcher').click(); chosen(p, '3')
    assert 'não foi salva' in text(p, 'log') and 'liberada' in text(p, 'log'), text(p, 'log')
    hist = p.evaluate(IDB)
    assert [h['status'] for h in hist] == ['Não salva (continuou na lista)'] and 'Continuou na lista' in hist[0]['verificacao'], hist
    assert not l('#resumearea').is_hidden()
    l('#resumebtn').click(); chosen(p, '3')
    l('#start').click()  # previous queue requires the review popup even in direct mode
    l('#reviewconfirm').click()
    p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#log').textContent.includes('3 de 3 confirmados')", timeout=30000)
    assert sorted(p.evaluate('saves')) == [1, 2, 3]
    p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#resumearea').hidden")
    assert p.evaluate("localStorage.getItem('bobbyeduc.reabertura.v3.job')") is None
    ctx.close()

    # B. The system saved it but the answer was lost: after reload JOELIA is gone and is recorded as confirmed.
    ctx = b.new_context(); ctx.add_init_script('window.__beTimeScale=0.2'); ctx.route(url, lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=html))
    p = ctx.new_page(); p.set_default_timeout(10000); p.on('dialog', lambda d: d.accept()); l = lambda x: p.locator('#be-lote-host').locator(x)
    interrupted_batch(p, 'silent')
    p.wait_for_timeout(12500); p.reload(); l('#launcher').click(); chosen(p, '2')
    assert 'já tinha sido salva' in text(p, 'log'), text(p, 'log')
    hist = p.evaluate(IDB)
    assert len(hist) == 1 and hist[0]['status'] == 'Reabertura confirmada' and hist[0]['confirmadoEm'], hist
    l('#resumebtn').click(); chosen(p, '2'); l('#start').click(); l('#reviewconfirm').click()
    p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#log').textContent.includes('2 de 2 confirmados')", timeout=30000)
    assert sorted(p.evaluate('saves')) == [1, 2, 3]  # JOELIA saved exactly once
    ctx.close()

    # C. A system form left open (untouched) no longer makes Carregar return 0; a filled form is never closed.
    ctx = b.new_context(); ctx.add_init_script('window.__beTimeScale=0.2'); ctx.route(url, lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=html))
    p = ctx.new_page(); p.set_default_timeout(10000); p.on('dialog', lambda d: d.accept()); l = lambda x: p.locator('#be-lote-host').locator(x)
    p.goto(url); p.click('text=Ver solicitações'); p.evaluate('openRow(2)')
    l('#launcher').click(); chosen(p, '3')
    assert p.evaluate("document.querySelector('#forms').innerHTML") == ''
    p.evaluate("openRow(2);document.querySelector('#text_resposta2').value='digitando'")
    l('#scan').click()
    p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#log').textContent.includes('dados preenchidos')")
    assert p.evaluate("document.querySelector('#text_resposta2').value") == 'digitando'

    # D. Stop before Save closes the form by itself (nothing saved, list usable again).
    p.evaluate("document.querySelector('#forms').innerHTML=''"); l('#scan').click(); chosen(p, '3')
    l('#tabsettings').click(); l('#skipconfirmation').check(); l('#tabwork').click()
    p.context.set_offline(True)
    l('#start').click()
    p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#log').textContent.includes('aguardando a conexão')", timeout=10000)
    p.context.set_offline(False)
    p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#log').textContent.includes('3 de 3 confirmados')", timeout=30000)
    ctx.close(); b.close()
print('PASS lost save freed after reload, silent save confirmed once, leftover form closed only when untouched, waits for connection')
