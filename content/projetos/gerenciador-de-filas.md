---
titulo: Gerenciador de filas
descricao: Sistema para consultar filas e acompanhar as desconectadas, com API em NestJS e painel em Next.js. Por Lissandro Miranda Rocha.
resumo: Sistema para consultar filas e acompanhar as desconectadas, com API em NestJS e painel em Next.js.
stack: NestJS, TypeORM, PostgreSQL, Swagger, Next.js, TypeScript
codigo: https://github.com/lissandrojs/test-backend
codigo2: https://github.com/lissandrojs/test-frontend
status: Teste técnico
ordem: 10
atualizado: 2027-01-01
---
## O que ele faz

- Busca filas em um serviço externo
- Registra, lista, atualiza e remove filas desconectadas
- Mostra tudo em uma tabela no painel web
- Exporta os dados em CSV e Excel

## Como foi construído

São dois projetos: a API em NestJS, com TypeORM e PostgreSQL, e o painel em Next.js, que consome essa API.
