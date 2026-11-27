"""Testa build e URLs sem alterar a fonte real nem acessar a rede."""
from pathlib import Path
from tempfile import TemporaryDirectory
import shutil, subprocess, sys, re
ROOT = Path(__file__).resolve().parents[1]
with TemporaryDirectory() as td:
    r=Path(td)/'repo'; shutil.copytree(ROOT,r,ignore=shutil.ignore_patterns('__pycache__','.git'))
    def run(*args, ok=True):
        p=subprocess.run([sys.executable,str(r/'scripts/configure_repo.py'),*args],capture_output=True,text=True)
        assert (p.returncode==0)==ok, p.stdout+p.stderr
    run('--check')
    original=(r/'BobbyEduc.user.js').read_text()
    run('example-owner/BobbyEduc-Suite','--branch','main')
    run('--check')
    source=(r/'BobbyEduc.user.js').read_text(); meta=(r/'dist/bobbyeduc-suite.meta.js').read_text()
    assert meta==source.split('// ==/UserScript==')[0]+'// ==/UserScript==\n'
    assert source.split('// ==/UserScript==')[1]==original.split('// ==/UserScript==')[1]
    assert '@updateURL    https://raw.githubusercontent.com/example-owner/BobbyEduc-Suite/main/dist/bobbyeduc-suite.meta.js' in meta
    assert '@downloadURL  https://raw.githubusercontent.com/example-owner/BobbyEduc-Suite/main/dist/bobbyeduc-suite.user.js' in meta
    assert 'Louan Fontenele' in meta
    assert '@license      BobbyEduc Suite License 1.0;' in meta
    assert (r/'LICENSE').read_text() in source
    assert '@match        https://*.bobbyeduc.com.br/Admin/Diarios/Solicitacoes*' in meta
    assert 'https://chapadinha.bobbyeduc.com.br/Admin/Diarios/Solicitacoes*' not in meta
    assert '@namespace    local.bobbyeduc.chapadinha' in meta
    old=re.search(r'^// @version[ \t]+(\d+\.\d+\.\d+)$',meta,re.M)[1]
    a,b,c=map(int,old.split('.')); new=f'{a}.{b}.{c+1}'
    run('--version',new);run('--check');run('--version',old,ok=False)
    assert f'Gestão de reaberturas · v{new}' in (r/'BobbyEduc.user.js').read_text()
    assert f'@version      {new}' in (r/'dist/bobbyeduc-suite.meta.js').read_text()
    assert f'versão-{new}' in (r/'README.md').read_text()
    (r/'dist/bobbyeduc-suite.meta.js').write_text('stale');run('--check',ok=False);run();run('--check')
    run('bad repo',ok=False)
print('PASS: identidade, URLs, sincronização, versionamento e detecção de dist desatualizado')
