---
titulo: API em Go com Fiber
descricao: API REST em Go com Fiber, GORM, PostgreSQL, JWT e Docker. Projeto de estudo de Lissandro Miranda Rocha.
resumo: API REST em Go com autenticação JWT, controle de acesso e Docker.
stack: Go, Fiber, GORM, PostgreSQL, JWT, Docker
codigo: https://github.com/go-lissandro/baseApi
status: Projeto de estudo
ordem: 5.5
atualizado: 2027-01-01
---
## Objetivo

Construir em Go uma base de API pequena e organizada, para praticar a linguagem.

## O que ela tem

- Cadastro de usuários e login com JWT
- Rotas restritas a administradores
- Cadastro de clientes
- Testes de rotas e do middleware de autenticação
- Banco e API sobem juntos com Docker Compose

## Organização

Os controllers recebem as requisições, os services concentram as regras e os repositories falam com o banco por meio do GORM.
