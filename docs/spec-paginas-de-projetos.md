# Spec: nome completo e páginas de projetos

## Objetivo
Quem busca "Lissandro Miranda Rocha" deve encontrar o portfólio e páginas próprias de cada projeto.

## Requisitos
1. Home: `<title>`, `h1`, `og:title`, `twitter:title` e JSON-LD `name` usam "Lissandro Miranda Rocha"; "Lissandro Rocha" fica como `alternateName`.
2. O título definido por `script.js` é igual ao do HTML.
3. Cada `content/projetos/<slug>.md` gera `/projetos/<slug>/` com título, descrição e `canonical` próprios, um único `h1`, nome completo visível e JSON-LD.
4. `/projetos/` lista todos os projetos e traz um catálogo com os demais repositórios públicos que têm conteúdo.
5. Os cards de projetos com página própria apontam para ela, também sem JavaScript.
6. Todas as páginas entram no `sitemap.xml`; os links internos existem.
7. Os textos descrevem só o que está no repositório de cada projeto, com o estágio real.

## Fora do escopo
Redesenho, domínio próprio e publicação de artigos.
