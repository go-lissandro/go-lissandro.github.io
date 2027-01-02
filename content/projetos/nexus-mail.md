---
titulo: Nexus Mail
descricao: Cliente de e-mail em React com resumo de conversas e sugestões de resposta geradas por IA. Por Lissandro Miranda Rocha.
resumo: Cliente de e-mail em React com resumo de conversas e sugestões de resposta geradas por IA.
stack: React, JavaScript, Vite, IA generativa
codigo: https://github.com/lissandrojs/testFrontEnd
status: Teste técnico
ordem: 9
atualizado: 2027-01-01
---
## O que ele faz

- Organiza as mensagens em pastas e submenus
- Abre um painel lateral com os participantes e um resumo da conversa gerado por IA
- Sugere três respostas: formal, casual e breve
- Permite usar, copiar ou editar a sugestão num rascunho

## Como foi construído

Todo o acesso aos dados passa por um único serviço, então dá para trocar a API sem mexer nas telas. Sessão, idioma e avisos ficam em contextos do React.
