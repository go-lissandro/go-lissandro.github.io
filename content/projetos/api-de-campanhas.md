---
titulo: API de campanhas
descricao: API para gerenciar campanhas com período, categoria e status, feita com Next.js, Prisma e PostgreSQL. Por Lissandro Miranda Rocha.
resumo: API para gerenciar campanhas com período, categoria e status, feita com Next.js, Prisma e PostgreSQL.
stack: Next.js, TypeScript, Prisma, PostgreSQL, Docker, Jest
codigo: https://github.com/lissandrojs/application-nextjs-campaign
status: Projeto de prática
ordem: 11
atualizado: 2027-01-01
---
## O que ela faz

Gerencia campanhas com nome, categoria, data de início e de fim e status.

## Como foi construída

As rotas de API do Next.js recebem as requisições, e o Prisma cuida do acesso ao PostgreSQL e das migrações. O ambiente sobe com Docker Compose, e há testes automatizados com Jest.
