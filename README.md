# PAVEX — app pessoal

Código do app de treino PAVEX, publicado por Cloudflare Workers. Repositório: `pavex-beta-pessoal`; branch: `main`; diretório raiz: `/`; Worker: `pavex-beta-pessoal`.

## Acesso e dados

O app não solicita senha. Os registros de treino ficam armazenados localmente no navegador ou aparelho e não são sincronizados com o servidor. A exportação é opcional: use para cópia de segurança ou transferência para outro aparelho. Não inclua backups ou dados pessoais neste repositório.

A cada atualização dos arquivos públicos, altere o nome do cache em `public/sw.js` para que o app instalado receba a nova versão.

Não é necessário configurar o segredo `PAVEX_PASSWORD`.

## Publicação

A configuração do Worker está em `wrangler.jsonc`. O comando de publicação é `npx wrangler deploy`.
