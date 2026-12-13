# LUMIÈRE SKINCARE

E-commerce demonstrativo de uma marca fictícia de cosméticos (skin care, corpo e cabelo), criado como projeto de portfólio de desenvolvimento front-end.

> **Aviso:** este é um projeto de estudo. A marca, os produtos e os preços são fictícios. Não há vendas reais, pagamentos nem entregas: o checkout e o rastreamento são apenas simulações.

🔗 **Site online:** https://sousathali.github.io/lumiere-skincare/ *(disponível depois de ativar o GitHub Pages)*

## Páginas

| Página | Arquivo | O que tem |
|---|---|---|
| Home | `index.html` | Banner principal, cards de categoria, produtos em destaque, texto institucional e newsletter |
| Produtos | `produtos.html` | Catálogo das 3 categorias na mesma página, com busca, filtros e ordenação |
| Sacola | `carrinho.html` | Carrinho, checkout demonstrativo e rastreamento de pedido simulado |

## Funcionalidades

- **Carrinho** com adicionar, remover e alterar quantidades, subtotal e total calculados automaticamente, e contador no cabeçalho.
- **Persistência** do carrinho e dos favoritos no `LocalStorage`, mantidos ao atualizar a página ou navegar entre elas.
- **Catálogo** com 18 produtos (6 por categoria). O menu filtra por categoria pela URL (`produtos.html?cat=skincare`, `corpo` ou `cabelo`).
- **Busca, filtro de preço e ordenação** por novidades, menor preço e maior preço.
- **Favoritos**, com filtro "Só favoritos".
- **Janela "Ver produto"** (`<dialog>`) com foto ampliada e botão de adicionar à sacola.
- **Newsletter** com validação de e-mail.
- **Checkout demonstrativo** com validação de nome, e-mail, CEP, endereço, número, cidade e estado, e confirmação simulada do pedido.
- **Rastreamento simulado:** use os códigos `LUM1001` a `LUM1005` para ver cada etapa (recebido, em preparação, enviado, em trânsito e entregue). Os pedidos fictícios feitos no checkout geram códigos, mas só os cinco de teste têm status.
- **Layout responsivo** para desktop, tablet e celular, com menu mobile.
- Respeita `prefers-reduced-motion` e tem foco visível para navegação por teclado.

## Tecnologias

- HTML5 semântico
- CSS3 (Grid, Flexbox, variáveis CSS e media queries)
- JavaScript puro (Vanilla JS), sem frameworks nem bibliotecas
- Fonte [Cantarell](https://fonts.google.com/specimen/Cantarell), via Google Fonts

## Estrutura do projeto

```
lumiere-skincare/
├── index.html
├── produtos.html
├── carrinho.html
├── css/
│   ├── style.css       # base, cabeçalho, rodapé, home e componentes
│   ├── produtos.css    # catálogo e filtros
│   └── carrinho.css    # sacola, checkout e rastreamento
├── js/
│   ├── main.js         # dados dos produtos, carrinho, favoritos, cabeçalho/rodapé e cards
│   ├── produtos.js     # filtros, busca e ordenação
│   └── carrinho.js     # sacola, checkout e rastreamento
└── assets/
    └── images/         # banners e fotos dos produtos
```

O cabeçalho e o rodapé são montados por JavaScript a partir do `main.js`, então ficam iguais em todas as páginas.

## Como rodar localmente

1. Baixe ou clone o repositório.
2. Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code (botão direito no `index.html` > *Open with Live Server*).

Não é preciso instalar nada. A fonte vem do Google Fonts, então é necessário estar conectada à internet para vê-la.

## Como editar

- **Produtos, nomes, descrições e preços:** lista `PRODUCTS` no início do `js/main.js`.
- **Imagens:** ficam em `assets/images/`. Para trocar a foto de um produto, ajuste o campo `img` dele em `PRODUCTS`.
- **Cores e fonte:** variáveis no início do `css/style.css` (`:root`).

## Autoria

Desenvolvido por **Thalita** ([@SousaThali](https://github.com/SousaThali)) como parte do portfólio de desenvolvimento front-end.
