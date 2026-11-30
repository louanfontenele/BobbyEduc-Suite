#!/usr/bin/env python3
"""Build reproducível: monta o userscript a partir de src/, com metadados idênticos e URLs sem placeholders.

A fonte editável fica em src/ (cabeçalho, CSS, marcação e módulos em src/app, concatenados em ordem
alfabética dentro de uma única função). O resultado é sempre um arquivo único: BobbyEduc.user.js e
dist/bobbyeduc-suite.user.js. Os gerenciadores de userscript (Violentmonkey, Tampermonkey, Greasemonkey)
continuam recebendo um só arquivo.
"""
from pathlib import Path
import argparse
import json
import re

ROOT = Path(__file__).resolve().parents[1]
MARKER = '// ==/UserScript=='
IDENTITY = {'name': 'BobbyEduc - Reabertura de diarios em lote',
            'namespace': 'local.bobbyeduc.chapadinha'}
VERSION = r'\d+\.\d+\.\d+'
GUARD = "  if (location.pathname.replace(/\\/$/, '').toLowerCase() !== '/admin/diarios/solicitacoes') return;\n"
URL_KEYS = ('homepage', 'homepageURL', 'source', 'supportURL', 'updateURL', 'downloadURL')

def split(s, header_only=False):
    start, sep, tail = s.partition(MARKER)
    if not sep or not start.startswith('// ==UserScript==\n') or (not header_only and not tail.strip()) or (header_only and tail.strip()):
        raise ValueError('Cabeçalho ou código ausente.')
    if any(not line.startswith('// ') for line in start.splitlines()):
        raise ValueError('Linha inválida no cabeçalho.')
    return start, tail

def fields(start):
    pairs = re.findall(r'^// @(\S+)[ \t]+([^\n]+)$', start, re.M)
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f'Metadado duplicado: {key}')
        result[key] = value.strip()
    for key, value in IDENTITY.items():
        if result.get(key) != value:
            raise ValueError(f'Não altere a identidade instalada: @{key}')
    if not re.fullmatch(VERSION, result.get('version','')):
        raise ValueError('Use versão numérica X.Y.Z.')
    if result.get('grant') != 'none' or result.get('match') != 'https://*.bobbyeduc.com.br/Admin/Diarios/Solicitacoes*':
        raise ValueError('Escopo ou permissões alterados: revise a política de publicação.')
    if not result.get('license','').startswith('BobbyEduc Suite License 1.0; ') or not (ROOT/'LICENSE').is_file():
        raise ValueError('Licença do projeto ausente ou incompatível.')
    if any(k in result for k in ('require','connect','resource')):
        raise ValueError('Dependência ou conexão externa não prevista.')
    if any(k in result for k in URL_KEYS):
        if not all(k in result for k in URL_KEYS):
            raise ValueError('URLs incompletas; configure OWNER/REPO.')
        if not result['updateURL'].endswith('/dist/bobbyeduc-suite.meta.js') or result['downloadURL'] != result['updateURL'].removesuffix('.meta.js')+'.user.js':
            raise ValueError('URLs de distribuição incompatíveis.')
        if not result['updateURL'].startswith('https://raw.githubusercontent.com/'):
            raise ValueError('Use distribuição HTTPS oficial do GitHub.')
    return result


def release_notes(version):
    """Itens do CHANGELOG da versão atual, exibidos no aviso de novidades do painel."""
    text = (ROOT/'CHANGELOG.md').read_text(encoding='utf-8')
    m = re.search(r'^## '+re.escape(version)+r'\b[^\n]*\n(.*?)(?=^## |\Z)', text, re.M | re.S)
    items = re.findall(r'^- (.+)$', m[1], re.M) if m else []
    return [re.sub(r'`([^`]*)`', r'\1', i).strip() for i in items][:12]

def build_tail(version):
    src = ROOT/'src'
    css = (src/'ui/style.css').read_text(encoding='utf-8')
    markup = (src/'ui/markup.html').read_text(encoding='utf-8').replace('{{VERSION}}', version)
    for name, part in (('style.css', css), ('markup.html', markup)):
        if '`' in part or '${' in part:
            raise ValueError(f'{name} não pode conter crase nem ${{')
    modules = sorted((src/'app').glob('*.js'))
    if not modules:
        raise ValueError('Nenhum módulo em src/app.')
    body = ''.join(p.read_text(encoding='utf-8').rstrip('\n')+'\n' for p in modules)
    if body.count('__MARKUP__') != 1 or body.count('__RELEASE_NOTES__') != 1:
        raise ValueError('Marcadores __MARKUP__ e __RELEASE_NOTES__ devem aparecer uma vez.')
    body = body.replace('__MARKUP__', '`<style>\n'+css+'</style>\n'+markup.rstrip('\n')+'`')
    body = body.replace('__VERSION__', json.dumps(version))
    body = body.replace('__RELEASE_NOTES__', json.dumps(release_notes(version), ensure_ascii=False))
    lic = (ROOT/'LICENSE').read_text(encoding='utf-8')
    return '\n\n/*\n'+lic+'*/\n\n'+"(() => {\n  'use strict';\n"+GUARD+body+'})();\n'

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('repository', nargs='?', help='OWNER/REPO real; omitido, mantém URLs existentes')
    parser.add_argument('--branch', default='main')
    parser.add_argument('--version', help='Nova versão X.Y.Z, superior à atual; sincroniza a interface e README')
    parser.add_argument('--check', action='store_true', help='Valida sem gravar')
    args = parser.parse_args()
    if args.check and (args.repository or args.version):
        parser.error('--check não aceita repository nem --version')
    source = ROOT / 'BobbyEduc.user.js'
    header = ROOT / 'src/header.user.js'
    readme = ROOT / 'README.md'
    original_readme = readme.read_text(encoding='utf-8')
    start, _ = split(header.read_text(encoding='utf-8'), header_only=True)
    meta = fields(start)
    version = meta['version']
    doc = original_readme
    if args.version:
        if not re.fullmatch(VERSION, args.version) or tuple(map(int,args.version.split('.'))) <= tuple(map(int,version.split('.'))):
            parser.error('A versão deve ser X.Y.Z e maior que a atual.')
        version = args.version
        start = re.sub(r'(^// @version\s+)\S+', lambda m:m[1]+version, start, flags=re.M)
    tail = build_tail(version)
    doc = re.sub(r'(badge/versão-|Disponível na )'+VERSION, lambda m:m[1]+version, doc)
    if args.repository:
        if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9-]*/[A-Za-z0-9_.-]+', args.repository):
            parser.error('Use OWNER/REPO, sem URL.')
        if not re.fullmatch(r'[A-Za-z0-9_.-]+', args.branch) or '..' in args.branch or args.branch in ('.','-'):
            parser.error('Use uma branch simples, como main.')
        repo = f'https://github.com/{args.repository}'
        raw = f'https://raw.githubusercontent.com/{args.repository}/{args.branch}/dist/bobbyeduc-suite'
        start = re.sub(r'^// @('+'|'.join(URL_KEYS)+r')\s+.*\n','',start,flags=re.M)
        start += (f'// @homepage     {repo}\n// @homepageURL  {repo}\n'
                  f'// @source       {repo}\n// @supportURL   {repo}/issues\n'
                  f'// @updateURL    {raw}.meta.js\n// @downloadURL  {raw}.user.js\n')
    meta = fields(start)
    if 'updateURL' in meta:
        install_url = re.sub(r'^https://raw\.githubusercontent\.com/([^/]+/[^/]+)/([^/]+)/', r'https://github.com/\1/raw/refs/heads/\2/', meta['downloadURL'])
        replacement = (f"<!-- INSTALL:START -->\n"
                       f"[![Instalar BobbyEduc Suite](https://img.shields.io/badge/INSTALAR-BOBBYEDUC%20SUITE-16a34a?style=for-the-badge&logo=javascript&logoColor=white)]({install_url})\n\n"
                       f"**[Instalar / atualizar userscript]({install_url})** · [Link Raw alternativo]({meta['downloadURL']}) · [Metadados]({meta['updateURL']})\n\n"
                       "Pré-requisito: instale o [Violentmonkey](https://violentmonkey.github.io/) ou [Tampermonkey](https://www.tampermonkey.net/). Clique no botão acima e confirme a instalação no gerenciador. Depois, acesse a página de solicitações de diários do BobbyEduc do seu município com sua conta autorizada.\n"
                       "<!-- INSTALL:END -->")
        doc, count = re.subn(r'<!-- INSTALL:START -->.*?<!-- INSTALL:END -->',lambda _:replacement,doc,flags=re.S)
        if count != 1:
            raise ValueError('Marcador de instalação ausente ou repetido.')
    s = start + MARKER + tail
    outputs = {header:start+MARKER+'\n', source:s, readme:doc, ROOT/'dist/bobbyeduc-suite.user.js':s, ROOT/'dist/bobbyeduc-suite.meta.js':start+MARKER+'\n'}
    for p, content in outputs.items():
        if args.check:
            if not p.exists() or p.read_bytes() != content.encode('utf-8'):
                raise SystemExit(f'{p.name} desatualizado: execute python scripts/configure_repo.py')
        else:
            p.parent.mkdir(exist_ok=True)
            p.write_bytes(content.encode('utf-8'))
    print(f'Distribuição sincronizada: {version}. '+('URLs configuradas.' if 'updateURL' in meta else 'URLs pendentes da primeira publicação.'))

if __name__ == '__main__':
    main()
