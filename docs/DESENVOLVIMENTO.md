# Desenvolvimento

## Arquivos

- `src/`: fonte editável.
  - `src/header.user.js`: bloco de metadados do userscript.
  - `src/ui/style.css` e `src/ui/markup.html`: estilo e marcação do painel (`{{VERSION}}` é preenchido no build). Não use crase nem `${` nesses arquivos.
  - `src/app/*.js`: módulos concatenados em ordem alfabética dentro de uma única função (mesmo escopo). `00-lib.js` contém só funções puras, sem DOM, testadas em Node.
- `BobbyEduc.user.js` e `dist/`: gerados. Não edite à mão; continuam sendo um arquivo único para Violentmonkey, Tampermonkey, Greasemonkey e Greasy Fork.
- `scripts/configure_repo.py`: monta o userscript a partir de `src/`, embute as notas da versão atual do `CHANGELOG.md` (aviso de novidades), configura URLs públicas e gera `dist/bobbyeduc-suite.user.js` e `dist/bobbyeduc-suite.meta.js`.
- `tests/`: `unit.test.cjs` (Node, funções puras) e testes de regressão com HTML fictício, localStorage/Web Locks/handle de arquivos simulados. Não contém dados do sistema real.

Ícones: `src/app/01b-icons.js` é gerado com `npm i --no-save lucide-static && node scripts/icons.mjs` (mapa de nomes no próprio script). Licença em `THIRD_PARTY_NOTICES.md`.

Teste de caos: `tests/chaos_sim.py` simula o BobbyEduc (dois modais, data liberada após a situação, tabela redesenhada, avisos SweetAlert) com falhas sorteadas por semente: Salvar perdido, salvo sem resposta, erro do sistema, lentidão, novos pedidos, pedidos repetidos, F5, Parar, Pausar e queda de internet. `tests/test_chaos.py PRIMEIRA QTD` roda os cenários, simula a recuperação do operador e confere os invariantes (nada salvo duas vezes, nada excluído salvo, valores corretos, tudo concluído, histórico coerente, nenhum formulário aberto). Uma falha informa a semente para reproduzir. As esperas do script só são aceleradas (`window.__beTimeScale`) no domínio fictício dos testes.

Fluxo: edite `src/`, rode `python scripts/configure_repo.py`, depois `node --test tests/unit.test.cjs` e os `tests/test_*.py`.
- `.github/workflows/`: um único workflow de testes, acionado por alterações técnicas em `main` ou manualmente, com publicação manual opcional. Não é necessário executar Actions para distribuir uma atualização já gerada e publicada.

## Arquitetura

O script isola a interface em Shadow DOM. O histórico fica no IndexedDB (`bobbyeduc-suite-history`), com o localStorage como alternativa quando o IndexedDB não está disponível; registros legados do localStorage são mesclados e liberados na leitura, e as abas se avisam por BroadcastChannel. Toda gravação do histórico é aguardada antes do clique em Salvar. O adaptador de DOM localiza a tabela e formulários pelos rótulos/prefixos conhecidos; o motor de processamento valida campos, confirma a ação e verifica a remoção da lista. Nunca usa chamadas diretas à API do sistema. A camada de exportação gera XLSX sem dependências (ZIP + Office Open XML), CSV com proteção contra fórmulas, JSON, TXT, MD e HTML. O painel de gestão usa o mesmo histórico local.

A fila guarda o ano, data, modelo e chaves de registros restantes. A identidade de linha é composta pelos cinco campos da tabela normalizados, não um ID persistente de diário. Se houver duplicidade exata, o lote bloqueia. O ID de solicitação é descoberto ao abrir o formulário. A retomada confere o ano, presença na tabela e tentativas incertas, e exige nova confirmação.

## Release

Valide localmente, use dados fictícios, atualize o changelog e incremente a versão com `python scripts/configure_repo.py --version X.Y.Z` (substitua X.Y.Z por uma versão superior). Gere os arquivos com `python scripts/configure_repo.py`, confira com `--check` e faça commit da fonte e de `dist/` juntos. Após revisão, publique no mesmo caminho e branch das URLs de update. Caso precise reverter código já distribuído, publique a correção com versão superior (não apenas reduza o número).

Antes de ampliar domínios, opções de situação ou datas, teste os seletores e campos reais com autorização. Não invente códigos de indeferimento. O modo direto, opcional e desativado por padrão, dispensa somente o popup comum; mantenha validações, revisão de filas anteriores e demais proteções. Em PRs, preserve o fluxo diário com poucos cliques.

O modo contínuo usa sessionStorage para o token da aba e localStorage para a fase compartilhada por origem. A trava de escrita existente serializa recarga e consumo do ticket de recarga; não há chamadas diretas à API. O intervalo começa após o ciclo, e alterações de prazo/resposta ou ano exigem nova autorização. Testes devem usar páginas fictícias e nunca salvar registros reais.
