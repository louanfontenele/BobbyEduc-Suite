"""Panel position: automatic corner per device, drag stability, tremor, migration (synthetic page only)."""
from pathlib import Path
import json, os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
script = (root/'BobbyEduc.user.js').read_text().replace(r"  if (location.pathname.replace(/\/$/, '').toLowerCase() !== '/admin/diarios/solicitacoes') return;", '')
html = '<meta name="viewport" content="width=device-width, initial-scale=1">' + (root/'tests/test_flow.py').read_text().split("html='''", 1)[1].split("'''", 1)[0]
KEY = 'bobbyeduc.reabertura.v3.settings'

def open_page(b, size, mobile=False, settings=None):
    p = b.new_page(viewport=size, is_mobile=mobile, has_touch=mobile); p.set_default_timeout(8000); p.set_content(html)
    p.evaluate("s=>{Object.defineProperty(window,'localStorage',{value:{data:s?{'%s':JSON.stringify(s)}:{},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=v},removeItem(k){delete this.data[k]}}});Object.defineProperty(navigator,'locks',{value:{request:async(n,o,f)=>f({name:n})}});}" % KEY, settings)
    p.add_script_tag(content=script); p.wait_for_timeout(200)
    return p

def box(p): return p.evaluate("(()=>{const r=document.querySelector('#be-lote-host').getBoundingClientRect();return {x:Math.round(r.left),y:Math.round(r.top),r:Math.round(r.right),b:Math.round(r.bottom)}})()")
def saved(p): return json.loads(p.evaluate(f"localStorage.getItem('{KEY}')") or '{}')
def l(p, x): return p.locator('#be-lote-host').locator(x)
def same_spot(a, b):
    # Same anchored corner: left edge and top (the label length may change the width/height slightly).
    return a['x'] == b['x'] and a['y'] == b['y']

with sync_playwright() as pw:
    b = pw.chromium.launch(**({'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}), args=['--no-sandbox'])

    # 1. "Automático": top-right on a computer, bottom-left on a phone (clear of the menu button at the top).
    p = open_page(b, {'width': 1366, 'height': 860}); d = box(p)
    assert abs(d['r'] - (1366 - 16)) <= 2 and abs(d['y'] - 85) <= 2, d
    p.close()
    for w, h in [(390, 844), (412, 915), (360, 640), (568, 320)]:
        p = open_page(b, {'width': w, 'height': h}, mobile=True); d = box(p)
        assert abs(d['x'] - 8) <= 2 and abs(d['b'] - (h - 8)) <= 2, (w, h, d)
        l(p, '#launcher').click(); p.wait_for_timeout(250); e = box(p)
        assert e['x'] >= 6 and e['r'] <= w - 6 and e['b'] <= h - 6 and e['y'] >= 6, (w, h, e)  # panel inside the screen
        # Same corner after closing (the label may gain the request count and wrap, so compare the anchored edges).
        l(p, '#toggle').click(); p.wait_for_timeout(250); c = box(p)
        assert c['x'] == d['x'] and c['b'] == d['b'], (w, h, c, d)
        p.close()

    # 2. Regression: a click with a slight tremor on the header does not move the button down after closing.
    p = open_page(b, {'width': 1366, 'height': 860}); before = box(p)
    l(p, '#launcher').click(); p.wait_for_timeout(250)
    hb = l(p, 'header').bounding_box()
    for dx in (1, 3):
        p.mouse.move(hb['x'] + 80, hb['y'] + 20); p.mouse.down(); p.mouse.move(hb['x'] + 80 + dx, hb['y'] + 21); p.mouse.up()
    assert saved(p).get('drag') is None, saved(p)
    l(p, '#toggle').click(); p.wait_for_timeout(250)
    assert same_spot(box(p), before), (box(p), before)

    # 3. A real drag keeps its spot through open/close cycles and window resizes.
    l(p, '#launcher').click(); p.wait_for_timeout(250); hb = l(p, 'header').bounding_box()
    p.mouse.move(hb['x'] + 80, hb['y'] + 20); p.mouse.down(); p.mouse.move(hb['x'] - 300, hb['y'] + 60, steps=8); p.mouse.up()
    drag = saved(p)['drag']; assert drag['side'] in ('l', 'r') and drag['dy'] > 50, drag
    opened = box(p)
    l(p, '#toggle').click(); p.wait_for_timeout(250); closed = box(p)
    assert closed['y'] == opened['y'], (closed, opened)  # same top: no jump when closing
    for _ in range(3):
        l(p, '#launcher').click(); p.wait_for_timeout(200); l(p, '#toggle').click(); p.wait_for_timeout(200)
        assert same_spot(box(p), closed), (box(p), closed)
    p.set_viewport_size({'width': 1100, 'height': 700}); p.wait_for_timeout(250); s = box(p)
    assert s['x'] >= 14 and s['r'] <= 1100 - 14 and s['b'] <= 700 - 14, s
    p.set_viewport_size({'width': 1366, 'height': 860}); p.wait_for_timeout(250); assert same_spot(box(p), closed), (box(p), closed)
    # On a phone-sized window the free position is not used (full width, automatic corner).
    p.set_viewport_size({'width': 390, 'height': 844}); p.wait_for_timeout(250); m = box(p)
    assert abs(m['x'] - 8) <= 2 and abs(m['b'] - (844 - 8)) <= 2, m
    p.set_viewport_size({'width': 1366, 'height': 860}); p.wait_for_timeout(250); assert same_spot(box(p), closed)
    l(p, '#launcher').click(); p.wait_for_timeout(200)
    l(p, 'header strong').dblclick(); p.wait_for_timeout(200)
    assert saved(p)['drag'] is None
    l(p, '#toggle').click(); p.wait_for_timeout(200); assert same_spot(box(p), before), (box(p), before)
    p.close()

    # 4. Migration: top-right saved by 3.8 becomes "Automático"; the broken fraction drag is dropped.
    p = open_page(b, {'width': 390, 'height': 844}, mobile=True, settings={'dock': 'tr', 'drag': {'x': 1, 'y': 1}, 'seenversion': '3.8.0'})
    s = saved(p); assert s['dock'] == 'auto' and s['drag'] is None, s
    d = box(p); assert abs(d['x'] - 8) <= 2 and abs(d['b'] - 836) <= 2, d
    p.close()
    # A corner the person picked on purpose is kept.
    p = open_page(b, {'width': 1366, 'height': 860}, settings={'dock': 'tl', 'seenversion': '3.8.0'})
    assert saved(p)['dock'] == 'tl'; d = box(p); assert abs(d['x'] - 16) <= 2, d
    p.close()
    # After the migration the choice is not touched again (3.9 seen).
    p = open_page(b, {'width': 1366, 'height': 860}, settings={'dock': 'tr', 'seenversion': '3.9.0'})
    assert saved(p).get('dock', 'tr') == 'tr'
    p.close()
    b.close()
print('PASS automatic corner (computer top-right, phone bottom-left), tremor ignored, drag stable through open/close and resize, migration')
