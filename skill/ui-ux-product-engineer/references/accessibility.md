# Checklist de acessibilidade e responsividade

## Semântica e nomes
- Elementos nativos corretos para estrutura e ações.
- Labels associados aos campos.
- Botões com nome acessível e finalidade clara.
- Imagens informativas com texto alternativo adequado; decorativas ignoradas por tecnologias assistivas.
- ARIA apenas quando semântica HTML não for suficiente.

## Teclado e foco
- Todas as ações operáveis por teclado.
- Ordem de foco lógica.
- Indicador de foco visível.
- Dialogs com gestão de foco e fecho apropriado.
- Não depender apenas de hover, cor ou movimento.

## Visual
- Contraste suficiente para texto e controlos.
- Estados não comunicados apenas por cor.
- Zoom e redimensionamento sem perda de conteúdo.
- Alvos de interação confortáveis para o dispositivo.

## Responsividade
Validar, quando possível, larguras desktop, tablet e mobile:
- Navegação e sidebar.
- Tabelas e conteúdo de alta densidade.
- Formulários e botões.
- Dialogs, sheets e menus.
- Overflow horizontal e truncagem.
- Ordem e prioridade do conteúdo.

## Limite de validação
Uma revisão estática do código não substitui testes com teclado, leitor de ecrã ou browser. Declarar claramente o que foi efetivamente verificado.
