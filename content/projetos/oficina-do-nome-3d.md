---
titulo: Oficina do Nome 3D
descricao: Vitrine online de peças personalizadas em impressão 3D, com prévia do nome em tempo real. Projeto de Lissandro Miranda Rocha.
resumo: Vitrine de peças personalizadas em impressão 3D, com prévia do nome em tempo real.
stack: HTML, CSS, JavaScript, OpenSCAD, Cloudflare Workers
codigo: https://github.com/go-lissandro/impressora3d
demo: https://impressora3d.lissandroperf7.workers.dev/
status: No ar
ordem: 3
atualizado: 2027-01-01
---
## A ideia

Quem compra um presente com nome quer ver como ele vai ficar. Na Oficina do Nome 3D, a pessoa digita o nome e vê a peça mudar na hora.

## O que o site faz

- Mostra a prévia do nome em luminária, chaveiro e enfeite de Natal
- Permite escolher o tipo de letra e a cor da peça
- Apresenta o preço de cada modelo e o botão de pedido
- Tem uma área para brindes de empresas com logo

## Como foi construído

O site é uma página leve em HTML, CSS e JavaScript, publicada no Cloudflare Workers. O mesmo repositório guarda modelos 3D paramétricos em OpenSCAD, em que o nome é um parâmetro da peça.
