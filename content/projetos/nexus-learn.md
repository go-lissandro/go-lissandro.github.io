---
titulo: NexusLearn
descricao: Plataforma de estudo gamificada com XP, níveis e ranking, em FastAPI e React. Projeto de Lissandro Miranda Rocha.
resumo: Plataforma de estudo gamificada, com XP, níveis, ranking e painel administrativo.
stack: Python, FastAPI, SQLAlchemy, PostgreSQL, React, Tailwind CSS, Docker
codigo: https://github.com/go-lissandro/nexus_learn
status: Em desenvolvimento
ordem: 4
atualizado: 2027-01-01
---
## A ideia

Usar mecânicas de jogo, como pontos de experiência, níveis e ranking, para manter o ritmo de estudo.

## O que já funciona

- Cadastro, login e controle de sessões
- XP, nível e ranking dos alunos
- Painel administrativo de usuários e sessões

## O que está em construção

O painel do aluno e as telas de cursos, aulas, medalhas e desafios. Os modelos de dados já existem.

## Um detalhe técnico

Um token JWT normalmente vale até expirar. Aqui o administrador consegue revogar uma sessão na hora, mesmo com o token ainda válido. O backend é testado contra um PostgreSQL real, não contra um banco simulado.
