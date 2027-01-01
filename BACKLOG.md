# Pendências

Mudanças a incorporar ao Grin. Cada item descreve o comportamento já definido nas telas que o usam e o que falta decidir. Ao implementar um item, tire-o desta lista e anote a mudança no `CHANGELOG.md`.

## Registro no drawer

Anotado em 22/12/2026. O padrão Detalhe, em `docs/patterns.html`, abre o registro num drawer quando a pessoa precisa voltar logo à lista. O Grin tem o registro em página inteira (`.record-page`, desde a 3.38), mas não tem o registro no drawer. Os itens abaixo descrevem o registro no drawer.

### Estrutura

- O drawer do registro tem 860 px de largura (`min(860px, calc(100vw - 24px))`). O drawer de formulário continua com `--size-drawer` (480 px).
- O cabeçalho tem avatar de 52 px, quadrado para empresas e organizações (`.avatar.square`), nome, selos e uma linha de contexto em `--muted-foreground`. O status do registro, quando não é ativo, é um selo do cabeçalho.
- O registro em página inteira usa avatar de 56 px. Falta decidir se os dois usam a mesma medida.
- O cabeçalho não tem resumo. Os números e as datas do item ficam nos blocos, nas abas e no rodapé. O padrão Detalhe ainda descreve um resumo de dois a quatro números e precisa ser atualizado.
- As ações do cabeçalho ficam à direita e usam só ícone (`.btn.ghost.icon`).
  - Verificar o registro inteiro. O botão fica ligado (`aria-pressed="true"`) quando todas as áreas estão verificadas.
  - Mais ações, com menu de 260 px alinhado à direita do botão. O `.menu` tem largura mínima de 220 px.
  - Registro anterior e próximo, com Alt+↑ e Alt+↓.
  - Abrir em página inteira, com o ícone `maximize-2`.
  - Fechar.
- As abas mostram a quantidade de itens, menos a aba Histórico.
- O rodapé mostra em texto a posição do registro na lista. A regra atual diz que o rodapé do modal e do drawer tem só botões. Falta decidir se o registro no drawer é uma exceção ou se a posição vai para o cabeçalho.

### Blocos

- O título do bloco usa `.overline`.
- À direita do título ficam o texto da verificação e o botão de verificar a área (`.btn.ghost.icon.xs`, `aria-pressed`). O texto é "Verificado em dd/mm/aaaa" ou "Nunca verificado", em `--text-xs`. A cor é `--muted-foreground`, `--brand-fg` logo depois de verificar e `--warn-fg` quando a área nunca foi verificada.
- O botão Editar do bloco usa o ícone `pencil` e abre o formulário do bloco.
- As ações que acrescentam itens ao bloco usam `.btn.sm` com ícone e texto e ficam entre o texto da verificação e o botão de verificar.
- Na tela estreita, o cabeçalho do bloco quebra a linha (`flex-wrap: wrap`). O texto da verificação e as ações descem e ficam alinhados à direita.
- O bloco vazio é um quadro de borda tracejada (`1px dashed var(--border-strong)`, `--radius-md`), com 18 px de preenchimento em cima e embaixo e 16 px nos lados e texto em `.9375rem`. O texto e os botões ficam alinhados à esquerda, com 10 px entre eles. A ação do bloco vazio usa `.btn.sm.primary`. O `.empty-state` atual é centralizado e serve para a tela inteira.
- Os valores que são links, como site e e-mail, usam o tamanho de texto dos outros valores.
- A ajuda de um campo usa `.help-button` com o ícone `info` e mostra a dica no hover e no foco. Também existe a forma com o ícone `help-circle`, que abre um popover ao clicar. Falta decidir qual das duas vale para a ajuda de campo.

### Botão ligado

- `.btn[aria-pressed="true"]:hover` mantém o fundo e a cor do estado ligado. Sem essa regra, o hover de `.btn.ghost` troca o fundo do botão ligado.
- Ao ligar, o botão faz uma animação de confirmação. A escala vai a 1,18 e volta a 1, e um anel em `--ok-border` cresce até 8 px e fica transparente, em 600 ms com `--ease-spring`. O texto da verificação aparece com `--dur-slow`. A duração de 600 ms passa da faixa de 140 a 320 ms das regras de movimento e precisa ser revista. Com `prefers-reduced-motion`, nada se move.

### Formulários abertos pelo registro

- Os formulários de acrescentar e de trocar abrem num modal de 480 px.
- O formulário mostra a legenda "* obrigatório" (`.field-hint` com `.required`) antes do primeiro campo. O Grin tem o asterisco (`.required`), mas não documenta a legenda.
- A largura do campo segue a quantidade de caracteres esperada. Os 34 px somam o preenchimento e a borda do campo. As larguras são candidatas a classes utilitárias.

| Nome | Largura | Uso |
|---|---|---|
| xs | `calc(6ch + 34px)` | Siglas, como a moeda |
| sm | `calc(12ch + 34px)` | Ano e números curtos |
| md | `calc(24ch + 34px)` | Valores e listas curtas |
| lg | `calc(40ch + 34px)` | Nomes e cargos |
| full | `100%` | Textos longos |

### Redesenho da tela

- Uma página que troca o HTML da tela inteira a cada mudança (`innerHTML`) recria os elementos, e as transições dos componentes não acontecem. Um utilitário de morph, por exemplo `Grin.morph(elemento, html)`, manteria os elementos que continuam na tela e mudaria só os atributos, os textos e os filhos que mudaram.

## Revisão da documentação e dos exemplos

A revisão de 23/12/2026 entrou na 3.39. Faltam estes itens.

- As notas das releases 3.23, 3.10, 3.4 e 2.20 no GitHub citam ferramentas que usam o Grin. O `CHANGELOG.md` já foi corrigido. A correção das notas usa `gh release edit` e precisa do sim do dono do produto.
- Tour guiado, congelado pelo dono do produto.
  - `components/tour/tour.html` diz "A lista filtra enquanto você digita.". O texto de `docs/components.html` usa "durante a digitação".
  - `docs/components.html` tem "Quer conhecer o básico?" no exemplo de tour, em tom de conversa.
  - A documentação coloca o botão do tour no rodapé da barra lateral. Desde a 3.27, a Ajuda é uma página. Falta decidir onde fica a entrada do tour.
  - O verificador de tom não lê `tour.html` até esses textos mudarem.
