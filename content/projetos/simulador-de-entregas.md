---
titulo: Simulador de rotas de entrega
descricao: Simulador em Go que lê rotas e publica a posição de cada entrega em tempo real pelo Apache Kafka. Por Lissandro Miranda Rocha.
resumo: Simulador em Go que lê rotas e publica a posição de cada entrega em tempo real pelo Apache Kafka.
stack: Go, Apache Kafka, Docker
codigo: https://github.com/lissandrojs/simulator-golang
status: Projeto de estudo
ordem: 15
atualizado: 2027-01-01
---
## O que ele faz

Ao receber pelo Kafka o pedido de início de uma rota, o simulador lê as coordenadas do trajeto e publica as posições até o fim da entrega.

## O que pratiquei

Comunicação entre serviços por mensagens e concorrência em Go: cada pedido é processado em uma goroutine. O projeto foi feito na imersão Full Cycle.
