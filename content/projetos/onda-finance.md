---
titulo: Onda Finance
descricao: Interface de banco digital em React e TypeScript, com painel de saldo, transações e transferências. Por Lissandro Miranda Rocha.
resumo: Interface de banco digital em React e TypeScript, com painel de saldo, transações e transferências.
stack: React, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand, Zod, Vitest
codigo: https://github.com/go-lissandro/testTecnicoProjeto
demo: https://testtecnicoprojeto.onrender.com/dashboard
status: Teste técnico
ordem: 8
atualizado: 2027-01-01
---
## O desafio

Construir o frontend de um banco digital fictício, com login, painel e transferência, usando dados simulados.

## O que ele tem

- Painel com saldo, resumo e lista de transações
- Formulário de transferência validado com React Hook Form e Zod
- Rotas privadas
- Testes do login, das validações e dos formatadores

## Decisões técnicas

O código é organizado por funcionalidade, e não por tipo de arquivo. Os dados do servidor ficam no TanStack Query, e o Zustand guarda só a sessão e o estado da interface. As páginas são carregadas sob demanda.
