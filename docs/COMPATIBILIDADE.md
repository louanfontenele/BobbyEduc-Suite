# Compatibilidade e solução de problemas

O painel de Histórico > Backup em arquivo > Compatibilidade oferece diagnóstico e links por navegador. Se o seletor de pasta não existir, a reabertura continua funcional.

## Municípios

A instalação é única para os subdomínios do BobbyEduc. O fluxo original foi validado em Chapadinha. Em outro município, confira a tabela e o diagnóstico integrado, e teste uma solicitação autorizada antes de executar lotes. Cada origem possui armazenamento próprio. Vincule backups separadamente e não importe registros de outro município.

## Waterfox / Firefox

A função `showDirectoryPicker` não está normalmente disponível de forma nativa. A [extensão File System Access](https://addons.mozilla.org/pt-BR/firefox/addon/file-system-access/) e o [aplicativo auxiliar](https://github.com/ichaoX/ext-file/releases) são uma solução de terceiros. O erro `No such native application webext.fsa.app` indica que o host auxiliar está ausente ou não registrado. Instale somente se autorizado, reinicie o navegador e escolha a pasta. A extensão pode não persistir o vínculo; revincule caso necessário. Para evitar permissões adicionais, use download cumulativo.

## Brave

Verifique se a API está disponível. Se a opção existir, e sua organização autorizar, abra `brave://flags/#file-system-access-api`, habilite e reinicie. Se não existir, utilize downloads cumulativos. Se o aviso de recuperação oferecer **Permitir em todas as visitas**, use essa opção para manter o acesso. A disponibilidade da permissão persistente no Brave depende da versão e configuração. Não desative proteções de forma indiscriminada.

## Chrome, Edge e derivados

Utilize janela normal, site HTTPS e versão atualizada. Escolha pasta exclusiva e confirme a autorização. O Chrome oferece permissão persistente desde a versão 122: após fechar todas as abas do site e voltar, se o acesso exigir confirmação, use **Autorizar acesso ao arquivo** e selecione **Permitir em todas as visitas**. Veja a [documentação oficial](https://developer.chrome.com/blog/persistent-permissions-for-the-file-system-access-api). Se o acesso estiver concedido, o script usa o vínculo existente e grava automaticamente. Não é necessário autorizar a cada sessão. A opção pode não estar disponível em todos os navegadores ou perfis; revogação, limpeza de dados ou políticas administrativas podem exigir autorização novamente. O script não solicita permissões em segundo plano e não pode concedê-las por conta própria.

## Interface e telas pequenas

O painel se adapta ao viewport visível e ao espaço disponível, com ícones internos, controles de toque, foco visível e rolagem. O modo compacto e a largura configurável continuam disponíveis. Testes automatizados em Chromium usam páginas fictícias, não equivalem à certificação de Android, iOS, macOS, Linux ou Windows reais. Safari/iOS dependem de um gerenciador de userscripts compatível e não necessariamente oferecem a gravação direta em pasta.

## Diagnóstico

No console da página, `typeof window.showDirectoryPicker` informa se a função está exposta, mas não garante que a gravação funcione. O diagnóstico integrado também verifica tabela, seletores básicos e Web Locks, sem salvar diários. O modo de impressão depende da permissão de abrir uma nova janela.

Se a confirmação de sucesso não aparecer ou a estrutura mudar, não force a operação. Confira manualmente e use dados fictícios para relatar problemas.
