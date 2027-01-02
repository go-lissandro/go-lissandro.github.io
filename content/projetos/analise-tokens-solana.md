---
titulo: Análise de tokens na Solana
descricao: Screener em Java e Spring Boot que testa se um score de risco prevê o retorno de tokens na Solana. Por Lissandro Miranda Rocha.
resumo: Screener em Java e Spring Boot que testa se um score de risco prevê o retorno de tokens na Solana.
stack: Java 21, Spring Boot, PostgreSQL, TimescaleDB, Redis, Next.js
codigo: https://github.com/go-lissandro/estudo-sheetcoin
status: Projeto de estudo
ordem: 7
atualizado: 2027-01-01
---
## A pergunta

Um score de risco calculado com dados públicos da blockchain consegue prever o retorno de tokens novos, já descontados os custos? O projeto existe para responder isso com números. Ele não compra nem vende nada: só lê dados e simula.

## O que já funciona

- Recebe eventos da rede, guarda o dado bruto antes de processar e descarta repetidos com Redis
- Consulta preços e metadados em serviços externos, com limite de requisições
- Registra a situação de cada token a cada 5 minutos, em tabelas de série temporal
- Simula posições com ganho, perda e tempo máximo, incluindo os custos no resultado
- Mostra os lançamentos e o relatório num painel em Next.js
