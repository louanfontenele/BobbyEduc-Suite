from playwright.sync_api import sync_playwright
from pathlib import Path
import json
import re
class Src(str):
    """Script source; replace_fn swaps one top-level function by name, independent of formatting."""
    def replace(self, *a): return Src(str.replace(self, *a))
    def replace_fn(self, name, new):
        out, n = re.subn(r'^(?:async )?function '+name+r'\(.*?^\}\n', lambda _: new+'\n', self, count=1, flags=re.M | re.S)
        assert n == 1, name
        return Src(out)
s=Src((Path(__file__).resolve().parents[1]/'BobbyEduc.user.js').read_text())
html=(Path(__file__).resolve().parent/'test_flow.py').read_text().split("html='''",1)[1].split("'''",1)[0]
with sync_playwright() as pw:
 b=pw.chromium.launch(**({'executable_path':__import__('os').environ['CHROMIUM_PATH']} if __import__('os').environ.get('CHROMIUM_PATH') else {}),args=['--no-sandbox']);p=b.new_page(accept_downloads=True);p.set_default_timeout(6000);p.set_content(html);p.evaluate("Object.defineProperty(navigator,'locks',{value:{request:async (name,opts,fn)=>fn({name})}})");p.evaluate("Object.defineProperty(window,'localStorage',{value:{data:{},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=v},removeItem(k){delete this.data[k]}}})");s=s.replace("  if (location.pathname.replace(/\\/$/, '').toLowerCase() !== '/admin/diarios/solicitacoes') return;",'');p.evaluate('window.showDirectoryPicker=undefined');p.add_script_tag(content=s);l=lambda x:p.locator('#be-lote-host').locator(x)
 l('#launcher').click();l('#tabhistory').click();l('#backupsection > summary').click();assert l('#backupchoose').is_disabled();l('#backupformat').select_option('json');l('#backupauto').check();l('#tabwork').click();p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#chosen').textContent==='2'");l('#test').click();
 with p.expect_download() as d:l('#reviewconfirm').click()
 data=json.loads(Path(d.value.path()).read_text());assert len(data)==1 and data[0]['status']=='Reabertura confirmada';l('#tabhistory').click();assert '1 de 1' in l('#historycount').inner_text();p.set_content(html);p.evaluate('window.showDirectoryPicker=undefined');p.add_script_tag(content=s);l('#launcher').click();l('#tabhistory').click();l('#backupsection > summary').click();assert '1 de 1' in l('#historycount').inner_text();assert l('#backupauto').is_checked();p.on('dialog',lambda d:d.accept());data2=dict(data[0],id='new',professor='Nova');l('#backupfile').set_input_files({'name':'backup.json','mimeType':'application/json','buffer':json.dumps(data+[data2]).encode()});p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#historycount').textContent.includes('2 de 2')");print('PASS download after batch, simulated localStorage reload, JSON merge and dedup');
 # Simulated directory handle with file writer, to exercise direct-write queue without native dialog.
 p.set_content(html);p.evaluate('''window.crypto.randomUUID=()=>"12345678-1234-1234-1234-123456789012";window.writes=[];window.permission='granted';window.handle={name:'test.json',queryPermission:async()=>window.permission,requestPermission:async()=>window.permission,createWritable:async()=>({write:async b=>window.writes.push(await b.text()),close:async()=>{},abort:async()=>{}})};window.showDirectoryPicker=async()=>({getFileHandle:async()=>window.handle});''');sim=s.replace_fn('setHandle',"function setHandle(h){return Promise.resolve();}");p.add_script_tag(content=sim);l('#launcher').click();l('#tabhistory').click();l('#backupsection > summary').click();l('#backupchoose').click();p.wait_for_function('writes.length>0');assert len(json.loads(p.evaluate('writes.at(-1)')))==2;p.evaluate("permission='denied'");l('#backupsync').click();p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#backupstatus').textContent.includes('não concedida')");p.evaluate("permission='granted'");l('#backupsync').click();p.wait_for_function('writes.length>1');l('#backupdisconnect').click();p.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#backupstatus').textContent.includes('desvinculado')");print('PASS simulated file writer, permission denied/regrant, disconnect');
 # A restored, already authorized handle must write without requesting permission.
 q=b.new_page();q.set_default_timeout(6000);q.set_content(html)
 q.evaluate('''data=>{Object.defineProperty(window,'localStorage',{value:{data:{'bobbyeduc.reabertura.v2.history':JSON.stringify(data)},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=v},removeItem(k){delete this.data[k]}}});window.writes=[];window.requests=0;window.permission='granted';window.handle={name:'restored.json',queryPermission:async()=>window.permission,requestPermission:async()=>{window.requests++;return window.permission},createWritable:async()=>({write:async b=>window.writes.push(await b.text()),close:async()=>{},abort:async()=>{}})};window.showDirectoryPicker=async()=>{throw Error('Unexpected picker')};}''',data+[data2])
 restored=s.replace_fn('getHandle',"function getHandle(){return Promise.resolve({handle:window.handle,format:'json'});}")
 assert restored!=s
 q.add_script_tag(content=restored);k=lambda x:q.locator('#be-lote-host').locator(x)
 q.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#backupstatus').textContent.includes('backup automático ativo')")
 assert q.evaluate('requests')==0 and len(json.loads(q.evaluate('writes.at(-1)')))==2
 k('#launcher').click();k('#tabhistory').click();k('#backupsection > summary').click();assert k('#backupsync').inner_text()=='Atualizar arquivo'
 q.evaluate("permission='denied'");k('#backupsync').click();q.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#backupstatus').textContent.includes('não concedida')")
 assert q.evaluate('requests')==1 and k('#backupsync').inner_text()=='Autorizar acesso ao arquivo'
 q.evaluate("permission='granted';window.dispatchEvent(new Event('focus'))")
 q.wait_for_function("document.querySelector('#be-lote-host').shadowRoot.querySelector('#backupstatus').textContent.includes('backup automático ativo')")
 assert q.evaluate('requests')==1 and len(json.loads(q.evaluate('writes.at(-1)')))==2
 k('#backupsync').click();q.wait_for_function('writes.length===3');assert q.evaluate('requests')==1
 print('PASS restored handle, silent reuse, pending write recovery');b.close()
