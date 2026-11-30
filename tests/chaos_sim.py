"""Simulated BobbyEduc page with seeded faults, shared by the chaos tests. Synthetic data only.

The "server" state lives in sessionStorage['sim'], so it survives reloads:
  rows    [{id, cells:[5], status:'pending'|'answered'}]
  saves   [{id, date, resp}]       every request the system accepted, in order
  cfg     fault probabilities and timings for this scenario
  n       number of Save clicks seen (drives the per-click fault draw)
  arrivals [{after, row}]          rows that appear after the given number of accepted saves
"""

SIM_JS = r"""
(function(){
const S = JSON.parse(sessionStorage.getItem('sim'));
const save = () => sessionStorage.setItem('sim', JSON.stringify(S));
// mulberry32: deterministic per scenario seed and click number
function rnd(k){let t=(S.cfg.seed*7919+k*104729)>>>0;return ()=>{t+=0x6D2B79F5;let r=Math.imul(t^t>>>15,1|t);r^=r+Math.imul(r^r>>>7,61|r);return ((r^r>>>14)>>>0)/4294967296}}
window.__sim = S;
const $ = s => document.querySelector(s);
function pendingRows(){return S.rows.filter(r=>r.status==='pending')}
function badge(){$('#badge').textContent=pendingRows().length}
function rowHtml(r){return '<tr data-id="'+r.id+'">'+r.cells.map(c=>'<td>'+c+'</td>').join('')+'<td><button class="btn" data-open="'+r.id+'">Solicitação</button></td></tr>'}
// The real system re-renders the whole table after an answer; 'patch' only removes the row.
function renderTable(){ $('#tb').innerHTML='<tr><th>Professor</th><th>Escola</th><th>Turma</th><th>Disciplina</th><th>Período</th><th></th></tr>'+pendingRows().map(rowHtml).join(''); badge() }
function show(el,on){ el.style.display = on ? 'block' : 'none' }
let busy=false;
document.addEventListener('click', e => {
  const t = e.target;
  if (t.id === 'openlist') { e.preventDefault(); renderTable(); show($('#list'), true); }
  const id = t.dataset && t.dataset.open;
  if (id) setTimeout(() => openForm(+id), S.cfg.fadeMs);
  if (t.id === 'fclose') { $('#form').innerHTML=''; show($('#form'), false); }
  if (t.id === 'fsave') clickSave(+t.dataset.id);
  if (t.id === 'okbtn') { show($('#swal'), false); }
});
function openForm(id){
  const r = S.rows.find(x=>x.id===id); if(!r) return;
  $('#form').innerHTML = `<div class="modal-content"><h4>Solicitação Reabertura Diário</h4>
   <label>Solicitação (Motivo)</label><textarea id="text_solicitacao${id}" disabled>${r.reason||'motivo '+id}</textarea>
   <label>Resposta (Opcional)</label><textarea id="text_resposta${id}"></textarea>
   <label>Situação</label><select id="select_situacao${id}"><option value="">Selecione</option><option value="2">Indeferir</option><option value="1">Reabrir diário</option></select>
   <label>Data Limite</label><input id="data_limite${id}" type="date" disabled>
   <button id="fclose">Fechar</button><button id="fsave" data-id="${id}">Salvar</button></div>`;
  $('#select_situacao'+id).addEventListener('change', ev => { $('#data_limite'+id).disabled = ev.target.value !== '1' });
  show($('#form'), true);
}
function accept(id, v){
  const r = S.rows.find(x=>x.id===id);
  S.events = (S.events||[]).concat([['accept', id, Date.now() % 100000]]);
  if (r.status !== 'pending') { S.double = (S.double||0)+1 } // a second answer for the same request
  r.status = 'answered';
  S.saves.push({id, date: v.date, resp: v.resp, sit: v.sit});
  for (const a of S.arrivals) if (!a.done && a.after <= S.saves.length) { a.done = true; S.rows.push(a.row) }
  save();
}
function clickSave(id){
  S.cfg = JSON.parse(sessionStorage.getItem('sim')).cfg; // the test may change faults between batches
  const k = ++S.n; save();
  const r = rnd(k), x = r(), c = S.cfg;
  // The request carries the values at click time, as a real form submission does.
  const v = {date: $('#data_limite'+id)?.value ?? null, resp: $('#text_resposta'+id)?.value ?? null, sit: $('#select_situacao'+id)?.value ?? null};
  if (busy) { S.doubleClick=(S.doubleClick||0)+1; save(); return }
  const kind = x < c.lost ? 'lost' : x < c.lost + c.silent ? 'silent' : x < c.lost + c.silent + c.error ? 'error' : 'ok';
  S.kinds = (S.kinds||[]).concat(kind); S.events = (S.events||[]).concat([['click', id, kind, Date.now() % 100000]]); save();
  const delay = Math.floor(r() * c.alertMaxMs) + (r() < c.slow ? c.slowMs : 0);
  busy = true;
  if (kind === 'lost') { setTimeout(()=>{busy=false}, delay); return }               // request never arrives
  if (kind === 'silent') { accept(id, v); setTimeout(()=>{busy=false}, delay); return }  // saved, answer lost
  setTimeout(() => {
    busy = false;
    if (kind === 'error') { $('#swaltitle').textContent='Erro ao processar a solicitação'; show($('#swal'), true); return }
    accept(id, v);
    $('#form').innerHTML=''; show($('#form'), false);
    if (c.render === 'patch') { document.querySelector('tr[data-id="'+id+'"]')?.remove(); for (const a of S.rows.filter(r=>r.status==='pending')) if(!document.querySelector('tr[data-id="'+a.id+'"]')) $('#tb').insertAdjacentHTML('beforeend', rowHtml(a)); badge() }
    else setTimeout(renderTable, c.fadeMs);
    $('#swaltitle').textContent='Solicitação atendida com sucesso'; show($('#swal'), true);
  }, delay);
}
document.body.insertAdjacentHTML('afterbegin', `
 <a href="#" id="openlist">Ver solicitações <span class="badge" id="badge"></span></a>
 <div id="list" class="modal" style="display:none"><h4>Solicitação Diários</h4><label>Ano</label><input id="ano" type="number" value="2026"><table><tbody id="tb"></tbody></table></div>
 <div id="form" class="modal" style="display:none"></div>
 <div id="swal" class="swal2-popup" style="display:none"><h2 id="swaltitle"></h2><button class="swal2-confirm" id="okbtn">OK</button></div>`);
badge();
})();
"""

def page_html(script_b64):
    return ('<!doctype html><html><head><meta charset="utf-8"><title>Sim</title></head><body>'
            '<script>' + SIM_JS + '</script>'
            '<script>eval(new TextDecoder().decode(Uint8Array.from(atob("' + script_b64 + '"),c=>c.charCodeAt(0))))</script>'
            '</body></html>')
