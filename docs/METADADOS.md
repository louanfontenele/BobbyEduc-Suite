# Metadados e atualização automática

Autor: Louan Fontenele. O cabeçalho é a primeira parte do userscript, sem BOM, com os delimitadores `// ==UserScript==` e `// ==/UserScript==`.

## Arquivos

- `src/header.user.js`: cabeçalho editável; o código fica em `src/`.
- `BobbyEduc.user.js`: script único gerado, com cabeçalho e código.
- `dist/bobbyeduc-suite.meta.js`: somente o cabeçalho, byte a byte igual ao cabeçalho da distribuição.
- `dist/bobbyeduc-suite.user.js`: cópia integral da fonte, instalável.

O gerenciador consulta a URL de atualização, compara a versão e busca o script completo quando detecta atualização. O intervalo e a aceitação dependem do gerenciador. O `.meta.js` não é instalador e não executa a automação. GitHub pode servir arquivos em cache; não espere atualização instantânea.

## Campos

| Campo | Decisão do projeto |
|---|---|
| `@name`, `@namespace` | Identidade técnica legada, preservada para evitar instalação duplicada. |
| `@version` | Numérico X.Y.Z; sempre crescente nas publicações. |
| `@author`, `@copyright` | Louan Fontenele. |
| `@description` | Descrição em português. |
| `@icon` | PNG incorporado, sem download de ícone externo. |
| `@homepage`, `@homepageURL`, `@source`, `@supportURL` | Gerados com as URLs reais de repositório e issues. |
| `@updateURL` | GitHub Raw, arquivo `.meta.js`. |
| `@downloadURL` | GitHub Raw, arquivo `.user.js`. |
| `@match` | HTTPS, subdomínios de `bobbyeduc.com.br`, somente a página de solicitações de diários; validação de caminho também no código. |
| `@run-at` | `document-idle`, preservado da implementação existente. |
| `@grant` | `none`; sem APIs privilegiadas GM. |
| `@noframes` | Não executar em iframes. |

`@require`, `@resource`, `@connect` e permissões GM não foram acrescentados porque não são necessários. `@updatedAt` não substitui `@version`; não é necessário para atualização. `@license` identifica a licença própria de uso gratuito e aponta para `LICENSE`. Não é uma licença MIT nem open source; alterações e comercialização exigem autorização escrita do titular. O texto integral acompanha o script completo.

## Primeira publicação e diagnóstico

Se necessário, execute manualmente **Testar e publicar distribuição** na branch principal com a opção `publish` marcada. Os testes executam automaticamente em pushes para `main` com alterações técnicas; não executam por alteração apenas de documentação, pull request ou agendamento. A publicação pelo workflow continua exclusivamente manual. Alternativamente, execute `python scripts/configure_repo.py OWNER/REPO --branch main` com seu usuário real. Faça commit e push dos arquivos gerados. Se o workflow não puder gravar (políticas ou proteção de branch), use um commit revisado ou PR. O workflow testa antes de publicar; commits gerados por seu token não disparam normalmente outro workflow de push.

Instale pelo link `.user.js` do README. No Violentmonkey/Tampermonkey, verifique se atualizações estão habilitadas e se as URLs são as de seu repositório. Para instalações antigas feitas por copiar/colar, faça backup JSON e atualize o script existente para o código distribuído; confirme que as URLs ficaram configuradas. Não mantenha duas cópias ativas.

Se não atualizar: abra os dois links Raw, confira se ambos retornam texto JavaScript (não erro 404 ou HTML), verifique se as versões coincidem e são maiores que a instalada, e use a verificação manual no gerenciador. Não altere o namespace para forçar atualização. Publique fonte, metadados e script completo no mesmo commit revisado. Se reverter uma versão já publicada, use número superior. Não use uma branch de experimentos como canal público.

## Referências oficiais

- [Violentmonkey: Metadata Block](https://violentmonkey.github.io/api/metadata-block/)
- [Violentmonkey: Modern Syntax](https://violentmonkey.github.io/guide/using-modern-syntax/)
- [Tampermonkey: Update and download URL](https://www.tampermonkey.net/documentation.php?locale=en&q=update_url)
- [GitHub: GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token)
