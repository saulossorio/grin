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

Anotado em 23/12/2026, de uma revisão só de leitura da versão 3.38. O código está certo: `dist/` bate com as fontes, os três verificadores passam e toda função, evento e classe citados existem. Os 39 itens abaixo são textos que quebram regras do próprio Grin (tom, partes obrigatórias, nomes proibidos) ou que ficaram velhos. Classe A: só texto, sem decisão; B: precisa do dono do produto; C: conferir antes. Os números de linha são os da 3.38. Antes de corrigir, o dono do produto diz se a correção é feita por um agente ou fica para a rodada de refinamento dele.

**Por que o tom escapou:** sem argumentos, `tools/check-tone.cjs` só lê `components/*/*.js` e `examples/*.html`; não lê `docs/*.html`, `index.html` nem os exemplos `components/*/*.html`, embora o `AGENTS.md` aplique a regra de tom também aos exemplos.

### Nomes e fatos velhos

- **G01 (A).** `CHANGELOG.md:84` (3.23), `:136` (3.10), `:159` (3.4) e `:325` (2.20) citam ferramentas que usam o Grin, o que o `AGENTS.md` proíbe. Apagar as orações que as citam; em `:325`, deixar "Correções e acréscimos.". As notas das releases dessas versões no GitHub repetem o texto (`AGENTS.md:88`): corrigir com `gh release edit`, com o sim do dono do produto.
- **G02 (A).** `docs/installation.html:211` usa o nome de uma ferramenta como exemplo de versão. Trocar por "Agenda 1.2", o exemplo dos outros trechos.
- **G03 (A).** O snippet que aplica as preferências antes da pintura tem `if(localStorage.getItem('grin-density')==='compact')r.dataset.density='compact';`. Desde a 3.0 a compacta é o padrão e `theme.js:87` só aplica a confortável: quem salvou "confortável" vê a compacta na primeira pintura e depois um salto. Trocar por `if(localStorage.getItem('grin-density')==='comfortable')r.dataset.density='comfortable';` nas 12 cópias: `index.html:9`, `README.md:24`, `docs/{accessibility,foundations,components,patterns}.html:9`, `docs/installation.html:9`, `:69` e `:86`, `examples/{form,tutorial,dashboard}.html:9`. As ferramentas que copiaram o snippet precisam da mesma correção.
- **G04 (A).** `docs/components.html:516` diz "As três partes são obrigatórias … nesta ordem: Ajuda, tema, Aparência" e descreve o painel Ajuda, que virou página na 3.27; contradiz `:514`, `installation.html:214`, o CHANGELOG da 3.11 e `AGENTS.md:86`. Texto novo: "O botão de tema é opcional; o painel Aparência e a Ajuda são obrigatórios em toda ferramenta e ficam no rodapé da barra lateral, em todas as telas, nesta ordem: tema, Aparência, Ajuda. A assinatura da ferramenta fica só na seção Sobre da página de Ajuda." Manter a frase do `.app-footer`; apagar "O painel Ajuda tem…" e "Escolher um item fecha o painel."
- **G05 (A).** `docs/components.html:53`: o link do índice diz "Aparência e assinatura", e a seção (`:505`) se chama "Aparência, tema e Ajuda". Igualar o link ao título.
- **G06 (A).** `docs/installation.html:213`: "O botão fica na barra superior ou no rodapé da barra lateral." Não há barra superior (`:210`, `AGENTS.md:86`, 3.10). Texto novo: "O botão fica no rodapé da barra lateral, antes do botão Aparência."
- **G07 (A).** `docs/installation.html:260` (passo 5 da migração) põe o tema como obrigatório, a assinatura na tela inicial e esquece a Ajuda. Texto novo: "Barra lateral do Grin, versão no logo, painel Aparência e Ajuda no rodapé da barra lateral em todas as telas, e assinatura só na seção Sobre da página de Ajuda".
- **G08 (A).** `docs/patterns.html:105`: "A assinatura da ferramenta fica no painel Ajuda, não na tela." Texto novo: "…fica só na seção Sobre da página de Ajuda, não na tela inicial." O mesmo comentário velho está em `components/start/start.css:3`.
- **G27 (A).** `index.html:31` ("35 componentes") e `README.md:13`: o número é da 2.14. Hoje são 40 seções de componente em `docs/components.html`; a lista do README não tem campo de data, campo com máscara, filtro por campo, indicador de saúde, tela de opções, registro em página inteira, Aparência e Ajuda.
- **G28 (A).** `README.md:10`: "densidades confortável (44 px, padrão) e compacta (36 px)". Texto novo: "compacta (32 px, padrão) e confortável (44 px)" (`variables.css:131-133`, 3.0).
- **G29 (A).** `README.md:37`: a linha da tabela de atributos fala de `data-density="compact"` com 36 px. Texto novo: "`data-density=\"comfortable\"` | Controles de 44 px, texto de 16 px e linha de 48 px" (como em `installation.html:162`).
- **G30 (A).** `README.md:85` ("Conferir antes de publicar") não roda o verificador de tom, que o `AGENTS.md:76` chama de regra dura: `node tools/check-contrast.mjs && node tools/check-markup.mjs && node tools/check-tone.cjs`. Em `README.md:15` ("Verificações"), acrescentar "tom dos textos de interface".
- **G31 (A).** `README.md:65` e `installation.html:284`: a linha de `scripts/` não tem `view.js` nem `cache.js`. `README.md:67-68` e `installation.html:286-287`: as linhas de `tools/` e `dist/` não têm `check-tone.cjs`.
- **G32 (A).** `docs/foundations.html:132`: "760 px: A barra lateral vira uma faixa no topo". Desde a 2.2 ela vira um drawer (`sidebar.js:5`, `sidebar.css:122-133`). Texto novo: "A barra lateral vira um drawer aberto pelo botão de menu; margens de 16 px."
- **G33 (A).** `docs/foundations.html:38`: "funciona nos três temas"; são quatro. `:36`: "O atributo `data-theme`"; o alto contraste usa `data-contrast`. Textos novos: "nos quatro temas" e "Os atributos `data-theme` e `data-contrast`."
- **G35 (A, baixa).** `docs/installation.html:136-151`, tabela de comportamentos: faltam `scripts/animations.js`, `scripts/cache.js` (Limpar cache é obrigatório), `table/table.js`, `table/cells.js`, `datefield.js`, `mask.js` e `filter.js`.
- **G36 (A, baixa).** `components/appearance/appearance.html:2` põe o botão de tema entre as partes obrigatórias (opcional desde a 3.11). `components/button/button.css:2` diz "Sizes: xs, default, lg", mas `.btn.sm` existe (`:26`).

### Tom dos textos de exemplo

- **G09 (textos A; premissa da seção B).** `docs/patterns.html:178-192`, padrão de mensagem de erro: a introdução diz "A mensagem diz o que aconteceu e o que fazer"; `:182` "Informe o nome da pessoa."; `:187` "Use o e-mail corporativo. gmail.com é um provedor pessoal."; `:192` "Seus dados continuam no formulário. Tente de novo em instantes."; e `:143`, no exemplo "Faça": "Use o e-mail da empresa." Contradizem Escrita (`:312` e `:321`) e o `AGENTS.md:64`. Textos que já passam no verificador: `examples/form.html:114` e `:119` ("Falta o nome da pessoa." e "gmail.com é um provedor pessoal. O convite vale com o e-mail corporativo.") e `components.html:257` ("Os dados continuam no formulário. Tentar de novo repete o envio.", com o botão Tentar de novo). Mudar a premissa ("o que fazer" e os chips "O que fazer") é decisão do dono do produto.
- **G10 (A).** `index.html:105` "Use o e-mail da empresa."; `docs/components.html:98` e `components/input/input.html:7` "Use o e-mail corporativo…"; `input.html:3` tem o comentário "Message format: what happened, why, what to do." Usar o texto de `examples/form.html:119`.
- **G11 (A).** `docs/components.html:256` e `components/alert/alert.html:4`: "Complete o e-mail ou siga mesmo assim." Apagar a frase.
- **G12 (A).** `docs/components.html:464` e `components/empty-state/empty-state.html:5`: "Tire um filtro ou procure por outro nome." Apagar o `<p>`: o padrão "Vazio por filtro" só oferece Limpar filtros.
- **G13 (A).** `index.html:194`: "Procure por outro nome ou e-mail." Texto novo: "A busca aceita nome, e-mail ou empresa." (como em `examples/dashboard.html:137`).
- **G14 (A).** Títulos de etapa no imperativo: `docs/components.html:567` "Corrija as pendências"; `components/steps/steps.html:4-6` "Escolha a planilha", "Confira as colunas" (com "Diga qual coluna é o nome e qual é o e-mail.") e "Corrija as pendências". Usar substantivos, como em `:565-566` ("Planilha", "Colunas", "Pendências"), e copiar o exemplo da documentação para `steps.html`.
- **G15 (A).** `components/dialog/dialog.html:5`: "Você pode desfazer por 30 dias na Lixeira." Texto novo: "A Lixeira guarda a exclusão por 30 dias." (como em `components.html:430`).
- **G16 (A).** `components/dropzone/dropzone.html:4`: "Arraste um arquivo CSV ou XLSX para cá", com um "ou" solto que saiu na 3.4. Copiar o exemplo de `components.html:816` ("Arquivo CSV ou XLSX" / "Solto nesta área ou escolhido no computador.", com `.dropzone-actions`).
- **G17 (A).** `components/prose/prose.html:4` e seguintes: "Você precisa…", "Confira se…", "Use ⌘K…", "Abra", "Clique em…". Copiar o exemplo reescrito de `components.html:545-550`.
- **G18 (A).** `components/sidebar/sidebar.html:22`: `aria-label="Você está em"`. Trocar por "Trilha de navegação" (3.2; os exemplos usam esse).
- **G19 (A).** `examples/form.html:49`: "Corrija os campos marcados e tente de novo." Apagar: o título em `:146` já diz "N campos precisam de correção."
- **G20 (A).** `examples/tutorial.html:73`: "Exporte a lista do seu evento anterior e use como modelo…": reescrever impessoal ou apagar. `:93`: "o arquivo no seu computador fica como estava" vira "o arquivo original fica como estava".
- **G21 (A).** `examples/landing.html:80`: "Três passos, todos no seu computador." Texto novo: "Três passos, todos no próprio computador."
- **G22 (A).** `docs/components.html:113`: "Dado que falta. O cálculo usa a média do setor até ele ser preenchido." `patterns.html:326` proíbe explicar o cálculo: deixar só "Dado que falta."
- **G23 (B).** `docs/components.html:713`: a opção "Estimada pela ferramenta" é exatamente o que `check-tone.cjs:51` recusa. O dono do produto escolhe o rótulo novo.
- **G25 (B, tours congelados pelo dono do produto).** `components/tour/tour.html:7`: "A lista filtra enquanto você digita." vira "durante a digitação" (como em `components.html:38`). `docs/components.html:37`: "Quer conhecer o básico?" é tom de conversa.

### Verificador de tom

- **G24 (B: é o verificador da regra dura, copiado em cada ferramenta).** `tools/check-tone.cjs:40` (igual a `dist/check-tone.cjs`), regra 1: `(^|[>'"\`]\s*|[.!?:;]\s+)(VERBOS)`. Os nós de texto vêm de `>([^<>{}]+)<` (`:55`), e um nó que começa com espaço (por exemplo `</span> Exporte…`) nunca casa com `^`. Correção: `(^|` vira `(^\s*|`; com ela, o próprio Grin falha em G19 e G20. O verificador também não pega "seu computador", "seu evento" nem os verbos "Complete", "Tire" e "siga". Levar o alcance padrão para `docs/`, `index.html` e os exemplos de componente faz parte da mesma decisão. Se aprovado, o `check-tone.cjs` novo vai para `dist/` e cada ferramenta copia o arquivo na atualização seguinte.

### Partes obrigatórias nos exemplos

- **G26 (A; B para o botão do tour).** O rodapé da barra lateral em `components/sidebar/sidebar.html` (desde `:14`) tem "Tour guiado", tema, Aparência e conta, sem Ajuda; a demonstração de Navegação em `docs/components.html:489-491` tem "Tour guiado", tema sem `data-theme-toggle` e conta, sem Aparência nem Ajuda. Referência: o rodapé de `examples/dashboard.html` (tema, Aparência, link da Ajuda, depois `.account`). Acrescentar Aparência e Ajuda, nessa ordem. `:640` diz que o botão do tour fica no rodapé como `.nav-item.small` "Tour guiado", o que ficou velho com a Ajuda em página (3.27); onde a entrada do tour fica agora é decisão do dono do produto (tours congelados).
- **G34 (A).** `examples/landing.html:51`: o botão de tema tem `aria-label="Tema escuro"` e também o `.label.sr-only`. `theme.js:69` só atualiza o `.label`, então no tema escuro o nome acessível continua "Tema escuro". Tirar o `aria-label`.

### A conferir

- **G37 (C).** `.start-screen` não tem regra de CSS (só `.start-screen-body` tem), embora `AGENTS.md:86`, `installation.html:215` e `patterns.html:105` e `:237` o exijam. Deve ser uma classe marcadora de propósito: confirmar e dizer isso num comentário.
- **G38 (C).** `components/filter/` e `components/start/` não têm o exemplo `<nome>.html` que a convenção (`README.md:63`, "Novo componente") pede. Conferir se é de propósito.
- **G39 (C).** A demonstração do registro em página inteira (`docs/components.html:947`) mostra "Histórico 3". A seção Registro no drawer, acima, diz que as abas mostram contagem, menos Histórico. Conferir se a regra vale também para a página inteira.
