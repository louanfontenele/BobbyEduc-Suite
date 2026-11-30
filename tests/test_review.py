"""Fixes from the chaos run and code review (synthetic pages only).

- a system error alert after Save is recognized at once: nothing saved, form closed, row free to retry
- an alert that was already open before Save is not taken as the answer
- repeated requests of the same diary are blocked individually, the rest of the list still works
- a pending attempt from the same page is not settled from the stale table (asks for F5)
- XLSX export opens in openpyxl with every column, header and autofilter
"""
from pathlib import Path
import base64, io, json, os, sys
from playwright.sync_api import sync_playwright
import openpyxl
sys.path.insert(0, str(Path(__file__).resolve().parent))
from chaos_sim import page_html

root = Path(__file__).resolve().parents[1]
script = (root/'BobbyEduc.user.js').read_text()
HTML = page_html(base64.b64encode(script.encode()).decode())
URL = 'https://fixture.bobbyeduc.com.br/Admin/Diarios/Solicitacoes'
SH = "document.querySelector('#be-lote-host').shadowRoot"
IDB = """(async()=>await new Promise((res,rej)=>{const q=indexedDB.open('bobbyeduc-suite-history',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>{const g=q.result.transaction('kv').objectStore('kv').get('history');g.onsuccess=()=>{res(g.result||[]);q.result.close()};g.onerror=()=>rej(g.error)};q.onerror=()=>rej(q.error)}))()"""

def rows(*cells):
    return [{'id': 100 + i, 'cells': list(c), 'status': 'pending'} for i, c in enumerate(cells)]

def page(b, sim_rows, cfg=None, scale=0.2, arrivals=None):
    cfg = {'seed': 1, 'lost': 0, 'silent': 0, 'error': 0, 'slow': 0, 'slowMs': 0, 'alertMaxMs': 0, 'fadeMs': 0, 'render': 'rerender', **(cfg or {})}
    sim = {'rows': sim_rows, 'saves': [], 'n': 0, 'cfg': cfg, 'arrivals': arrivals or []}
    ctx = b.new_context(viewport={'width': 1366, 'height': 900}, accept_downloads=True)
    ctx.add_init_script(f"window.__beTimeScale={scale};if(!sessionStorage.getItem('sim'))sessionStorage.setItem('sim',{json.dumps(json.dumps(sim))});")
    ctx.route(URL, lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
    p = ctx.new_page(); p.set_default_timeout(15000); p.on('dialog', lambda d: d.accept())
    p.goto(URL)
    return ctx, p

def l(p, x): return p.locator('#be-lote-host').locator(x)
def log(p): return p.evaluate(f"{SH}.querySelector('#log').textContent")
def sim(p): return p.evaluate("JSON.parse(sessionStorage.getItem('sim'))")
def wait_log(p, text, timeout=30000): p.wait_for_function(f"{SH}.querySelector('#log').textContent.includes({json.dumps(text)})", timeout=timeout)
def loaded(p, n): p.wait_for_function(f"{SH}?.querySelector('#chosen').textContent==='{n}'")

with sync_playwright() as pw:
    b = pw.chromium.launch(**({'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}), args=['--no-sandbox'])
    A = ('Ana', 'Escola X', 'A', 'Mat', '1'); B = ('Bruno', 'Escola Y', 'B', 'Port', '2'); C = ('Carla', 'Escola X', 'C', 'Hist', '3')

    # 1. System error after Save: recognized at once, nothing saved, form and alert closed, retry works.
    ctx, p = page(b, rows(A, B), {'error': 1.0})
    l(p, '#launcher').click(); loaded(p, '2'); l(p, '#start').click(); l(p, '#reviewconfirm').click()
    wait_log(p, 'O sistema respondeu ao salvar', 8000)
    assert 'Erro ao processar a solicitação' in log(p)
    assert sim(p)['saves'] == [] and p.evaluate("document.querySelector('#form').style.display") == 'none'
    assert p.evaluate("document.querySelector('#swal').style.display") == 'none'
    h = p.evaluate(IDB); assert [x['status'] for x in h] == ['Não salva (continuou na lista)'] and 'Erro ao processar' in h[0]['verificacao'], h
    p.evaluate("const s=JSON.parse(sessionStorage.getItem('sim'));s.cfg.error=0;sessionStorage.setItem('sim',JSON.stringify(s))")
    l(p, '#scan').click(); loaded(p, '2'); l(p, '#start').click(); l(p, '#reviewconfirm').click()
    wait_log(p, '2 de 2 confirmados')
    assert sorted(s['id'] for s in sim(p)['saves']) == [100, 101]
    ctx.close()

    # 2. An unrelated alert already open before Save is not taken as the answer.
    ctx, p = page(b, rows(A))
    l(p, '#launcher').click(); loaded(p, '1')
    p.evaluate("document.body.insertAdjacentHTML('beforeend','<div class=\"swal2-popup\" id=\"other\"><h2>Aviso geral do sistema</h2><button class=\"swal2-confirm\">OK</button></div>')")
    l(p, '#start').click(); l(p, '#reviewconfirm').click()
    wait_log(p, '1 de 1 confirmados')
    assert [s['id'] for s in sim(p)['saves']] == [100]
    ctx.close()

    # 3. Repeated request of the same diary: blocked and marked, the others are reopened; next load frees it.
    ctx, p = page(b, rows(A, B, A))
    l(p, '#launcher').click(); loaded(p, '2')
    assert '3 solicitações carregadas, 2 selecionadas' in log(p) and 'pedido repetido' in log(p)
    l(p, '#listdetails > summary').click(); p.wait_for_function(f"{SH}.querySelectorAll('#items label.item').length===3")
    assert l(p, '#items label.item-blocked input').is_disabled()
    l(p, '#all').click(); loaded(p, '2')  # "Marcar filtradas" never selects the blocked one
    l(p, '#start').click(); l(p, '#reviewconfirm').click(); wait_log(p, '2 de 2 confirmados')
    assert sorted(s['id'] for s in sim(p)['saves']) == [100, 101]
    l(p, '#scan').click(); loaded(p, '1'); assert 'pedido repetido' not in log(p)
    l(p, '#start').click(); l(p, '#reviewconfirm').click(); wait_log(p, '1 de 1 confirmados')
    assert sorted(s['id'] for s in sim(p)['saves']) == [100, 101, 102]
    ctx.close()

    # 4. Lost Save, then Carregar in the same page: the stale table is not trusted (asks for F5, saves once).
    ctx, p = page(b, rows(A, B), {'lost': 1.0}, scale=0.1)
    l(p, '#launcher').click(); loaded(p, '2'); l(p, '#start').click(); l(p, '#reviewconfirm').click()
    wait_log(p, 'INTERROMPIDO')
    p.evaluate("const s=JSON.parse(sessionStorage.getItem('sim'));s.cfg.lost=0;sessionStorage.setItem('sim',JSON.stringify(s))")
    p.evaluate("document.querySelector('#fclose')?.click()")
    l(p, '#scan').click(); loaded(p, '2')
    assert 'nesta página: recarregue a página (F5)' in log(p), log(p)
    assert [x['status'] for x in p.evaluate(IDB)] == ['Resultado pendente de confirmação']
    p.reload(); l(p, '#launcher').click(); loaded(p, '2')
    assert 'aguarde 1 minuto' in log(p), log(p)  # too recent: a slow request could still be in flight
    p.wait_for_timeout(6500); p.reload(); l(p, '#launcher').click(); loaded(p, '2')
    assert 'não foi salva' in log(p), log(p)
    l(p, '#resumebtn').click(); loaded(p, '2'); l(p, '#start').click(); l(p, '#reviewconfirm').click(); wait_log(p, '2 de 2 confirmados')
    assert sorted(s['id'] for s in sim(p)['saves']) == [100, 101]
    ctx.close()

    # 5. XLSX export is a valid workbook with every column and the autofilter over all of them.
    ctx, p = page(b, rows(A, B, C))
    l(p, '#launcher').click(); loaded(p, '3')
    l(p, '#work details.section > summary').click(); l(p, '#format').select_option('xlsx')
    with p.expect_download() as dl: l(p, '#export').click()
    import tempfile
    xp = Path(tempfile.mkdtemp()) / 'export.xlsx'; dl.value.save_as(xp)
    wb = openpyxl.load_workbook(xp); ws = wb.active
    header = [c.value for c in ws[1]]
    assert header[-1] == 'Verificação automática' and len(header) == 16, header
    assert ws.auto_filter.ref == 'A1:P4', ws.auto_filter.ref
    assert ws['D2'].value in ('Ana', 'Bruno', 'Carla') and ws.column_dimensions['P'].width
    ctx.close()

    # 6. Slow answer after the timeout, then a NEW request for the same diary: after F5 the original attempt is
    #    confirmed (its request id left the list) and the new request is a separate one.
    ctx, p = page(b, rows(A), {'slow': 1.0, 'slowMs': 3500}, scale=0.1,
                  arrivals=[{'after': 1, 'row': {'id': 300, 'cells': list(A), 'status': 'pending'}}])
    l(p, '#launcher').click(); loaded(p, '1'); l(p, '#start').click(); l(p, '#reviewconfirm').click()
    wait_log(p, 'INTERROMPIDO', 20000)
    p.wait_for_function("JSON.parse(sessionStorage.getItem('sim')).saves.length===1", timeout=10000)
    p.wait_for_timeout(6500); p.reload(); l(p, '#launcher').click(); loaded(p, '1')
    h = p.evaluate(IDB)
    assert [x['status'] for x in h] == ['Reabertura confirmada'] and 'novo pedido' in h[0]['verificacao'], h
    assert p.evaluate("document.querySelector('#form').style.display") == 'none'
    p.evaluate("const s=JSON.parse(sessionStorage.getItem('sim'));s.cfg.slow=0;sessionStorage.setItem('sim',JSON.stringify(s))")
    l(p, '#start').click(); l(p, '#reviewconfirm').click(); wait_log(p, '1 de 1 confirmados')
    assert [s['id'] for s in sim(p)['saves']] == [100, 300]
    ctx.close()
    b.close()
print('PASS re-request after slow save, system error alert, pre-existing alert, repeated request blocked, stale table not trusted, xlsx columns')
