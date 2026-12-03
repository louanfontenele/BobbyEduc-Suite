# Changelog

## 3.9.1 — 2026-12-03

- O rótulo do botão flutuante não quebra mais em duas linhas (fica cortado com reticências se faltar espaço), para a altura e a posição serem sempre as mesmas em qualquer fonte.

## 3.9.0 — 2026-12-03

- Correção: no computador, o botão BobbyEduc Suite às vezes ia parar lá embaixo depois de fechar o painel. Um clique com um leve tremor no cabeçalho era tratado como arrastar e a posição era guardada de um jeito que mudava com o tamanho do painel. Agora só conta como arrastar a partir de 5 px, e a posição livre fica fixa, sem pular ao abrir ou fechar.
- Nova posição Automático (padrão): no celular o botão fica no canto inferior esquerdo, longe do menu do sistema; no computador continua no canto superior direito.
- Quem estava com o canto superior direito passa para Automático; outro canto escolhido é mantido. Posições salvas no formato antigo voltam ao canto padrão.

## 3.8.0 — 2026-11-30

- Correção grave: depois de um Salvar sem resposta, clicar em Carregar sem recarregar a página podia reabrir o mesmo diário duas vezes, porque a tabela na tela ainda era a antiga. Agora a conferência só usa a lista depois de recarregar a página (F5), e só depois de 1 minuto da tentativa.
- Correção: dois pedidos iguais do mesmo diário bloqueavam a lista inteira. Agora só o repetido fica bloqueado (marcado na lista) e o resto é reaberto normalmente; no carregamento seguinte ele é liberado.
- Quando o sistema responde com uma mensagem de erro ao salvar, o script reconhece na hora: mostra a mensagem, fecha o aviso e o formulário, marca como não salva e libera para tentar de novo, sem esperar nem exigir F5.
- Correção: a planilha Excel deixava a coluna Verificação automática fora do filtro.
- Histórico com etiqueta colorida para cada situação; Painel mostra também as não salvas; mensagens de carregamento mostram quantas foram selecionadas.
- Botão flutuante mantém o aviso de novas solicitações do monitoramento.

Para quem mantém o código: novo simulador do BobbyEduc com falhas aleatórias (`tests/chaos_sim.py`) e teste de caos (`tests/test_chaos.py`), com invariantes conferidos em cada cenário e sementes reproduzíveis; `tests/test_review.py` com as correções desta versão.

## 3.7.0 — 2026-11-30

- Novas solicitações que aparecerem durante a reabertura (outros professores pedindo) entram sozinhas no fim do lote, se passarem pelos filtros do lote. Vale também para a automação contínua.
- Opção em Ajustes, Uso diário, para desligar a inclusão automática; o popup de confirmação avisa quando ela está ativa.
- Linhas desmarcadas no início, Testar 1 e um novo pedido de diário já reaberto no mesmo lote nunca entram sozinhos; limite de 200 inclusões por lote.
- Correção: se um novo pedido do mesmo diário aparecia enquanto ele era salvo, o lote parava mesmo com "Solicitação atendida com sucesso". Agora a mensagem do sistema confirma e o novo pedido fica para o próximo lote.
- A notificação da automação contínua conta os diários realmente reabertos no ciclo.

## 3.6.3 — 2026-11-30

- Correção: depois de uma queda de internet durante o Salvar, o diário ficava travado para sempre ("tentativa anterior sem confirmação") e bloqueava o lote inteiro, mesmo descartando a fila.
- Ao carregar a lista, tentativas interrompidas são conferidas sozinhas: se a solicitação saiu da lista, fica registrada como salva; se continua na lista, é liberada para reabrir de novo.
- Correção: o formulário do sistema ficava aberto quando o lote parava antes de salvar, e Carregar solicitações mostrava 0. Agora o formulário é fechado sozinho (sem salvar nada); um formulário com dados digitados nunca é fechado.
- Sem internet entre um diário e outro, o lote espera a conexão voltar (até 10 minutos) em vez de falhar.
- Conferir restantes seleciona só o que ainda falta e encerra a fila quando já não sobra nada.
- Mensagens de interrupção explicam o que foi salvo e o que fazer quando a internet cai.

## 3.6.2 — 2026-11-30

- Correção: o botão flutuante BobbyEduc Suite ficava transparente ao passar o mouse.
- O botão e o painel ficam protegidos contra estilos genéricos da página (opacidade, filtros, fundo) aplicados a qualquer div.

## 3.6.1 — 2026-11-30

- Ícones novos e consistentes (Lucide), embutidos no script, sem downloads: abas, botões, cabeçalho, botão flutuante e confirmação.
- Ícones mais claros para Testar 1 (frasco), Verificar página (lupa), Desvincular, Parar e Automação contínua (cronômetro).

Para quem mantém o código: `scripts/icons.mjs` regenera `src/app/01b-icons.js` a partir do pacote `lucide-static`; licença em `THIRD_PARTY_NOTICES.md`.

## 3.6.0 — 2026-11-30

- Histórico salvo no IndexedDB, sem o limite de cerca de 5 MB do armazenamento antigo; os registros existentes são migrados automaticamente.
- Indicador de espaço usado no Histórico, com aviso a partir de 80%.
- Histórico sincronizado entre abas abertas, sem recarregar.
- Automação contínua avisa quando para ou quando reabre diários: notificação do navegador, som opcional e título da aba piscando.
- Painel pode ficar em qualquer canto ou ser arrastado pelo cabeçalho; duplo clique volta ao canto escolhido.
- Ajustes organizados em grupos: Uso diário, Prazo padrão, Monitoramento e avisos, Aparência e posição.
- Registro de atividades com horário em cada linha, últimas 200 linhas e botão Copiar.
- Textos com plural correto (1 diário, 2 diários) e contagens mais curtas; laranja só para alertas reais.
- Abas navegáveis pelo teclado (setas, Home e End) e marcadas como abas para leitores de tela.
- Captura da estrutura da página com dados pessoais trocados por caracteres genéricos, para testes fiéis ao sistema real.
- Este aviso de novidades aparece uma vez após cada atualização.
- Lista de solicitações mais leve: só é montada quando aberta, e a contagem de reaberturas anteriores usa cache.

Para quem mantém o código: a fonte agora fica em `src/` (módulos legíveis, CSS e marcação separados) e o build gera o mesmo arquivo único `BobbyEduc.user.js` e `dist/`; novos testes unitários em Node (`tests/unit.test.cjs`) e ponta a ponta (`tests/test_v36.py`).

## 3.5.0 — 2026-11-30

- Correção: em telas muito baixas (altura visível abaixo de 260 px, como celular em paisagem com zoom), o botão de confirmar o lote ficava fora da área visível do popup, porque uma regra posterior anulava o rodapé fixo.
- Correção: a aba ativa perdia a cor de destaque ao passar o mouse.
- Correção: na exportação da lista, motivos ainda não lidos eram classificados como "Não informado"; agora aparecem como "Não lido".
- Correção: a variável {dias} exibia "NaN" na prévia quando a data estava vazia.
- Busca do histórico aceita vários termos em qualquer ordem, igual à busca de solicitações.
- Campo do Brave sem manipulador inline (compatível com páginas que bloqueiam scripts inline via CSP).
- Folha de estilo reescrita em camada única: tokens claro/escuro com contraste AA, abas segmentadas, hover/foco consistentes, indicador de expansão único, cabeçalho integrado ao tema escuro, card de ação, aviso do popup e log com fonte monoespaçada. Estilos inline removidos da marcação.
- Novo teste de regressão `tests/test_ui35.py`.

## 3.4.0 — 2026-11-28

- Ícones SVG internos e acessíveis para navegação, ações principais, backup, confirmação e ajustes, sem bibliotecas externas.
- Correções de espaçamento, quebra de texto, campos, paginação, indicadores do dashboard, toque e foco; melhor adaptação a painéis estreitos e janelas de pouca altura.
- Progresso acessível e contador automático sem anúncios repetidos a cada segundo.
- Testes ampliados de responsividade e dos componentes de interface; mantido o workflow único.

## 3.3.1 — 2026-11-27

- Reutiliza a autorização de escrita já concedida, sem chamar requestPermission desnecessariamente.
- Retoma gravações pendentes quando a permissão volta, ao receber novos registros ou retornar à aba, sem abrir pedidos de acesso em segundo plano.
- Botão e status distinguem atualização de arquivo de autorização; instruções para permissão persistente em navegadores compatíveis.
- Testes simulados de restauração do vínculo e recuperação automática de acesso.

## 3.3.0 — 2026-11-27

- Automação contínua opcional com recarga da página e reabertura das solicitações identificadas, com autorização explícita por sessão de aba.
- Intervalos configuráveis em segundos, minutos ou horas; mínimo de 60 segundos entre ciclos e sem teto definido na interface.
- Contagem regressiva, parada manual, trava entre abas, revisão obrigatória de filas anteriores e interrupção em erros ou mudanças de ano e ajustes.
- Testes de recarga real em página fictícia, sem acesso ao BobbyEduc.

## 3.2.0 — 2026-11-27

- Modo direto opcional nos ajustes, com aviso ao ativar e indicação visível no painel; desativado por padrão.
- Revisão de filas anteriores, validações e proteção contra tentativas incertas mantidas; importação de configurações não habilita o modo direto.
- Licença própria de uso gratuito, com restrições à modificação e comercialização, atribuída a Louan Fontenele.

## 3.1.0 — 2026-11-27

- Painel e confirmação adaptados ao viewport visível, áreas seguras, redimensionamento e orientação.
- Ação rápida e prazo acima dos filtros; abas adaptáveis e textos longos quebram linha.
- Alvos de toque maiores, foco visível, estados acessíveis das abas e movimento reduzido.
- Testes de responsividade em 16 tamanhos, com página fictícia e emulação Chromium, incorporados ao workflow existente.
- Preservados histórico, configurações, backup e motor de reabertura.

## 3.0.2 — 2026-11-27

- Mensagens específicas para lista vazia, filtros sem correspondência e seleção vazia.
- Progresso e comandos de processamento visíveis apenas durante operações compatíveis; pausa restrita à reabertura em lote.
- Workflow único com testes automáticos apenas em alterações técnicas na branch principal e publicação manual opcional.

## 3.0.1 — 2026-11-27

- Escopo ampliado para os subdomínios do BobbyEduc, mantendo a página de solicitações e a validação de caminho.
- Identidade legada, chaves de histórico, permissões e fluxo de reabertura preservados.
- Documentação de compatibilidade entre municípios e distribuição atualizada.

## 3.0.0 — 2026-11-27

- Distribuição GitHub com arquivos `.user.js` e `.meta.js` separados, geração sincronizada e URLs configuradas pelo repositório real.

- Carregamento automático ao expandir o painel; lista, edição de resposta e exportação recolhidas por padrão.
- Mantidos os defaults de seleção e prazo de dois dias corridos e a confirmação compacta.
- Dashboard local, histórico paginado, anotações internas, classificação heurística de motivos, filtros por situação/período/categoria e impressão via navegador.
- Modelos com variáveis, perfis de filtros, regras de sugestão, avisos de reaberturas anteriores e motivo vazio opcional.
- Pausa, fila persistente e revisão manual de restantes; bloqueio de reenvio de ID com resultado incerto.
- Web Locks quando disponível, tema de sistema, largura, densidade, atalho, diagnóstico e ajustes exportáveis.
- Monitoramento opcional da tabela visível e downloads cumulativos adicionais por formato.
- Preservadas as chaves de histórico e backup da série 2.x. Metadados de autor e ferramentas de publicação no GitHub.

## 2.2.1

Diagnóstico e ajuda de compatibilidade por navegador, incluindo o aplicativo auxiliar do Waterfox.

## 2.2.0

Backup cumulativo em arquivo, restauração JSON e persistência do vínculo quando suportada.

## 2.1.0

Filtros em acordeão, seleção padrão, prazo hoje + 2 e confirmação adequada a grandes lotes.

## 2.0.0 / 2.0.1

Filtros múltiplos, leitura de motivos, histórico, seis exportações e lançador compacto.
