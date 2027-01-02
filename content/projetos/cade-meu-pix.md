---
titulo: Cadê Meu Pix
descricao: Sistema de cobranças em Python e FastAPI que envia lembretes por WhatsApp e acompanha pagamentos. Projeto de Lissandro Miranda Rocha.
resumo: Sistema de cobranças que envia lembretes por WhatsApp e acompanha cada pagamento.
stack: Python, FastAPI, PostgreSQL, Celery, Redis, Docker, React, TypeScript
codigo: https://github.com/go-lissandro/cade-meu-pix
codigo2: https://github.com/go-lissandro/cade-meu-pix-front
status: Em evolução
ordem: 1
atualizado: 2027-01-01
---
## O problema

Autônomos e pequenos negócios que cobram clientes todo mês costumam fazer isso na mão: planilha, lembrete e mensagem um por um. O Cadê Meu Pix automatiza esse ciclo.

## O que ele faz

- Cadastra clientes e cobranças, isolados por usuário
- Agenda o envio da cobrança e reenvia conforme uma regra configurável
- Envia por WhatsApp e e-mail e registra cada tentativa
- Mostra num painel o que está pendente, pago, vencido ou parcialmente pago

## Como foi construído

A API é em FastAPI, dividida em camadas: endpoints, regras de negócio, acesso a dados e integrações. Os envios não travam a API: o agendador do Celery verifica o que precisa sair, e os workers processam filas separadas para WhatsApp, e-mail, reenvio e status.

O painel web é um projeto à parte, em React e TypeScript, com renovação automática de sessão, calendário de vencimentos e registro de pagamento total ou parcial.
