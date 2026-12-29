# Site Monarcar

Loja em HTML, CSS e JavaScript, sem instalação e sem etapa de build. O pedido fecha no WhatsApp.

## Publicar no GitHub Pages

1. Envie todos os arquivos para a raiz do repositório.
2. Em Settings > Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`, e salve.

## Arquivos

- `index.html`: textos e seções
- `style.css`: cores, letras e layout
- `app.js`: banners (`BAN`), mais vendidos (`VEND`), kits (`KITS`), atendimento (`ARVORE`) e carrinho
- `catalogo.js`: 366 produtos, com preço e estoque de 29/12/2026
- `img/`: fotos dos banners e destaques
- `fotos-1/` a `fotos-4/`: fotos dos produtos, com o id do produto no nome

Preço e estoque são fixos no arquivo e não acompanham a loja atual.

A linha `<meta name="robots" content="noindex">` em `index.html` pede que o Google não liste esta versão. Remova quando o site for o oficial.
