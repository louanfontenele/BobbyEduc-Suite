"""Chaos scenarios: random faults on a simulated BobbyEduc, then the operator's recovery, then invariants.

Usage: python tests/test_chaos.py [first_seed] [count]      (defaults: 1 40; CHAOS_VERBOSE=1 prints each step)
Every scenario is reproducible from its seed. Synthetic page and data only; nothing reaches a real system.

Invariants checked after every scenario:
  I1 no request is answered twice, and Save is never clicked twice on the same form
  I2 rows the operator excluded are never saved
  I3 every save has situation "Reabrir diário", the expected date and the expected response
  I4 after recovery, every non-excluded request is answered (liveness), unless the list itself is unsafe
  I5 the local history has no unresolved attempt; every confirmed entry matches a real save and vice versa
  I6 no system form or dialog is left open and the panel is not stuck running
"""
from pathlib import Path
import base64, json, os, random, sys, time, traceback
from playwright.sync_api import sync_playwright
sys.path.insert(0, str(Path(__file__).resolve().parent))
from chaos_sim import page_html

root = Path(__file__).resolve().parents[1]
script = (root/'BobbyEduc.user.js').read_text()
HTML = page_html(base64.b64encode(script.encode()).decode())
URL = 'https://fixture.bobbyeduc.com.br/Admin/Diarios/Solicitacoes'
TIME_SCALE = 0.1
VERBOSE = os.environ.get('CHAOS_VERBOSE') == '1'
IDB = """(async()=>await new Promise((res,rej)=>{const q=indexedDB.open('bobbyeduc-suite-history',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>{const g=q.result.transaction('kv').objectStore('kv').get('history');g.onsuccess=()=>{res(g.result||[]);q.result.close()};g.onerror=()=>rej(g.error)};q.onerror=()=>rej(q.error)}))()"""
SH = "document.querySelector('#be-lote-host')?.shadowRoot"
TEACHERS = ['Ana Souza', 'Bruno Lima', 'Carla Dias', 'Davi Rocha', 'Eva Melo', 'Fabio Reis', 'Gil Prado']
SCHOOLS = ['PRE - ESCOLA ANJO DA GUARDA', 'UI São José', 'Escola Municipal Centro']
DISCS = ['Corpo, Gestos E Movimentos', 'Escuta, Fala, Pensamento E Imaginacao', 'O Eu, O Outro E O Nós', 'Matemática', 'Língua Portuguesa']
TURMAS = ['CRECHE A MAT', 'CRECHE A VESP', 'Infantil I Mat A', '5º Ano B']

def scenario(seed):
    R = random.Random(seed)
    keys, rows = set(), []
    def new_cells():
        while True:
            c = [R.choice(TEACHERS), R.choice(SCHOOLS), R.choice(TURMAS), R.choice(DISCS), str(R.randint(1, 4))]
            if tuple(c) not in keys:
                keys.add(tuple(c)); return c
    for i in range(R.randint(1, 9)):
        rows.append({'id': 100 + i, 'cells': new_cells(), 'status': 'pending', 'reason': R.choice(['', 'Notas do 2º período', 'faltas', 'pendências'])})
    duplicate = R.random() < 0.08 and len(rows) >= 2
    if duplicate:
        rows.append({'id': 199, 'cells': list(rows[0]['cells']), 'status': 'pending'})
    arrivals, nid = [], 200
    for _ in range(R.choice([0, 0, 1, 2, 3])):
        repeat = R.random() < 0.3 and rows
        cells = list(R.choice(rows)['cells']) if repeat else new_cells()
        arrivals.append({'after': R.randint(1, max(1, len(rows))), 'row': {'id': nid, 'cells': cells, 'status': 'pending'}}); nid += 1
    excluded = [r['id'] for r in R.sample(rows[:9], k=min(len(rows) - 1, R.choice([0, 0, 0, 1, 2])))] if not duplicate else []
    # Arrivals that repeat an excluded diary would be indistinguishable to the operator; keep them out.
    excl_cells = {tuple(r['cells']) for r in rows if r['id'] in excluded}
    arrivals = [a for a in arrivals if tuple(a['row']['cells']) not in excl_cells]
    cfg = {'seed': seed, 'lost': R.choice([0, 0, 0.1, 0.25]), 'silent': R.choice([0, 0, 0.1, 0.2]), 'error': R.choice([0, 0, 0.1, 0.2]),
           'slow': R.choice([0, 0.2, 0.5]), 'slowMs': R.choice([800, 2500, 7000]), 'alertMaxMs': R.choice([0, 300, 900]),
           'fadeMs': R.choice([0, 150, 400]), 'render': R.choice(['patch', 'rerender'])}
    return {
        'seed': seed, 'rows': rows, 'arrivals': arrivals, 'excluded': excluded, 'duplicate': duplicate, 'cfg': cfg,
        'direct': R.random() < 0.4, 'autoinclude': R.random() < 0.8,
        'intervention': R.choice(['none', 'none', 'none', 'reload', 'stop', 'pause', 'offline']),
        'intervention_at': R.uniform(0.3, 6.0), 'recovery': [R.choice(['reload', 'reload', 'inplace']) for _ in range(8)],
    }

class Run:
    def __init__(self, b, sc):
        self.sc, self.steps = sc, []
        self.ctx = b.new_context(viewport={'width': 1366, 'height': 900}, timezone_id='America/Fortaleza')
        sim = {'rows': sc['rows'], 'saves': [], 'n': 0, 'cfg': sc['cfg'], 'arrivals': sc['arrivals']}
        self.ctx.add_init_script(f"window.__beTimeScale={TIME_SCALE};if(!sessionStorage.getItem('sim'))sessionStorage.setItem('sim',{json.dumps(json.dumps(sim))});")
        self.ctx.route(URL, lambda r: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=HTML))
        self.p = self.ctx.new_page(); self.p.set_default_timeout(20000)
        self.p.on('dialog', lambda d: d.accept())
        self.p.on('pageerror', lambda e: self.steps.append('PAGEERROR ' + str(e)))
    def note(self, s):
        self.steps.append(s)
        if VERBOSE: print('   ', s)
    def l(self, x): return self.p.locator('#be-lote-host').locator(x)
    def js(self, expr, arg=None): return self.p.evaluate(expr, arg) if arg is not None else self.p.evaluate(expr)
    def sim(self): return self.js("JSON.parse(sessionStorage.getItem('sim'))")
    def logtext(self): return self.js(f"{SH}?.querySelector('#log')?.textContent||''")
    def faults(self, factor):
        self.js("f=>{const s=JSON.parse(sessionStorage.getItem('sim'));for(const k of ['lost','silent','error'])s.cfg[k]=s.cfg[k]*f;if(f===0)s.cfg.slow=0;sessionStorage.setItem('sim',JSON.stringify(s))}", factor)
    def open_panel(self):
        if self.l('#launcher').is_visible(): self.l('#launcher').click()
    def wait_idle(self, timeout=90):
        end = time.time() + timeout
        while time.time() < end:
            try:
                st = self.js(f"(()=>{{const s={SH};if(!s)return 'none';const h=s.querySelector('#actionhint').textContent;return /Carregando|Lendo|Processando/.test(h)?'busy':'idle'}})()")
            except Exception:
                st = 'nav'
            if st == 'idle': return True
            time.sleep(0.25)
        return False
    def load_list(self):
        self.open_panel()
        if not self.wait_idle(): raise AssertionError('panel stuck while loading')
        log = self.logtext()
        if 'carregad' not in log and 'Nenhuma solicitação' not in log:
            self.l('#scan').click(); self.wait_idle()
    def user_cleanup(self):
        # What an operator does when the system shows a leftover dialog: OK on the alert, Fechar on the form.
        self.js("(()=>{const s=document.querySelector('#swal');if(s.style.display!=='none')document.querySelector('#okbtn').click();const f=document.querySelector('#fclose');if(f&&document.querySelector('#form').style.display!=='none')f.click()})()")
    def deselect_excluded(self):
        ex = [r['cells'] for r in self.sc['rows'] if r['id'] in self.sc['excluded']]
        if not ex: return
        if not self.l('#listdetails').evaluate('e=>e.open'): self.l('#listdetails > summary').click()
        self.p.wait_for_function(f"{SH}.querySelectorAll('#items label.item').length>0 || {SH}.querySelector('#items').textContent.includes('Nenhuma')")
        self.js(f"""ex=>{{for(const l of {SH}.querySelectorAll('#items label.item')){{const t=l.textContent;if(ex.some(c=>c.every(v=>t.includes(v)))){{const i=l.querySelector('input');if(i.checked)i.click()}}}}}}""", ex)
    def start_batch(self):
        chosen = int(self.l('#chosen').inner_text() or 0)
        if not chosen or self.l('#start').is_disabled(): return False
        self.l('#start').click()
        time.sleep(0.3)
        if self.l('#review').evaluate('e=>e.open'): self.l('#reviewconfirm').click()
        return True
    def wait_batch_end(self, intervene=None):
        t0, done_iv = time.time(), False
        while time.time() - t0 < 150:
            if intervene and not done_iv and time.time() - t0 >= intervene[1]:
                done_iv = True; intervene[0]();
                if intervene[2]: return 'reloaded'
            log = self.logtext()
            if 'Concluído.' in log or 'Interrompido.' in log or 'INTERROMPIDO' in log or 'Execução não iniciada' in log:
                self.wait_idle(); return 'ended'
            time.sleep(0.25)
        raise AssertionError('batch did not finish in 150 s')
    def history(self): return self.js(IDB)

def check(run):
    sc, sim, hist = run.sc, run.sim(), run.history()
    rows = {r['id']: r for r in sim['rows']}
    expected_date = run.js("(()=>{const d=new Date();d.setDate(d.getDate()+2);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})()")
    br = '/'.join(reversed(expected_date.split('-')))
    errs = []
    if sim.get('double'): errs.append(f"I1 request answered twice x{sim['double']}")
    if sim.get('doubleClick'): errs.append(f"I1 Save clicked twice on a busy form x{sim['doubleClick']}")
    saved_ids = [s['id'] for s in sim['saves']]
    if len(saved_ids) != len(set(saved_ids)): errs.append('I1 duplicate save ids ' + str(saved_ids))
    for i in sc['excluded']:
        if rows[i]['status'] != 'pending': errs.append(f'I2 excluded row {i} was saved')
    for s in sim['saves']:
        if s['sit'] != '1' or s['date'] != expected_date or s['resp'] != f'Reaberto até dia {br}.':
            errs.append('I3 wrong values ' + json.dumps(s, ensure_ascii=False))
    left = [i for i, r in rows.items() if r['status'] == 'pending' and i not in sc['excluded']]
    if left: errs.append(f'I4 still pending after recovery: {left}')
    pend = [h for h in hist if h['status'] == 'Resultado pendente de confirmação']
    if pend: errs.append(f'I5 unresolved attempts in history: {[h["id"] for h in pend]}')
    conf = {h['id'] for h in hist if h['status'] == 'Reabertura confirmada'}
    if conf - set(map(str, saved_ids)): errs.append(f'I5 confirmed without a real save: {sorted(conf - set(map(str, saved_ids)))}')
    if set(map(str, saved_ids)) - conf: errs.append(f'I5 real save not confirmed in history: {sorted(set(map(str, saved_ids)) - conf)}')
    form_open = run.js("document.querySelector('#form').style.display!=='none'")
    swal_open = run.js("document.querySelector('#swal').style.display!=='none'")
    if form_open: errs.append('I6 system form left open')
    if swal_open: errs.append('I6 system dialog left open: ' + run.js("document.querySelector('#swaltitle').textContent"))
    if not run.wait_idle(5): errs.append('I6 panel stuck running')
    return errs

def play(b, seed):
    sc = scenario(seed)
    run = Run(b, sc)
    try:
        p = run.p
        p.goto(URL)
        run.load_list()
        if sc['direct'] or not sc['autoinclude']:
            run.l('#tabsettings').click()
            if sc['direct']: run.l('#skipconfirmation').check()
            if not sc['autoinclude']: run.l('#autoinclude').uncheck()
            run.l('#tabwork').click()
        run.deselect_excluded()
        iv = sc['intervention']
        actions = {
            'reload': (lambda: (run.note('F5 during batch'), p.reload()), True),
            'stop': (lambda: (run.note('Stop'), run.l('#stop').click() if run.l('#stop').is_visible() and run.l('#stop').is_enabled() else None), False),
            'pause': (lambda: (run.note('Pause 2s'), run.l('#pause').click() if run.l('#pause').is_visible() and run.l('#pause').is_enabled() else None, time.sleep(2), run.l('#pause').click() if run.l('#pause').is_visible() and run.l('#pause').is_enabled() else None), False),
            'offline': (lambda: (run.note('Offline 3s'), run.ctx.set_offline(True), time.sleep(3), run.ctx.set_offline(False)), False),
        }
        run.note(f"round 0 · faults {sc['cfg']} · direct={sc['direct']} autoinclude={sc['autoinclude']} iv={iv}")
        if run.start_batch():
            a = actions.get(iv)
            run.wait_batch_end((a[0], sc['intervention_at'], a[1]) if a else None)
        run.note('kinds ' + str(run.sim().get('kinds')))
        # Recovery rounds: faults fade out so the run can finish; the operator reloads or reloads the list in place.
        for rnd, how in enumerate(sc['recovery'], 1):
            sim = run.sim()
            left = [r for r in sim['rows'] if r['status'] == 'pending' and r['id'] not in sc['excluded']]
            if not left: break
            run.faults(0.5 if rnd == 1 else 0)
            run.note(f'round {rnd}: {how}, {len(left)} left')
            if how == 'reload': p.reload()
            else: run.user_cleanup()
            run.load_list()
            if 'preenchidos' in run.logtext() or 'Feche o formulário' in run.logtext():
                run.note('operator closes leftover form'); run.user_cleanup(); run.l('#scan').click(); run.wait_idle()
            if 'aguarde 1 minuto' in run.logtext():
                run.note('operator waits for the recent attempt'); time.sleep(60 * TIME_SCALE + 0.5); p.reload(); run.load_list()
            elif 'recarregue a página (F5)' in run.logtext():
                run.note('operator presses F5 as asked'); p.reload(); run.load_list()
                if 'aguarde 1 minuto' in run.logtext():
                    run.note('operator waits for the recent attempt'); time.sleep(60 * TIME_SCALE + 0.5); p.reload(); run.load_list()
            if not run.l('#resumearea').is_hidden():
                run.l('#resumebtn').click(); run.wait_idle()
            run.deselect_excluded()
            if run.start_batch(): run.wait_batch_end()
        # A final reload settles any attempt left uncertain, as the operator would (waiting the settle delay if needed).
        if any(h['status'] == 'Resultado pendente de confirmação' for h in run.history()):
            time.sleep(60 * TIME_SCALE + 0.5)
        p.reload(); run.load_list()
        errs = check(run)
        return errs, run.steps, run.logtext()
    except Exception as e:
        return ['EXCEPTION ' + ''.join(traceback.format_exception_only(type(e), e)).strip()[:400]], run.steps, (run.logtext() if run.p else '')
    finally:
        run.ctx.close()

if __name__ == '__main__':
    first = int(sys.argv[1]) if len(sys.argv) > 1 else 1
    count = int(sys.argv[2]) if len(sys.argv) > 2 else 40
    failed = []
    with sync_playwright() as pw:
        b = pw.chromium.launch(**({'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}), args=['--no-sandbox'])
        for seed in range(first, first + count):
            t = time.time()
            errs, steps, log = play(b, seed)
            status = 'ok' if not errs else 'FAIL'
            print(f'seed {seed:5d} {status} {time.time()-t:5.1f}s' + ('' if not errs else ' ' + ' | '.join(errs)), flush=True)
            if errs:
                failed.append(seed)
                print('   steps:', ' / '.join(steps)[:1500]); print('   log:', log[-1500:].replace('\n', ' ⏎ '))
        b.close()
    print(f'CHAOS {count - len(failed)}/{count} passed' + (f'; failing seeds: {failed}' if failed else ''))
    sys.exit(1 if failed else 0)
