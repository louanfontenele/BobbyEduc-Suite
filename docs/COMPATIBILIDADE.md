# Compatibilidade e solução de problemas

O painel de Histórico > Backup em arquivo > Compatibilidade oferece diagnóstico e links por navegador. Se o seletor de pasta não existir, a reabertura continua funcional.

## Municípios

A instalação é única para os subdomínios do BobbyEduc. O fluxo original foi validado em Chapadinha. Em outro município, confira a tabela e o diagnóstico integrado, e teste uma solicitação autorizada antes de executar lotes. Cada origem possui armazenamento próprio. Vincule backups separadamente e não importe registros de outro município.

## Waterfox / Firefox

A função `showDirectoryPicker` não está normalmente disponível de forma nativa. A [extensão File System Access](https://addons.mozilla.org/pt-BR/firefox/addon/file-system-access/) e o [aplicativo auxiliar](https://github.com/ichaoX/ext-file/releases) são uma solução de terceiros. O erro `No such native application webext.fsa.app` indica que o host auxiliar está ausente ou não registrado. Instale somente se autorizado, reinicie o navegador e escolha a pasta. A extensão pode não persistir o vínculo; revincule caso necessário. Para evitar permissões adicionais, use download cumulativo.

## Brave

Verifique se a API está disponível. Se a opção existir, e sua organização autorizar, abra `brave://flags/#file-system-access-api`, habilite e reinicie. Se não existir, utilize downloads cumulativos. Não desative proteções de forma indiscriminada.

## Chrome, Edge e derivados

Utilize janela normal, site HTTPS e versão atualizada. Escolha pasta exclusiva, confirme autorização e use Atualizar arquivo / autorizar se houver perda de permissão.

## Diagnóstico

No console da página, `typeof window.showDirectoryPicker` informa se a função está exposta, mas não garante que a gravação funcione. O diagnóstico integrado também verifica tabela, seletores básicos e Web Locks, sem salvar diários. O modo de impressão depende da permissão de abrir uma nova janela.

Se a confirmação de sucesso não aparecer ou a estrutura mudar, não force a operação. Confira manualmente e use dados fictícios para relatar problemas.
