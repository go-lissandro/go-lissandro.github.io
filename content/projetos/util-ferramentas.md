---
titulo: Útil Ferramentas
descricao: Plataforma com várias ferramentas online em um só lugar, em Node.js, TypeScript e React. Projeto de Lissandro Miranda Rocha.
resumo: Várias ferramentas online em uma única plataforma, publicada e no ar.
stack: Node.js, Express, TypeScript, React, PostgreSQL, Render
codigo: https://github.com/go-lissandro/util_ferramentas
demo: https://util-ferramentas.onrender.com
status: No ar
ordem: 2
atualizado: 2027-01-01
---
## A ideia

Em vez de publicar cada ferramenta como um site separado, o Útil Ferramentas reúne todas em uma plataforma, com um painel administrativo e um só deploy. As ferramentas gratuitas funcionam sem cadastro.

## Ferramentas

- Conversor entre JSON e Excel
- Gerador de QR Code para link, Pix, Wi-Fi e contato
- Editor de imagens: redimensionar, comprimir e converter
- Calculadora financeira: juros compostos e parcelas
- Rastreador de hábitos
- Encurtador de links com estatísticas

## Como foi construído

Cada ferramenta é uma aplicação React independente dentro do mesmo repositório. Uma API em Node.js com Express serve todas elas e cuida de autenticação, planos de acesso e dados no PostgreSQL. Tudo roda em uma única instância no Render.
