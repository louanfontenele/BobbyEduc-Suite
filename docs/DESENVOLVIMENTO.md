# Desenvolvimento

## Arquivos

- `BobbyEduc.user.js`: fonte autocontida, única fonte editável. Mantenha a metadata no início.
- `scripts/configure_repo.py`: configura URLs públicas e gera `dist/bobbyeduc-suite.user.js` e `dist/bobbyeduc-suite.meta.js` a partir da fonte.
- `tests/`: testes de regressão com HTML fictício, localStorage/Web Locks/handle de arquivos simulados. Não contém dados do sistema real.
- `.github/workflows/`: um único workflow de testes, acionado por alterações técnicas em `main` ou manualmente, com publicação manual opcional. Não é necessário executar Actions para distribuir uma atualização já gerada e publicada.

## Arquitetura

O script isola a interface em Shadow DOM. O adaptador de DOM localiza a tabela e formulários pelos rótulos/prefixos conhecidos; o motor de processamento valida campos, confirma a ação e verifica a remoção da lista. Nunca usa chamadas diretas à API do sistema. A camada de exportação gera XLSX sem dependências (ZIP + Office Open XML), CSV com proteção contra fórmulas, JSON, TXT, MD e HTML. O painel de gestão usa o mesmo histórico local.

A fila guarda o ano, data, modelo e chaves de registros restantes. A identidade de linha é composta pelos cinco campos da tabela normalizados, não um ID persistente de diário. Se houver duplicidade exata, o lote bloqueia. O ID de solicitação é descoberto ao abrir o formulário. A retomada confere o ano, presença na tabela e tentativas incertas, e exige nova confirmação.

## Release

Valide localmente, use dados fictícios, atualize o changelog e incremente a versão com `python scripts/configure_repo.py --version X.Y.Z` (substitua X.Y.Z por uma versão superior). Gere os arquivos com `python scripts/configure_repo.py`, confira com `--check` e faça commit da fonte e de `dist/` juntos. Após revisão, publique no mesmo caminho e branch das URLs de update. Caso precise reverter código já distribuído, publique a correção com versão superior (não apenas reduza o número).

Antes de ampliar domínios, opções de situação ou datas, teste os seletores e campos reais com autorização. Não invente códigos de indeferimento. O modo direto, opcional e desativado por padrão, dispensa somente o popup comum; mantenha validações, revisão de filas anteriores e demais proteções. Em PRs, preserve o fluxo diário com poucos cliques.

O modo contínuo usa sessionStorage para o token da aba e localStorage para a fase compartilhada por origem. A trava de escrita existente serializa recarga e consumo do ticket de recarga; não há chamadas diretas à API. O intervalo começa após o ciclo, e alterações de prazo/resposta ou ano exigem nova autorização. Testes devem usar páginas fictícias e nunca salvar registros reais.
