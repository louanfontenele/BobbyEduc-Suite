# BobbyEduc Suite

**Reabertura rápida de diários escolares, com gestão local de histórico.**

![Versão](https://img.shields.io/badge/versão-3.9.0-4f46e5) ![Userscript](https://img.shields.io/badge/userscript-JavaScript-f7df1e) ![Armazenamento](https://img.shields.io/badge/dados-locais-16803c) [![Licença de uso](https://img.shields.io/badge/licen%C3%A7a-uso%20gratuito-blue)](LICENSE)

[![Testes](https://github.com/louanfontenele/BobbyEduc-Suite/actions/workflows/configure-updates.yml/badge.svg?branch=main)](https://github.com/louanfontenele/BobbyEduc-Suite/actions/workflows/configure-updates.yml) [![Estrelas no GitHub](https://img.shields.io/github/stars/louanfontenele/BobbyEduc-Suite?style=flat&label=Estrelas)](https://github.com/louanfontenele/BobbyEduc-Suite/stargazers)

**Autor e mantenedor: Louan Fontenele.** Projeto independente, não afiliado ao BobbyEduc, à Prefeitura ou à SEMED. Destinado apenas a operadores autorizados. A ferramenta não concede permissões nem substitui as regras do sistema oficial.

<!-- INSTALL:START -->
[![Instalar BobbyEduc Suite](https://img.shields.io/badge/INSTALAR-BOBBYEDUC%20SUITE-16a34a?style=for-the-badge&logo=javascript&logoColor=white)](https://github.com/louanfontenele/BobbyEduc-Suite/raw/refs/heads/main/dist/bobbyeduc-suite.user.js)

**[Instalar / atualizar userscript](https://github.com/louanfontenele/BobbyEduc-Suite/raw/refs/heads/main/dist/bobbyeduc-suite.user.js)** · [Link Raw alternativo](https://raw.githubusercontent.com/louanfontenele/BobbyEduc-Suite/main/dist/bobbyeduc-suite.user.js) · [Metadados](https://raw.githubusercontent.com/louanfontenele/BobbyEduc-Suite/main/dist/bobbyeduc-suite.meta.js)

Pré-requisito: instale o [Violentmonkey](https://violentmonkey.github.io/) ou [Tampermonkey](https://www.tampermonkey.net/). Clique no botão acima e confirme a instalação no gerenciador. Depois, acesse a página de solicitações de diários do BobbyEduc do seu município com sua conta autorizada.
<!-- INSTALL:END -->

<!-- GREASYFORK:START -->
[![Greasy Fork — perfil do autor](https://img.shields.io/badge/GREASY%20FORK-PERFIL%20DO%20AUTOR-990000?style=for-the-badge)](https://greasyfork.org/pt-BR/users/1380600-louan-fontenele)

O projeto também é distribuído pelo Greasy Fork. Consulte o perfil do autor para localizar a publicação. Use somente um canal de instalação por perfil de navegador.
<!-- GREASYFORK:END -->

## Uso rápido

1. Na página de solicitações de diários, abra o pequeno botão **BobbyEduc Suite**. A lista é carregada e selecionada automaticamente.
2. Confira a data (hoje + 2 dias corridos) e clique em **Reabrir N diários**. Ajuste filtros somente se necessário.
3. Confirme o resumo do lote. O script lê o motivo original, preenche a resposta, salva e verifica o sucesso de cada solicitação.

Opcional: em **Ajustes → Uso diário → Ignorar confirmação de reabertura (modo direto)**, ative a opção e aceite o aviso uma única vez. Depois, o clique em Reabrir ou Testar 1 inicia a operação real sem o popup do lote. A opção é desativada por padrão, persiste no navegador e não é ativada por importação de ajustes. Filas anteriores ainda exigem revisão; as demais verificações de segurança continuam ativas.

A instalação não exige cadastro, chave de API, servidor, dependência de runtime ou configuração de backup. As opções avançadas ficam recolhidas. A reabertura exige autorização explícita e a sessão autenticada do usuário. O popup é obrigatório por padrão, opcional no modo direto e dispensado no modo contínuo previamente ativado.

## Automação contínua (opcional)

Em **Ajustes → Automação contínua**, escolha um intervalo em segundos, minutos ou horas (mínimo de 60 segundos, sem teto configurado; sujeito à capacidade numérica do navegador) e clique em **Ativar automação contínua**. Confirme uma única vez o ano, prazo, resposta e escopo. A primeira verificação acontece depois do intervalo: a página é recarregada, as solicitações identificadas do ano autorizado são carregadas e reabertas sem popup, com o prazo padrão calculado novamente. O próximo intervalo começa ao terminar o ciclo. Não são feitas consultas repetidas ao servidor durante a contagem.

O modo fica desligado por padrão. O intervalo é salvo, mas a autorização pertence à sessão da aba, permanece nos recarregamentos e não é importada de outro perfil. Todas as solicitações identificadas são elegíveis; filtros manuais não restringem o modo. Desative no painel para recuperar o fluxo manual. É necessária uma sessão autenticada e um navegador com Web Locks; abas fechadas, suspensas ou em economia de energia não executam pontualmente. Mudança de ano/ajustes, fila anterior, erro, tentativa incerta ou página incompatível interrompem a automação para revisão. Não contorna login, permissões ou regras do BobbyEduc. Use apenas quando expressamente autorizado pela organização.

## Recursos

| Área | Disponível na 3.9.0 |
|---|---|
| Reabertura | Carregamento ao abrir, seleção padrão, prazo automático, datas rápidas, confirmação compacta, modo direto opcional, automação contínua com recarga programada, teste real de um diário |
| Filtros | Professor, escola, turma, disciplina e período, busca global inclusive por motivos lidos, agrupamento e perfis salvos |
| Respostas | Modelos editáveis, variáveis por diário, regras de sugestão de prazo, aviso opcional de motivo vazio |
| Processamento | Pausa entre registros, parada, fila local para conferência e retomada manual, bloqueio de lote concorrente quando Web Locks está disponível |
| Histórico | Motivos, respostas, IDs, datas, status confirmado/incerto, busca, período, situação, categoria sugerida, observações internas e paginação |
| Indicadores | Contagens locais, professores/escolas, barras por dia, ranking de escolas e professores, categorias heurísticas de motivos, tempo manual estimado, avisos de recorrência por campos da tabela |
| Relatórios | XLSX real, CSV, TXT, Markdown, JSON, HTML; impressão do histórico filtrado com opção de salvar PDF pelo navegador |
| Backup | Arquivo vinculado cumulativo, recuperação de autorização, downloads adicionais em vários formatos ao fim do lote, restauração JSON |
| Ajustes | Tema claro/escuro/sistema, largura, densidade, importação/exportação, atalho Alt+Shift+B, diagnóstico |

## Novidades da 3.6.0

- **Histórico sem limite apertado:** passa do localStorage (cerca de 5 MB) para o IndexedDB, com migração automática, indicador de uso e sincronização entre abas.
- **Avisos da automação contínua:** notificação do navegador, som opcional e título da aba piscando quando a automação para; notificação quando um ciclo reabre diários.
- **Posição do painel:** quatro cantos ou posição livre arrastando o cabeçalho (duplo clique volta ao canto).
- **Ajustes em grupos**, registro de atividades com horário e botão Copiar, textos no plural correto, abas acessíveis por teclado e aviso de novidades após atualizar.
- **Captura anonimizada** em Ajustes → Configurações, diagnóstico e créditos: baixa a estrutura da página com nomes e valores trocados por caracteres genéricos, para criar testes fiéis ao sistema real. Confira o arquivo antes de enviar.

## Interface responsiva

A versão 3.5.0 unifica o visual em uma única folha de estilo com tokens próprios para os temas claro e escuro (contraste AA conferido), abas em controle segmentado, estados de hover e foco consistentes, um só indicador de expansão para todas as seções, cabeçalho escuro integrado ao tema e card de ação em destaque. Em telas muito baixas, o botão de confirmação do popup permanece fixo no rodapé.

A versão 3.4.0 acrescenta ícones SVG internos (sem CDN), espaçamentos e alinhamentos revisados, campos acessíveis, indicadores adaptados a painéis estreitos, melhor organização das ações de histórico, foco e contraste, além de ajustes para toque e janelas de pouca altura. Os testes de viewport abrangem proporções variadas em Chromium; isso não certifica aparelhos físicos nem outros motores de navegador. A disponibilidade do gerenciador de userscripts e do backup continua dependente do navegador.

A versão 3.1.0 usa o viewport visível para adaptar painel, confirmação e rolagem a telas pequenas, paisagem, tablets e monitores grandes. O prazo e as ações rápidas aparecem antes dos filtros opcionais. Controles de toque, foco visível e preferência de movimento reduzido foram considerados. Há testes automatizados em 16 tamanhos de viewport no Chromium, incluindo orientação e redução de altura. Isso não certifica navegadores ou aparelhos físicos: é necessário um gerenciador de userscripts compatível (Safari/iOS e Android dependem do navegador e da extensão), e a estrutura e autenticação do BobbyEduc ainda precisam ser válidas. O backup em arquivo depende das APIs do navegador.

## Compatibilidade

O script está habilitado para **todos os municípios que utilizam subdomínios de `bobbyeduc.com.br`**, na página `/Admin/Diarios/Solicitacoes`, via HTTPS. Não é necessário editar o código para mudar de município. O fluxo foi validado originalmente em Chapadinha; outros municípios precisam ter a mesma estrutura de interface. Se houver divergências, confira o diagnóstico e teste uma solicitação autorizada antes de executar lotes. O script não executa em outras páginas administrativas.

- Waterfox / Firefox: o fluxo de reabertura não requer extensão de arquivos. Para gravar em pasta no Waterfox, a extensão File System Access e seu aplicativo auxiliar podem ser necessários. O usuário confirmou a gravação da versão 2.2.x no Waterfox com esse auxiliar. Revise permissões e políticas da organização.
- Brave: se o seletor não estiver disponível, a opção `brave://flags/#file-system-access-api` pode existir; habilite-a somente quando autorizado. A disponibilidade depende da versão. O usuário confirmou a gravação da versão 2.2.x no Brave.
- Chrome / Edge e derivados: a gravação depende da File System Access API, permissões e contexto HTTPS. O vínculo é recuperado automaticamente. Se for necessário autorizar após fechar todas as abas do site, escolha **Permitir em todas as visitas** no aviso do navegador, quando disponível. Com a permissão concedida, o backup continua sem cliques ou novos avisos. O Brave depende da disponibilidade da API e da opção de permissão persistente. Consulte [Compatibilidade](docs/COMPATIBILIDADE.md).
- Qualquer navegador compatível com userscript: use o histórico interno, exportação manual e, se desejado, downloads cumulativos como alternativa.

Mais informações em [guia de compatibilidade](docs/COMPATIBILIDADE.md).

## Atualização de uma versão anterior

1. Exporte um backup JSON antes de atualizar.
2. Substitua o código do script existente ou instale pelo link Raw configurado. Mantenha somente uma cópia ativa. O nome técnico e namespace originais foram preservados para ajudar o gerenciador a reconhecer a atualização.
3. Atualize a página. O histórico, as preferências básicas e a vinculação anterior usam as mesmas chaves das versões 2.2.x.
4. Faça uma reabertura de teste em uma solicitação que realmente deva ser atendida. O botão de teste realiza uma ação real.

## Distribuição e indicadores públicos

O GitHub é a fonte de distribuição do projeto. A sincronização do Greasy Fork pode ser configurada por webhook de push, sem criar outro GitHub Actions. Os indicadores de testes e estrelas acima são dinâmicos e sujeitos ao cache dos serviços. Os indicadores específicos do Greasy Fork dependem do ID público do script, não do ID do autor. Os dois blocos de instalação são separados para que o gerador de distribuição preserve os links adicionais.

A versão da distribuição GitHub está indicada no cabeçalho do README e nos metadados. Compare com a versão na publicação do Greasy Fork quando houver atualização; os canais podem apresentar atraso de sincronização. Nenhuma telemetria é incorporada ao userscript.

## Publicação e atualizações

A fonte editável fica em `src/` (cabeçalho, CSS, marcação e módulos). O gerador monta tudo em um **arquivo único**, `BobbyEduc.user.js` na raiz e em `dist/`, que é o que os gerenciadores (Violentmonkey, Tampermonkey, Greasemonkey) e o Greasy Fork recebem. **Não edite `BobbyEduc.user.js` nem `dist/` manualmente.**

| Arquivo | Função |
|---|---|
| `src/` | Fonte editável (ver [guia de desenvolvimento](docs/DESENVOLVIMENTO.md)) |
| `BobbyEduc.user.js` | Script gerado e testado, arquivo único |
| `dist/bobbyeduc-suite.user.js` | Script completo para instalar |
| `dist/bobbyeduc-suite.meta.js` | Cabeçalho pequeno para verificar a versão |

### Primeira publicação (para mantenedores e forks)

1. Crie um repositório público chamado `BobbyEduc-Suite` com branch `main`.
2. Envie o conteúdo do ZIP à raiz, inclusive `.github/` e `dist/`.
3. Em **Actions**, execute **Testar e publicar distribuição** na branch principal e marque `publish` apenas se precisar gerar e publicar a distribuição. O workflow valida a fonte e os arquivos antes de publicar. Se o GitHub bloquear o commit, use a alternativa local abaixo.
4. Instale pelo link do README atualizado. Ative a verificação de atualizações no Violentmonkey/Tampermonkey. Para instalações antigas, faça backup JSON e substitua o código existente pelo Raw atualizado, mantendo uma única cópia ativa.

### Próximas versões

Edite somente `src/` e atualize o changelog (os itens da versão atual aparecem no aviso de novidades do painel). O gerador pode incrementar `@version` e sincronizar automaticamente a versão do painel e do README. Gere `dist/` antes de enviar à branch pública:

```bash
python scripts/configure_repo.py louanfontenele/BobbyEduc-Suite --branch main
python scripts/configure_repo.py --check
```

Para uma próxima versão, use `python scripts/configure_repo.py --version 3.4.1` (ou outro número superior). Depois da primeira configuração, `python scripts/configure_repo.py` sem argumentos já preserva as URLs reais e regenera os dois arquivos. Faça commit da fonte, de `dist/`, do README e do changelog juntos após os testes. O gerenciador verifica o `.meta.js` e, quando encontra versão superior, baixa o `.user.js` conforme sua configuração. Não é instantâneo. O único workflow executa os testes automaticamente em pushes para `main` que alterem o userscript, `dist/`, o gerador, os testes, suas dependências ou o próprio workflow. Alterações somente de documentação não acionam testes; não há gatilhos de pull request ou agendamento. Também pode ser executado manualmente em **Testar e publicar distribuição**; a opção `publish` é desmarcada por padrão e a publicação pelo workflow é exclusivamente manual. A atualização automática do userscript depende apenas dos arquivos Raw publicados, não de GitHub Actions. Prefira o fluxo local para manter o commit atômico.

Consulte [Metadados e distribuição](docs/METADADOS.md) para entender cada diretiva e diagnosticar atualizações.

Não altere o nome técnico nem o namespace sem planejar a migração dos usuários. Não publique versões experimentais na branch de distribuição. As URLs de distribuição deste repositório já estão configuradas; só é necessário reconfigurá-las se mudar o repositório ou a branch.

## Privacidade e segurança

- Nenhum pedido de reabertura é salvo sem autorização explícita do usuário: confirmação do popup por padrão, clique no modo direto ou ativação prévia do modo contínuo. Não há API remota própria, telemetria ou bibliotecas de runtime externas.
- O histórico está no IndexedDB do navegador, por origem/perfil (com `localStorage` como alternativa quando o IndexedDB não estiver disponível). A associação de um arquivo de backup também é armazenada em IndexedDB quando a implementação permite. Cada subdomínio possui seu próprio histórico e preferências; não importe backups de um município em outro. O histórico **não é** sincronizado, criptografado nem separado por conta do site; em computador compartilhado, use perfis de navegador distintos.
- Não limpe os dados do site sem exportar backup JSON. Não use repositório, Issues, prints públicos ou sincronização externa para dados de professores/escolas sem autorização.
- Se a confirmação falhar, confira manualmente o estado no BobbyEduc; o script não reenvia automaticamente tentativas incertas.
- A reabertura em várias abas usa Web Locks quando disponível; outras operações de manutenção devem ser feitas em uma única aba. Não misture versões diferentes.

Consulte [SECURITY.md](SECURITY.md) e [guia de desenvolvimento](docs/DESENVOLVIMENTO.md).

## Testes e limites

```bash
python scripts/configure_repo.py
node --check BobbyEduc.user.js
node --test tests/unit.test.cjs
python scripts/configure_repo.py --check
python tests/test_distribution.py
pip install -r requirements-dev.txt
python -m playwright install chromium
python tests/test_flow.py
python tests/test_large_batch.py
python tests/test_backup.py
python tests/test_suite.py
python tests/test_responsive.py
python tests/test_automatic.py
python tests/test_ui35.py
python tests/test_v36.py
python tests/test_recovery.py
python tests/test_autoinclude.py
python tests/test_review.py
python tests/test_position.py
python tests/test_chaos.py 1 40   # cenários aleatórios; use outra faixa de sementes para explorar mais
```

Os testes usam exclusivamente dados e páginas fictícios. Não simulam uma autenticação real nem garantem compatibilidade de futuras versões do BobbyEduc. O monitoramento simples observa somente a tabela aberta. O modo contínuo opcional faz recarga da página no intervalo autorizado e opera a interface oficial; não funciona com o navegador fechado e pode sofrer atrasos em abas suspensas. Regras exibem sugestões, não impõem alterações. A fila permite selecionar registros restantes para uma **nova confirmação**, não retoma cegamente um lote.

Em evolução: indeferimento em lote (aguarda validação de opções reais), armazenamento multi-formato direto em pastas versionadas, PDF nativo, classificação avançada além das heurísticas atuais e suporte a múltiplas contas. Não fazem parte desta versão. O backup adicional multiformato gera downloads separados; o arquivo diretamente vinculado conserva o formato único escolhido.

## Créditos

**Louan Fontenele — autor e mantenedor.** Desenvolvido com assistência de IA. Consulte [CHANGELOG.md](CHANGELOG.md) para as alterações. Ícones: [Lucide](https://lucide.dev), licença ISC ([avisos de terceiros](THIRD_PARTY_NOTICES.md)). Consulte a [Licença de uso do BobbyEduc Suite 1.0](LICENSE). O uso é gratuito, inclusive profissional e comercial interno, em qualquer local; cópias originais podem ser redistribuídas gratuitamente com autoria e licença preservadas. Modificação, venda e comercialização do software exigem autorização prévia e escrita de Louan Fontenele. Código-fonte disponível para consulta, não licenciado como open source.
