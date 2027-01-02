# Mudanças

## 3.40 · 02/01/2027
- `morph(elemento, html)` (`scripts/morph.js`): redesenha uma parte da página e mantém os elementos que continuam nela. As transições, o foco e a rolagem não se perdem, como acontece com `innerHTML`.
- Registro na gaveta (`dialog.drawer.record`), de até 860 px, com cabeçalho, abas, blocos e rodapé com a posição.
- Blocos do registro: `.record-block`, `.record-check`, `.record-fields`, `.record-empty` e `.record-form`, para a gaveta e a página inteira.
- Botão ligado: mantém a cor com o mouse em cima. `.btn.confirmed` faz a animação de confirmação, em 320 ms.
- Campo de formulário: larguras `.w-xs` a `.w-full` e a legenda "* obrigatório" documentada.
- Gaveta: até 520 px, os botões do rodapé dividem a largura e quebram linha, como no modal.
- Ajuda de campo: ícone `info` com tooltip. O popover com `help-circle` fica para explicações longas.
- Abas: o indicador acompanha a aba escolhida depois de um redesenho com `morph` e aparece nas abas de um modal ou de uma gaveta que abre.
- Página de Acessibilidade: a tabela de contraste aparece também quando o script carrega antes do CSS.

## 3.39 · 01/01/2027
- Preferências antes da pintura: o trecho de código aplicava a densidade compacta, que é o padrão desde a 3.0, e ignorava a confortável. Quem salvou a confortável via a tela mudar de tamanho ao abrir. As ferramentas que copiaram o trecho precisam trocá-lo.
- Verificador de tom: encontra ordens em textos que começam com espaço, os verbos "Complete", "Tire" e "Edite" e as formas "seu computador", "seu evento", "seu navegador" e "seu arquivo". No repositório do Grin, lê também os exemplos dos componentes e a página inicial.
- Mensagens de erro: o padrão diz o que falta ou o que aconteceu, sem ordens, e a saída vem num botão.
- Exemplos de componentes e páginas de exemplo com textos impessoais.
- Exemplos novos do filtro por campo, da tela inicial e da tela de opções em `components/`.
- Barra lateral: os exemplos têm Aparência e Ajuda no rodapé.
- Página de apresentação: o nome acessível do botão de tema acompanha o tema.
- Documentação: densidades, temas, comportamento da barra lateral no celular, partes obrigatórias, lista de componentes e de arquivos conferidos com o código.

## 3.38 · 20/12/2026
- Registro em página inteira (`.record-page`): barra com a volta à lista, a posição com as setas e as ações; cabeçalho em duas colunas, com avatar de 56 px, nome, selos e linha de contexto à esquerda e resumo (`dl.record-meta`) e ação principal à direita; abas, conteúdo e rodapé na mesma margem. No celular, o resumo e a ação descem para baixo do nome, e a posição vai para o rodapé.
- Avatar: `.avatar.square`, para empresas e organizações.
- Ícones `maximize-2` e `minimize-2`, para abrir um registro em página inteira e voltar ao painel.

## 3.37 · 20/12/2026
- Tabela: em telas de até 900 px, a coluna `.sticky-end` fazia a página inteira rolar para o lado. Agora só a tabela rola.

## 3.36 · 20/12/2026
- Tabela: `.sticky-end` prende a coluna de ações na borda direita. Ela é sempre a última, para não partir ao meio um bloco de células marcadas. Até 900 px de largura, fica no fim, sem prender.

## 3.35 · 20/12/2026
- Tabela, células marcadas: funcionam dentro de um drawer ou modal aberto (`dialog[open]`), com as teclas, a cópia e o menu do botão direito por cima dele. O primeiro Esc limpa a marca; o seguinte fecha o drawer.
- Tabela, células marcadas: os decimais de `td[data-value]` nas colunas numéricas são copiados com vírgula. Com ponto, o Excel em português lia o número como texto ou data.
- Tabela, células marcadas: marcar numa tabela limpa a marca da outra, um link no título da coluna abre sem marcar a coluna, e tabelas longas respondem mais rápido.
- Toast: com um drawer ou modal aberto, o aviso aparece por cima dele. Antes, ficava atrás.

## 3.34 · 20/12/2026
- Tabela, células marcadas: menu do botão direito, com as ações da linha (evento `grin:cellmenu`, em que a página preenche `detail.items`) e a cópia das células marcadas. A linha do clique fica com um fundo leve enquanto o menu está aberto (`.row-menu`). Ctrl+clique no Mac e a tecla de menu também o abrem. Em toda tabela com `data-cells`, o menu tem pelo menos Copiar; `preventDefault()` em `grin:cellmenu` mantém o menu do navegador.
- Tabela, células marcadas: no Mac, Ctrl+clique não desfaz mais a marca.
- Indicador de saúde: `span.health`, para o nível dentro de uma tabela com células marcadas, em que o clique só marca a célula.

## 3.33 · 20/12/2026
- Tabela, células marcadas: depois da cópia, os traços da borda correm em volta do retângulo, como no Excel, e continuam de uma célula para a outra. Antes, a borda só ficava tracejada, parada. Com “reduzir movimento”, ficam parados.
- Função `markCopied()`, para a página que copia as células por um menu próprio mostrar a mesma borda.

## 3.32 · 19/12/2026
- Tabela, células marcadas: em tabelas com páginas, marcar uma coluna ou a tabela inteira não muda de página. Antes, `grin:cellrow` disparava para a última linha. O evento agora só dispara com as setas.

## 3.31 · 19/12/2026
- Tabela, células marcadas: as teclas e a cópia funcionam com o foco num elemento que contém a tabela, como `main[tabindex="-1"]`. Na 3.30, nesse caso, a tabela não respondia.

## 3.30 · 19/12/2026
- Tabela, células marcadas: o clique numa célula tira o foco do campo em uso. Na 3.29, depois de uma busca, o foco continuava no campo e as setas e Ctrl+C não funcionavam na tabela. O clique também volta a disparar `mousedown`, que fecha os menus das ferramentas.
- Evento `grin:cellopen` (`detail.row`, `detail.key`) no clique duplo e com Enter numa célula, para a página abrir o registro.
- Com as setas, a área de rolagem acompanha a célula marcada, sem cobri-la com o cabeçalho e as colunas fixas.
- As teclas e a cópia só valem com o foco na página ou na tabela. Com uma gaveta modal aberta (`[inert]`) ou o foco em outro controle, a tabela não responde.

## 3.29 · 18/12/2026
- Tabela: células marcadas como numa planilha (`table.table[data-cells]`, `components/table/cells.js`). Um clique marca uma célula, arrastar ou Shift+clique marca um retângulo e o clique no nome da coluna marca a coluna inteira. Teclado com setas, Shift e setas, Shift+Espaço, Ctrl+Espaço, Ctrl+A e Esc. Ctrl+C copia o retângulo como texto separado por tabulação, com os números de `td[data-value]`, e mostra um aviso. As células marcadas usam `.cell-selected` e, depois da cópia, `.cell-copied`. O pé da tabela (`[data-cells-status]`, `.table-status`) mostra o número de células ou, numa coluna numérica, a soma e a média. Eventos `grin:cellselect`, `grin:cellcopy` e `grin:cellrow` e funções `selectCells()`, `clearCells()` e `setupCells()` para tabelas com páginas e tabelas redesenhadas pela página.
- Cabeçalho com nome e botão de ordenar separados (`.th-label` e `button.th-sort`, só o ícone), para tabelas em que o clique no nome marca a coluna.

## 3.28 · 18/12/2026
- Índice à esquerda (`.with-toc.toc-start`): até 1000 px volta a ser uma coluna só, com o índice como linha de links no topo. Na 3.27, no celular, o índice ocupava uma coluna e espremia o texto.

## 3.27 · 18/12/2026
- Ajuda: deixa de ser um painel (`.popover.help-menu`) e vira uma página da ferramenta. O item Ajuda (`a.nav-item.small`, ícone `help-circle`) é o último do rodapé da barra lateral, depois de Aparência, com `aria-current="page"` quando a página está aberta. A página usa o tipo de tela Conteúdo e ajuda, com texto de documentação técnica e, no fim, a seção Sobre: nome, versão e autor da ferramenta, versão do Grin, Código e documentação e Limpar cache (`[data-clear-cache]`). As classes `.help-menu` e `.help-about` ficam no CSS só para as ferramentas em versões anteriores.
- Índice à esquerda: `.with-toc.toc-start`, com o `.toc` antes do texto no HTML. Abaixo de 1000 px continua como uma linha de links no topo.
- Exemplos: Ajuda no fim do rodapé leva ao tutorial, que passa a ter o índice à esquerda e a seção Sobre.

## 3.26 · 14/12/2026
- Tabela: `.table-wrap` tem `position: relative`. Conteúdo absoluto dentro das células (`.sr-only`, marcas) fica cortado pela área de rolagem e não cria mais rolagem lateral na página.
- Barra lateral no celular: a gaveta fechada não tem sombra e fica com `visibility: hidden` depois do movimento de fechar. A faixa cinza na borda esquerda some, e a gaveta fechada sai da ordem do Tab.
- Barra lateral ao expandir: os nomes, as contagens, os títulos de grupo e o nome do logo ficam ocultos enquanto a largura cresce e aparecem depois dela, sem reticências durante o movimento. `sidebar.js` põe `.expanding` na barra por `--dur-slow` mais `--dur`.
- Tour: o passo sem alvo (a boas-vindas, card no centro) tem um véu na página inteira, barra lateral incluída, com a cor e o desfoque do fundo do diálogo (`.tour.centered`).
- Tamanho `.sm`: nunca passa da altura padrão da densidade. Tem 32 px na compacta, igual ao padrão, e 40 px na confortável. Vale para `.btn.sm`, `.btn.icon.sm`, `.input.sm`, `.select.sm`, `.search.sm` e `.input-group.sm`. Os nomes das classes não mudam. Componentes › Botão atualizado.
- Título da página (`.page-title h1`): até 1000 px usa `--text-2xl` e no celular `--text-xl`. Um título longo quebra em mais linhas e uma palavra longa é dividida; o título nunca é cortado com reticências.
- Campo com ação (`.input-group > .btn`): com o foco no botão, só o botão mostra o contorno de foco, a 1 px dele e dentro da folga de 3 px. O grupo fica com a borda normal, sem o segundo anel.
- Valor que muda: `updateValue(el, texto)`, `markChanged(el)` e `appear(el)` em `scripts/animations.js` (`Grin.updateValue`, `Grin.markChanged`, `Grin.appear`), com as classes `.value-changed` e `.appear`. O valor novo aparece com opacidade e o fundo marcado com `--highlight`, que some em `--dur-slow`; o badge que surge entra com `grin-scale-in`. Com "reduzir movimento", nada se move. Fundamentos › Movimento tem o exemplo.

## 3.25 · 14/12/2026
- Campo com prefixo e sufixo (`.input-group`): o grupo tem a mesma altura de `.input` e `.select` em todas as densidades, com a borda incluída (antes tinha 2 px a mais). A ação dentro do campo (`.input-group > .btn`, `.input-group > .btn.icon`) tem a altura do campo menos 8 px (24 px na compacta, 36 px na confortável), folga de 3 px em cima, embaixo e do lado da borda e raio concêntrico com o campo. As classes `.xs` e `.sm` do botão não mudam a ação dentro do campo. `aria-busy="true"` no botão mostra um spinner no lugar do conteúdo, com o mesmo tamanho. A documentação mostra a busca de CNPJ só com ícone, o estado de busca e uma ação com texto.
- Selo de fonte (`button.badge.source-seal`): badge clicável que abre um popover (`.popover.source-popover`) com o nome da fonte, uma linha sobre o que ela é, a lista `dl.source-facts` com os campos preenchidos e a data, e o link para o registro oficial. `button.badge` e `a.badge` ganham hover, foco e estado aberto. Ícone `landmark`.
- Controle segmentado pequeno (`.segmented.sm`): 4 px mais baixo que o padrão (28 px na compacta, 40 px na confortável).
- Componentes › Botão: tabela com a altura de cada tamanho nas duas densidades. Os nomes `.xs` (32 px) e `.sm` (40 px) ficam como estão.
- Menu: a marca dos itens de escolha (`aria-checked="true"`) entra já girada, sem pular para a posição final no fim da animação.
- Link com ícone: o ícone dentro de `.link` tem o tamanho do texto, fica centralizado na linha e usa a cor do link.
- Trilha de navegação: com `.breadcrumb` no `.page-header`, o título fica a 48 px do topo, na mesma posição das telas sem trilha. No celular o título desce.
- Tela de opções (`.option-screen`): deixa de ser centralizada. O título fica na posição do cabeçalho de todas as telas e os cards logo abaixo da descrição. Padrões › Página inicial e Tela inicial dizem o mesmo: nada centralizado na vertical.
- Padrões › Estrutura da tela: o título começa a 48 px do topo e a margem dos lados é de 56 px, como no CSS (o texto dizia 32 px). Fundamentos e Instalação corrigidos.
- Troca de tela e de etapa: `swapView(update, { direction })` em `scripts/view.js` (`Grin.swapView` em `dist/grin.js`), com a API View Transitions e a classe `.view-swap`. O conteúdo antigo sai com `grin-fade-out` em `--dur-fast` e o novo entra com `grin-slide-in` em `--dur-slow`, pela direita (`forward`), pela esquerda (`back`) ou só com `grin-fade` (`none`). Sem a API ou com "reduzir movimento", só redesenha.
- Padrões › Formulário em etapas: uma etapa por vez, Voltar e Continuar, Continuar pula as etapas completas, a ação final no pé da última etapa, sem cards empilhados e sem texto de etapas que faltam. Exemplo ao vivo.
- Padrões › Escrita: os modelos da tabela não têm mais explicação no fim ("Os valores podem ser corrigidos", "Os campos podem ser preenchidos à mão"); dado preenchido por uma fonte usa o selo de fonte.
- Verificador de tom: vai em `dist/check-tone.cjs` para cada ferramenta copiar. Sem argumento, fora do Grin, confere o `index.html`. Recusa também "sua conta" e frases que explicam o cálculo ou o uso do dado ("estimada pela ferramenta", "só para comparação", "entra na conta", "podem ser corrigidos", "à mão").
- Ajuda: o item Limpar cache não tem segunda linha; o diálogo de confirmação lista o que é apagado. Os rodapés das páginas da documentação mostram a versão atual.

## 3.24 · 13/12/2026
- Limpar cache apaga também os dados da ferramenta, inclusive os salvos. A ferramenta declara o que é dela em `<meta name="grin-storage" content="…">` (chaves exatas, prefixos com `*` e bancos IndexedDB com `idb:`), porque ferramentas no mesmo endereço de origem dividem o localStorage. As preferências do Grin ficam.
- Confirmação antes de apagar dados salvos. O evento `grin:clear-cache-check` recebe da ferramenta, em `e.detail.saved`, um texto por tipo de dado salvo. Com algum texto, um diálogo do Grin pede confirmação, com o foco em Cancelar. O evento `grin:clear-cache` continua depois da limpeza.

## 3.23 · 06/12/2026
- Tela de opções (`.option-screen`, `.option-cards`, `.option-card`): para a tela cujo único trabalho é escolher um caminho. Fica no centro da área principal, na vertical e na horizontal; cards inteiros clicáveis, com ícone grande, nome e uma linha; nenhum vem destacado.

## 3.22 · 06/12/2026
- Limpar cache: antes de recarregar, `clearCache()` dispara o evento `grin:clear-cache` no `document`. A ferramenta que tem dados de exemplo ouve esse evento e apaga o que foi feito com eles, e o exemplo volta ao estado inicial. Os dados próprios da pessoa ficam.

## 3.21 · 06/12/2026
- Card de ação (`.action-card`): ao passar o mouse, só a borda e a sombra mudam; o card não sobe mais 2 px, o que o fazia tremer com o mouse na borda de baixo. `.action-card[aria-disabled="true"]` fica como o desabilitado.
- Logo da barra lateral: como leva à página inicial, `a.app-logo` e `.app-logo[role="button"]` mostram o cursor de clique, o fundo do item de navegação ao passar o mouse e o contorno de foco.
- Padrões: Página inicial (o que entra numa base de dados, numa ferramenta de opções e numa ferramenta de arquivo; cabe na altura da janela; não é página de apresentação) e Movimento na troca de tela.

## 3.20 · 05/12/2026
- Barras de rolagem finas, em cinza de baixo contraste e sem trilho, em toda a página. Chrome, Edge e Safari usam 4 px (`::-webkit-scrollbar`), com a barra mais escura ao passar o mouse. Firefox usa `scrollbar-width: thin` com a mesma cor. No Mac com barras só ao rolar, o sistema desenha as barras flutuantes dele.

## 3.19 · 05/12/2026
- Ajuda: item Limpar cache, obrigatório no menu Ajuda de toda ferramenta. `.menu-item[data-clear-cache]` chama `clearCache()` (`scripts/cache.js`): apaga Cache Storage e service workers e recarrega com `?r=`; os dados salvos (localStorage e IndexedDB) ficam. Depois de recarregar, o `?r=` sai do endereço e um toast diz "Cache limpo.".
- Ícone `brush-cleaning`.

## 3.18 · 05/12/2026
- Diálogo e gaveta: fechar também tem movimento. `.dialog.closing` encolhe e some, `.drawer.closing` volta deslizando para a direita, e o fundo escurecido some junto. `closeDialog()` (em `components/dialog/dialog.js`) põe `.closing` por 180 ms antes de fechar; Esc, `[data-close]` e clique fora passam por ela. Página que desenha as próprias camadas usa a mesma classe antes de tirá-las da tela.

## 3.17 · 05/12/2026
- Indicador de saúde e `.severity`: o terceiro nível se chama Observação, por extenso, no lugar de Obs.

## 3.16 · 05/12/2026
- Indicador de saúde e `.severity`: o terceiro nível passa a se chamar Obs, no lugar de Informação. Obs não é erro: é um dado que vale observar.
- Tabela: indicadores do registro na linha (inativo, não contatar) ficam à esquerda do nome, só com o ícone, com o nome em `aria-label` e `title`. Inativo usa `circle-pause` em cinza; não contatar usa `ban` em `crit`.
- Ícone `circle-pause`.

## 3.15 · 05/12/2026
- Tabela: o botão Colunas mostra só o ícone, com `aria-label` e `data-tooltip`, como as outras ações à direita da barra. O botão Filtros vem logo depois da busca, com o ícone `filter`; `plus` é para criar.
- Busca e filtros: a barra não tem escopo fixo ("Status: Ativo", "Incluir inativos"). A lista mostra todas as linhas, e o status se filtra pelo botão Filtros como qualquer campo.
- Alerta e cores de estado: bloqueio, proibição e "não fazer" (ícone `ban`) usam sempre o tom `crit`; `info` é só para informação.
- Escrita: códigos internos de registro (PES-000123) não aparecem na interface.

## 3.14 · 04/12/2026
- Tabela: o script de `components/table/table.js` só atua nas tabelas que pedem, com `data-sortable` (ordenação) ou `data-resizable` (largura das colunas). Tabelas com `.col-resize` controlada pela própria página continuam só com o comportamento da página.

## 3.13 · 04/12/2026
- Novo componente Campo com máscara (`components/mask/`). `.phone-field` junta o país e o número, escreve o número no formato do país e troca o país ao colar um número com código internacional. `input[data-mask]` e `input[data-mask-from]` aplicam a máscara de CNPJ (com letras), NIT, RUT, CUIT, RFC e EIN e conferem o dígito verificador. Ao sair do campo, o resultado vai em `aria-invalid` e no evento `grin:validate`. As funções `formatIdent`, `validateIdent`, `parsePhone`, `formatPhone` e `validatePhone` ficam disponíveis para páginas que desenham os próprios campos.
- Novo componente Filtro por campo (`.field-filter`, `components/filter/`). O painel escolhe o campo e depois o operador e o valor conforme o tipo (texto, lista, data, número); cada filtro vira um chip. O evento é `grin:filter`; `matchFilter`, `filterSummary` e `FILTER_OPS` ficam disponíveis para páginas que filtram as próprias linhas.
- Novo componente Indicador de saúde (`button.health`, `.health-list`, `.health-item`, `components/health/`). O botão mostra o nível do problema mais grave com ícone e texto e abre a lista de problemas, cada um com a sua ação.

## 3.12 · 04/12/2026
- Combobox: com `data-create`, o texto digitado que não corresponde a nenhuma opção aparece como última opção, "Criar “texto”" (`.combobox-create`). Escolher essa opção dispara `grin:create` com `detail.text` e não seleciona nada; a página cria o registro.
- Novo componente Campo de data (`.date-field`, `components/datefield/`). O campo recebe dd/mm/aaaa, marca com `aria-invalid` a data que não existe ou fica fora de `data-min` e `data-max`, e abre um calendário (`.calendar`) com navegação pelo teclado.
- Tabela: `components/table/table.js`. Em `table.table[data-sortable]`, o clique ordena pela coluna e Shift+clique acrescenta a coluna como critério seguinte, com a posição em `.sort-order`; o evento é `grin:sort`, e `data-sort="local"` ordena as linhas no próprio script. A alça `.col-resize` muda a largura pelo mouse ou pelas setas e dispara `grin:resize`. `tr.skeleton` com `.skeleton` mantém a altura das linhas durante o carregamento.
- Ícone `calendar`.

## 3.11 · 02/12/2026
- O botão de tema (`data-theme-toggle`) passa a ser opcional. O tema se escolhe no painel Aparência, que continua obrigatório; o botão fica para a ferramenta que quiser a troca a um clique, logo acima de Aparência. Sem ele, a barra lateral ganha espaço.

## 3.10 · 02/12/2026
- Site da documentação: o botão Aparência sai da barra superior e vai para o rodapé da barra lateral, logo abaixo do botão de tema.

## 3.9 · 02/12/2026
- Página inicial: a seção de exemplos passa a se chamar "Visão geral", com descrição impessoal ("Exemplos dos componentes do Grin com dados fictícios. Cada exemplo abre a documentação do componente.").

## 3.8 · 01/12/2026
- Tabela: a célula com avatar e duas linhas (`.cell-main`) cabe na linha. Avatar de 28 px na densidade compacta e 36 px na confortável; a linha cresce com 8 px em cima e embaixo; a segunda linha (e-mail, cidade) fica pequena e cinza, e a cor do problema fica só na coluna de situação. Texto que quebra (`td.wrap`) ganha o mesmo respiro.
- Etiqueta do combobox (`.combobox-tag.leaving`) sai animada com `grin-scale-out`, como os painéis e menus da 3.7.

## 3.7 · 01/12/2026
- Saída dos painéis (`.popover`, como Ajuda e Aparência) e dos menus (`.menu`) volta a animar: o `.closing` usava a mesma animação da entrada ao contrário, que o navegador não reinicia, e o painel sumia de uma vez. Agora usa `grin-scale-out`, com nome próprio.

## 3.6 · 01/12/2026
- Barra lateral volta a 12 px dos lados (28 px em cima continua): com 16 px, rótulos como "Dados financeiros" com contagem eram cortados.

## 3.5 · 01/12/2026
- Mais espaço em todas as telas: margens da página de 48 px em cima e 56 px dos lados (antes 24 e 32), título da página em 32 px (`--text-3xl`), barra lateral com 28 px em cima e itens de 40 px (lados em 16 px, revisto na 3.6). O título continua no mesmo lugar em todas as telas.
- Tela inicial: `.action-cards.start-actions`, cards maiores com as formas de começar, no lugar de um estado vazio com passos.
- Exemplo do card de ação sem ordem ("Dados de uma empresa digitados um a um").

## 3.4 · 01/12/2026
- Upload de arquivo com respiro: `.dropzone` com 48px de altura interna, ícone separado do texto, título com os formatos aceitos, uma linha de apoio e os botões em `.dropzone-actions`, lado a lado, sem "ou" solto entre eles.
- Exemplos da documentação sem ordem ("A exportação guarda uma cópia", "Importação de planilha").
- `tools/check-tone.cjs` recusa qualquer "ainda" e "empresas suas".

## 3.3 · 01/12/2026
- Verificador de tom: `tools/check-tone.cjs` confere os textos de interface dos componentes e dos exemplos e falha com segunda pessoa, ordens, "ainda", "dá para" e exclamação. Entra na lista de "Antes de commitar" do AGENTS.md como regra dura.
- Tour: "Durante o tour, Próximo e Voltar levam de um passo a outro. Pular o tour libera a tela." e "O passo continua depois da ação na área destacada" no lugar das frases com ordem.
- Exemplos: os últimos textos com ordem (lista de pessoas, formulário, apresentação e tutorial) reescritos.

## 3.2 · 01/12/2026
- Escrita: as regras de texto de interface pedem frases impessoais, sem segunda pessoa, sem ordens e sem tom de conversa, com o verbo no infinitivo nos botões. A tabela de exemplos troca o estado vazio "Nenhuma pessoa ainda. Importe uma planilha para começar." por "Sem pessoas importadas." e ganha exemplos de campo que falta, erro de consulta e dado preenchido por uma fonte. O exemplo Vazio de Padrões segue o mesmo texto.
- Exemplos (Agenda, página de apresentação e demonstrações dos componentes) reescritos pelas mesmas regras: sem segunda pessoa, sem ordens nas mensagens de erro e nos passos; a trilha de navegação usa aria-label "Trilha de navegação".
- Tour: as mensagens de erro e de passo feito descrevem os botões em vez de dar ordens.
- Tabela: o exemplo da barra não tem mais o botão de altura da linha. A densidade fica só no painel Aparência, como já dizia Padrões › Lista.

## 3.1 · 01/12/2026
- Painel que se move: `.popover` com `data-draggable` se move pelo título (`.popover-title`) e fica dentro da janela. Depois de movido, o `popover.js` não o recoloca junto do botão e dispara o evento `grin:moved` com a posição. Os botões do título continuam funcionando.
- Painel de filtros: o grupo de um nível de problema leva o ícone e o tom do nível na `legend` (`legend.crit`, `legend.warn`, `legend.info`). O exemplo da documentação usa `data-draggable`.

## 3.0 · 01/12/2026
- Densidade compacta como padrão: controles de 32 px e texto de 14 px. A densidade confortável (44 px e 16 px) continua no painel Aparência, e `data-density="comfortable"` a aplica numa tela ou numa seção.
- Linha de tabela pela densidade: token `--row-h`, 36 px na compacta e 48 px na confortável (`--size-row-compact`, `--size-row-comfortable`). O cabeçalho da tabela tem a mesma altura da linha. Antes a linha tinha 64 px.
- Células de tabela com o texto em `--foreground`, padding lateral de 16 px na primeira e na última coluna e coluna de seleção de 44 px.
- `.cell-crit` e `.cell-warn` sem fundo: texto na cor do tom e uma linha de 2 px na borda esquerda.
- `.badge` dentro de uma célula aparece só com ícone e texto, sem a pílula.
- Barra da tabela (`.table-toolbar`): uma linha de controles com espaço de 8 px e `.spacer` para levar as opções de exibição à direita. Fora de `.table-wrap` não tem borda.
- Painel de filtros (`.popover.filter-panel`): abre por cima da tabela pelo botão Filtros, com grupos (`.filter-group`), opções (`.filter-option`) e o número de linhas de cada opção (`.filter-count`).
- `.page-meta`: linha de dados sob o título da tela (arquivo, número de linhas, problemas, estado de salvamento), com altura fixa.
- Cabeçalho da tela mais baixo: título de 24 px, padding superior de 24 px e 24 px entre o cabeçalho e o conteúdo. Item da barra lateral de 36 px, item de menu de 34 px, chip de 28 px e paginação na altura do controle.
- Documentação da tabela com a barra, o painel de filtros e as regras novas; tabelas de densidade em Fundamentos e Instalação atualizadas.

## 2.55 · 26/11/2026
- Painel Ajuda: botão Ajuda (ícone `help-circle`) no rodapé da barra lateral, acima do tema e da Aparência, que abre `.popover.help-menu` com os itens de ajuda da ferramenta (`.menu-item`: tour guiado, documentação) e, no fim, o bloco Sobre (`.help-about`) com o nome, a versão e o autor da ferramenta e a versão do Grin.
- A assinatura da ferramenta sai do fim da tela inicial e das páginas de ajuda e fica só no painel Ajuda. `.app-footer` continua só para sites de documentação.
- Popover: escolher um `.menu-item` dentro do painel fecha o painel.
- Exemplos com o painel Ajuda; o link Design system foi para dentro dele.

## 2.54 · 25/11/2026
- Tour: quando a ação do passo abre algo por cima do alvo, como uma gaveta ou um diálogo, o recorte some. Antes ele continuava aberto e deixava uma faixa clara atravessando a gaveta.

## 2.53 · 25/11/2026
- Regra de texto da boas-vindas do tour: dois parágrafos curtos, o que a ferramenta faz e a oferta do tour com a duração e o exemplo. A lista de tarefas ficou opcional.

## 2.52 · 25/11/2026
- Tour: o primeiro passo sem alvo virou a boas-vindas, um cartão maior no centro da tela, também no celular, com o logo da ferramenta (`mark`), até dois parágrafos (`text` aceita uma lista) e as tarefas do tour (`list`). O botão diz "Começar o tour".
- Regras de texto do tour em Componentes › Tour: a boas-vindas fala com a pessoa a partir do problema que a ferramenta resolve; os passos seguintes têm uma ou duas frases.

## 2.51 · 25/11/2026
- Filtros recolhidos no celular: `.filters-fold`, `.filters-extra` e `.filters-toggle`. Abaixo de 760 px, quando as linhas de filtros passariam de duas, sobra uma linha com a busca, o botão Filtros (ícone e contagem) e os botões de visualização; o botão abre os filtros.

## 2.50 · 25/11/2026
- Tour no celular: o lado da folha (em cima ou embaixo) só é escolhido depois que o alvo aparece. Antes, um redesenho durante a espera prendia a folha embaixo e ela podia cobrir um alvo no pé da tela, como o rodapé de uma gaveta.

## 2.49 · 25/11/2026
- Tela inicial: o dropzone volta à altura própria (desfaz a 2.45). Regra nova: o espaço livre abaixo do conteúdo fica vazio; nada é esticado nem acrescentado para preenchê-lo.

## 2.48 · 25/11/2026
- Tour: feita a ação do passo (clique ou tarefa), o cartão não avança mais sozinho. Mostra "Feito. Clique em Próximo para continuar." e libera "Próximo".

## 2.47 · 25/11/2026
- Configurar colunas, em Componentes › Tabela: menu com alça para arrastar, caixa para mostrar ou esconder e alfinete para fixar à esquerda; colunas fixas em grupo no topo; Alt e setas para mover; busca com mais de 12 colunas; "Restaurar".
- Ícones `grip-vertical` e `pin`.

## 2.46 · 25/11/2026
- Filtro por nível: a linha dos níveis não tem mais o botão de correções em lote (regra da 2.41). Mudanças em várias linhas ficam nas ferramentas da tabela, por coluna e com prévia.

## 2.45 · 25/11/2026
- Tela inicial que só pede um arquivo: o `.dropzone` ocupa a altura livre até a assinatura, com o conteúdo no meio. O título continua no lugar de sempre.

## 2.44 · 25/11/2026
- Busca e filtros: no máximo duas linhas de filtros acima de uma lista. Grupo de escolha secundário vira botões só com ícone e contagem, com o nome no tooltip. No celular, `.btn-text` esconde o texto dos botões com ícone nas linhas de filtros. Na barra, a busca diminui até 200 px antes de a barra quebrar linha.
- Importar arquivo: a tela inicial não tem descrição nem avisos; o link para os dados de exemplo fica dentro do dropzone.
- Padrão Resumo, em Padrões: uma seção por assunto na largura da página; números de vários grupos num `.stat-grid` ou numa tabela com uma coluna por grupo, sem cartões estreitos lado a lado.

## 2.43 · 24/11/2026
- Tour guiado com passos que esperam a pessoa agir. Com `action`, o cartão diz o que fazer na tela; com `click: true`, o tour avança pelo clique no alvo; com `done`, avança quando a tarefa fica feita. Fora do recorte, o clique é segurado e o cartão explica o que fazer. O alvo aceita seletor, função ou lista de alternativas, e o tour espera ele aparecer. O primeiro passo sem alvo é a apresentação, com "Começar" e "Agora não". Alvo na barra lateral abre a gaveta no celular, e em tela estreita o cartão vira uma folha embaixo ou em cima. `startTour` devolve `{ end, go, target }`.
- Indicador: o `.stat-value` fica numa linha e diminui com a largura do card, até `--text-xl`. Sem `.stat-icon`, o `.stat-label` é texto corrido, com termos e links na mesma linha.

## 2.42 · 24/11/2026
- Padrão Importar arquivo, em Padrões: primeiro o arquivo, depois só o formato que a ferramenta não descobre sozinha, e a tela de mapear colunas só quando sobra coluna sem campo. Os dados de exemplo abrem direto no resultado.

## 2.41 · 24/11/2026
- Regra do filtro por nível, em Componentes › Card: cada `.severity` abre um menu de escolha múltipla, com caixas de seleção (`label.menu-item` + checkbox), "Todos" e os tipos de problema daquele nível, em vez de uma fileira de botões por tipo. As correções em lote ficam num único botão de menu.
- Planilha no celular: a página inteira rola e a tabela cresce com as linhas; a rolagem própria da tabela fica só na horizontal.
- Menu de escolha múltipla: `label.menu-item` com uma caixa de seleção.

## 2.40 · 24/11/2026
- Nível informativo: `.table td.cell-info` (sublinhado pontilhado, sem fundo) e `.field-message.info`. A regra dos três níveis (crítico, atenção, informação) está em Componentes › Tabela. Só o erro muda a borda do campo.
- A densidade fica só no painel Aparência; a barra de busca e filtros da lista não repete o controle (Padrões › Estrutura da tela).
- O rodapé do drawer segue a regra do modal: só botões, sem dicas de teclado. O atalho vai no `title` do botão.
- Regra da barra de ações em massa: flutua centralizada no pé da lista enquanto há linhas marcadas, com botões `.btn.xs` e a ação destrutiva em `.btn.xs.danger`.

## 2.39 · 24/11/2026
- `.dialog-veil` e a regra do diálogo desenhado, em Componentes › Modal e drawer. Uma ferramenta que redesenha a tela inteira a cada mudança desenha o diálogo com `open`, sem `showModal()`, com `.dialog-veil` antes dele, e marca o resto da tela com `inert`. O véu e o diálogo ficam na mesma camada: o último desenhado fica por cima. Os toasts, menus e tooltips continuam visíveis.

## 2.38 · 24/11/2026
- Regras de uso do estado vazio em Componentes › Estado vazio. Com a tela vazia, a primeira ação fica só no estado vazio, e o cabeçalho não repete o botão. Uma tela de escolha usa `.action-card` na Tela inicial, sem `.empty-state`.

## 2.37 · 24/11/2026
- Modal: o foco começa em Cancelar nos diálogos de confirmação e no primeiro campo nos diálogos com campos. A 2.36 dizia só Cancelar.

## 2.36 · 24/11/2026
- Regras de uso do modal em Componentes › Modal e drawer. O cabeçalho tem o título e o botão Fechar. O rodapé tem só botões, com Cancelar primeiro e a ação por último, sem dicas de teclado. O foco começa em Cancelar. Esc e o clique fora fecham como Cancelar.

## 2.35 · 24/11/2026
- As ações da tela ficam alinhadas pelo topo com o título (`.page-title-row`, `align-items: flex-start`). Antes ficavam alinhadas pela base, e a posição dos botões mudava com o tamanho da descrição. A regra está em Padrões › Cabeçalho.

## 2.34 · 24/11/2026
- Regra das classes de tom. O CSS de uma ferramenta não cria regras para `.ok`, `.crit`, `.warn`, `.info` ou `.brand` soltas, porque elas mudam os componentes do Grin que usam o tom, como o toast. A regra está em Instalação › Passos da migração e em AGENTS.md.
- Fundamentos › Medidas. O limite de 1120 px vale só para o site de documentação do Grin. Nas ferramentas, o texto corrido fica limitado por `--size-prose`.

## 2.33 · 24/11/2026
- Tipo de tela Planilha, em Padrões › Estrutura da tela, para conferir e editar uma tabela grande célula por célula. A tabela vai de uma borda à outra da área principal, sem margens nem largura máxima, com rolagem própria. O cabeçalho da tela segue a largura e as margens das outras telas.
- A regra da largura está em Estrutura da tela. O cabeçalho e o corpo crescem até `--size-content` e depois ficam centralizados, com 32 px de margem. A tabela da Planilha é a única exceção.

## 2.32 · 24/11/2026
- `.sidebar-action`, a ação principal da ferramenta na barra lateral, como "Nova análise". É um `.btn.primary` logo abaixo do logo, na largura da barra. Com a barra recolhida, vira um botão de 48 px só com o ícone e mostra o nome no tooltip.

## 2.31 · 24/11/2026
- O tooltip (`data-tooltip`) some também com um clique e com a rolagem da página. Antes ficava na tela quando a ferramenta redesenhava o elemento embaixo do ponteiro. `hideTip()` fica disponível para a página esconder o tooltip ao redesenhar (`Grin.hideTip()` em `dist/grin.js`).

## 2.30 · 24/11/2026
- No celular, o drawer da barra lateral fecha quando a pessoa escolhe um item de navegação, a conta ou o logo. Os botões pequenos do rodapé, como tema e Aparência, mantêm o drawer aberto. Antes fechava só com um clique fora dele ou com Esc, e numa ferramenta de uma página só ficava aberto sobre a tela nova.

## 2.29 · 24/11/2026
- 27 ícones novos, no desenho do Lucide, para ações e objetos comuns de interface: `redo`, `arrow-up`, `arrow-down`, `arrow-up-down`, `arrow-right-left`, `arrow-up-right`, `rows`, `rotate-ccw`, `history`, `refresh`, `wand`, `sparkles`, `inbox`, `file`, `file-text`, `save`, `unlink`, `menu`, `more-vertical`, `calendar`, `globe`, `lock`, `message`, `list`, `database`, `ban` e `layers`.
- Regra dos ícones em Fundamentos › Ícones. A ferramenta usa o ícone do Grin sempre que ele existe. Ícones próprios são só para conceitos da ferramenta, no mesmo estilo.

## 2.28 · 24/11/2026
- As telas do app não têm barra superior. O cabeçalho é o primeiro elemento de `.app-main`, e começa a 32 px do topo em todas as telas e ferramentas. A trilha, o nome do arquivo aberto e as ações da tela ficam no cabeçalho. `.topbar` fica só para sites de documentação, com a busca global. A regra está em Padrões › Estrutura da tela, em Obrigatório em toda ferramenta e em AGENTS.md.
- O exemplo de formulário passou a trilha de navegação da barra superior para o cabeçalho.
- `.app-logo-mark` é um quadrado de 24 × 24 px, e o logo fica centralizado na altura do nome. Antes o desenho media 0,55 × 0,47 em, e cada ferramenta usava uma classe própria para chegar aos 24 px.
- `sidebar.js` funciona com uma barra lateral desenhada ou redesenhada por script. Ele começa quando a barra aparece, recoloca o botão de recolher e o botão de menu do celular quando somem e aplica o estado atual à barra nova. A ferramenta não aplica `.collapsed` por conta própria.
- `theme.js` atualiza os controles desenhados depois do carregamento. Um botão `data-theme-toggle` novo mostra logo o sol ou a lua certos, sem chamar `sync()`.
- O botão do tour guiado usa o ícone `map`, descrito em Componentes › Tour guiado.

## 2.27 · 21/11/2026
- Padrão Tela inicial refeito. A coluna centralizada de 680 px da 2.26 mudava a posição do título e do conteúdo ao passar para outra tela. Agora a tela inicial tem o mesmo cabeçalho, no mesmo lugar, e as mesmas margens das outras telas, e o conteúdo usa a largura da página. Só a descrição fica limitada a `--size-prose`. A assinatura continua no fim da janela.
- Saiu o token `--size-start`.

## 2.26 · 21/11/2026
- Padrão Tela inicial (`.start-screen`, `components/start/start.css`), descrito em Padrões. A primeira tela de uma ferramenta usa uma coluna centralizada de 680 px, com o conteúdo no centro vertical da janela e a assinatura no fim, na mesma largura. Opções lado a lado ficam em duas colunas.
- Token `--size-start` (680 px).
- O padrão entrou em "Obrigatório em toda ferramenta" e em AGENTS.md.

## 2.25 · 21/11/2026
- Posição da assinatura (`.app-footer`). A tela ocupa pelo menos a altura da janela. Com pouco conteúdo, a assinatura fica no fim da janela. Com mais conteúdo, fica depois dele e rola junto. Antes ela ficava logo abaixo de um conteúdo curto, no meio da tela.
- `.page-content` que contém a assinatura cresce até o fim da janela, com 20 px de espaço embaixo.

## 2.24 · 21/11/2026
- Regra do logo em "Obrigatório em toda ferramenta" e em AGENTS.md. O desenho do logo cabe num quadrado de 24 × 24 px, mantém a proporção e fica centralizado, para que todas as ferramentas tenham o logo do mesmo tamanho na barra lateral.

## 2.23 · 21/11/2026
- Regra da assinatura (`.app-footer`). Ela fica só na tela inicial e nas páginas de documentação ou ajuda, nunca nas telas de trabalho. Fica no fim do conteúdo e rola com ele, e nunca é fixa. A regra está em Instalação, em Componentes, em AGENTS.md e no CSS do componente.
- A assinatura saiu dos exemplos de lista e de formulário, que são telas de trabalho. Continua no tutorial, que é uma página de ajuda.

## 2.22 · 21/11/2026
- Correção: ao carregar, `theme.js` apagava o `data-theme` quando não havia escolha guardada no Grin. Uma ferramenta com controle de tema próprio, aplicado antes do Grin carregar, voltava para o tema do sistema. Agora o `theme.js` só aplica uma escolha guardada.

## 2.21 · 21/11/2026
Partes obrigatórias em toda ferramenta feita com o Grin, para que todas tenham o mesmo comportamento básico.
- Nova lista "Obrigatório em toda ferramenta" em Instalação, também em AGENTS.md. Ela pede barra lateral do Grin, versão no logo, botão de tema, painel Aparência, assinatura, ícones do Grin, Geist e tokens.
- Botão de tema com sol e lua. O `theme.js` mostra o sol com "Tema claro" no tema escuro e a lua com "Tema escuro" no tema claro. Antes era um ícone de contraste fixo.
- Painel Aparência como componente (`components/appearance/appearance.js`, `[data-appearance]`), com tema, alto contraste, densidade e tamanho da fonte. Antes existia só na documentação.
- Assinatura no fim de cada tela de uma ferramenta (`.app-footer`).
- Exemplos de lista, formulário e tutorial com as partes obrigatórias. Saiu o botão próprio de recolher a barra do exemplo de lista.

## 2.20 · 21/11/2026
Correções e acréscimos.
- Correção: os scripts quebravam quando um evento chegava direto ao `document` (sem elemento de origem). Todos os `closest` e `matches` sobre o alvo do evento passaram a ser seguros.
- Correção: `grin.css` tinha uma chave `}` sobrando no fim da barra lateral.
- Correção: nos passos horizontais, a linha entre os passos começava 4 px antes do título.
- Novo tamanho de controle de 40 px (`--size-control-sm`, classes `.btn.sm`, `.input.sm`, `.select.sm` e `.search.sm`).
- `sidebar.js` não começa sozinho quando a barra tem `data-sidebar="manual"`. Nesse caso, a página chama `initSidebar()`.
- Abas que funcionam como links (`nav.tabs` com `a.tab` e `aria-current="page"`), com o mesmo indicador que desliza.
- Saída animada para popovers (automática) e menus (`.closing` ou `closeMenu()`).
- Alerta e banner no verde da marca (`.alert.brand`, `.banner.brand`).
- Barra em partes (`.progress.stacked`), por exemplo valor informado e valor estimado.
- Estado de campo com dado que falta (`data-state="missing"`), diferente do erro, com borda tracejada em âmbar.

## 2.19 · 21/11/2026
- Versões publicadas em GitHub Releases, a partir desta. O botão de Instalação baixa a última versão.
- Nova pasta `dist/` gerada por `tools/bundle.mjs`, com o Grin em poucos arquivos. `grin.css` traz todo o CSS, e `grin.inline.css` traz o mesmo CSS com as fontes dentro. `grin.js` reúne todos os comportamentos num script comum, com as funções em `window.Grin`. As fontes ficam em `fonts/`.
- Nova seção "Adotar o Grin num projeto existente" em Instalação. Ela explica quando copiar e quando ligar, os arquivos para copiar, ferramentas em pasta ou em um único HTML, os passos da migração e como atualizar.

## 2.18 · 21/11/2026
- Arquivos sem uso removidos. Saíram `docs/getting-started.html` e `docs/overview.html`, que só redirecionavam, `tokens/themes/light.json`, que estava vazio, e `design/figma-link.txt`, porque ainda não há arquivo no Figma.

## 2.17 · 20/11/2026
- O Início e o README dizem para que tipo de ferramenta o Grin serve, com exemplos concretos.
- Assinatura em todas as páginas da documentação, no mesmo rodapé, com a versão, o autor e os links. Também no README e na meta "author" das páginas.

## 2.16 · 20/11/2026
- Ícones da origem do dado: `shield-check` (oficial), `approx` (estimativa de terceiros), `dice` (palpite), `ruler` (faixa legal do enquadramento) e `calculator` (estimada pela ferramenta), com o tom de cada origem.
- Opções do combobox e do select com ícone (`.combobox-icon` + tom). No select, o ícone da opção escolhida aparece também no campo.
- Itens de menu com ícone colorido pelo tom (`.menu-icon`).
- Correção: em janelas baixas, os itens da barra lateral encolhiam. Agora mantêm a altura e a barra rola.
- Correção: o select do combobox usava a classe `.select` e herdava a borda e a seta do select nativo. Agora a classe é `.listbox`, aplicada sozinha pelo script.

## 2.15 · 20/11/2026
- Select do Grin: um combobox com `input[readonly]` mostra a lista no estilo do Grin no lugar da lista do sistema, com a opção marcada e teclado.
- Revisão do movimento dos elementos novos. A lista do combobox entra crescendo e sai esmaecendo, e as tags entram com um pequeno salto e saem encolhendo.
- O ícone da aba do navegador passa a ser pedido com `?v=2`, para os navegadores que guardaram o ícone antigo mostrarem o triângulo.
- O link "ver mais" abre e fecha com animação de altura. O medidor muda de nível com transição.
- O arquivo escolhido no upload e o banner aparecem com transição. O item marcado no menu ganha um visto animado.

## 2.14 · 20/11/2026
Revisão dos elementos usados nas ferramentas que vão adotar o Grin. Os que faltavam foram criados ou viraram variantes.
- Novos componentes: campo com prefixo e sufixo, combobox (com busca, grupos e várias escolhas em tags), upload de arquivo, banner, card de ação, medidor, gráfico (legenda e lista de barras), fórmula e cálculo e histórico. Total de 35.
- Campo de formulário com valor original (`.field-original`), lista editável (`.repeater`) e rodapé fixo (`.form-footer`).
- Tabela com coluna fixa ao rolar de lado, indicador de ordenação, contagem de filtro no cabeçalho, alça para redimensionar, cabeçalho de linha, célula derivada, célula com diferença, link na célula, linha excluída, linha aberta, rolagem com altura fixa, aviso para marcar todos os resultados e linhas por página.
- Menu com segunda linha e itens de escolha. Modal largo (`.dialog.wide`). Botão de alternar (`aria-pressed`). Opção desativada no controle segmentado. Link "ver mais" (`details.disclosure`). Tela de carregamento (`.loading-overlay`).
- Barra superior com busca e botão da conta (`.user-button`). Painel lateral fixo ao lado de um formulário (`.with-aside`).
- No celular, a barra lateral vira um drawer com botão de menu.
- Estilos de impressão que escondem a navegação e as camadas flutuantes.

## 2.13 · 20/11/2026
- Estrutura da tela em Padrões dividida em cabeçalho e corpo.
- Esquema do cabeçalho com nomes genéricos, indicando o que é obrigatório e o que é opcional.
- Cinco tipos de tela em abas (lista, formulário, painel de números, detalhe de um item, conteúdo e ajuda), cada um com esquema numerado, uso e exemplo.
- Checklist de acessibilidade com o requisito e, abaixo, como implementar ou testar.
- Revisão do tom dos textos de Início, Instalação, Fundamentos, Padrões e Acessibilidade.
- Seção Linguagem em AGENTS.md, com regras e exemplos recusados. CLAUDE.md, README, Instalação, Padrões e Componentes apontam para ela.

## 2.12 · 20/11/2026
- Padrões refeito com exemplos visuais. A estrutura da tela aparece num esquema numerado, e busca, formulários, mensagens de erro, confirmação, estados da tela, gráficos e escrita aparecem com componentes reais e pares de faça e evite.
- Números, datas e escrita viram tabelas de "assim" e "não assim".
- Acessibilidade refeita. O checklist fica dividido em quatro grupos e mostra quantos itens já foram conferidos.
- O contraste de cada par de cores aparece num cartão com amostra, razão e resultado, e "O que já vem pronto" aparece em cartões.

## 2.11 · 20/11/2026
- O Início mostra as novidades da última versão e os blocos visuais de todas as partes do Grin.
- As novidades vêm do registro de mudanças e se atualizam sozinhas a cada versão.
- A página Resumo saiu do menu e redireciona para o Início.
- Os textos da documentação seguem uma regra de tom em AGENTS.md, com frases diretas e sem enumerações dentro da frase.

## 2.10 · 20/11/2026
Documentação reorganizada para quem chega pela primeira vez.
- **Início** vira uma introdução sem jargão: o que é o Grin, para que serve, como ele é, como o site está organizado e por onde começar (designer, desenvolvedor, quem escreve os textos).
- **Resumo** (`docs/overview.html`, novo): os blocos visuais que estavam no Início.
- **Instalação** (`docs/installation.html`, substitui "Começar"): botões para baixar o .zip e abrir o GitHub, requisitos e navegadores, pastas necessárias, o que incluir no `<head>`, página mínima completa, uso direto sem baixar, tabela de todos os comportamentos em JavaScript, tema e preferências com a API, uso com React/Vue, como mudar tokens, estrutura e convenções. `docs/getting-started.html` redireciona para ela.
- Todo bloco de código dos guias tem botão Copiar.
- A busca inclui Início, Resumo e Instalação.

## 2.9 · 20/11/2026
- Barra lateral com dois níveis de importância: os lugares do produto em cima; ajuda, ajustes e conta embaixo, separados por uma linha, em texto menor e mais discreto (`.sidebar-footer` com `.nav-item.small`).
- Novos: `.nav-divider` (separa grupos sem título) e `.nav-sub` (subitens com trilho fino e o atual marcado em verde, como Tutoriais › Importar convidados).

## 2.8 · 20/11/2026
- Slider com marcas (`data-stops`): o botão acompanha o arraste sem saltos e, ao soltar, desliza em 180 ms até a marca mais próxima; as setas do teclado pulam de marca em marca. Antes ele pulava de 12,5 em 12,5 e o tamanho da fonte mudava a cada movimento, o que travava a página.
- Tamanho da fonte (menu Aparência) muda uma vez, ao soltar o slider.
- Correção: `theme.js` disparava "change" no slider ao sincronizar e podia entrar em repetição.
- Uma busca só: fica o campo do topo (e ⌘K); saiu o da barra lateral.

## 2.7 · 20/11/2026
- Barra lateral recolhível como comportamento do componente (`components/sidebar/sidebar.js`): botão redondo na borda (ou qualquer `[data-sidebar-toggle]`), largura animada, escolha guardada em `grin-sidebar`, nome de cada item como tooltip quando recolhida, títulos de grupo viram uma linha. Abaixo de 1100 px se recolhe sozinha se a pessoa não escolheu; no celular nunca fica só com ícones.
- Em 1024 px, com a barra recolhida, a tabela do exemplo de lista cabe inteira.
- Vale na documentação e nos exemplos (lista, formulário, tutorial).

## 2.6 · 20/11/2026
Revisão de todas as páginas em 390, 768, 1024, 1200, 1440, 1920 e 2560 px.
- Telas grandes: o conteúdo do app cresce até 1440 px (`--size-content`, era 1120) e depois fica centralizado; páginas de leitura param em 1120 px, também centralizadas. Antes ficava tudo encostado à esquerda.
- Quatro indicadores nunca ficam 3 + 1: uma linha de quatro, ou duas de dois abaixo de 1100 px.
- Página inicial entre 960 e 1100 px: dois blocos por linha.
- Celular: tabelas da documentação viram blocos empilhados (nada cortado); a tabela do bloco da página inicial mostra só nome e situação; o topo do exemplo de apresentação cabe em 375 px.
- Exemplo de apresentação usava `.steps` próprio, que agora colide com o stepper do Grin: renomeado para `.how`.

## 2.5 · 20/11/2026
- Novo componente: slider (`input.slider[type=range]`, `slider.js`), com valor ao lado, pontas "A" pequena e grande e marcas por passo. Total: 25 componentes.
- Menu Aparência: o tamanho da fonte agora é um slider (100%, 112,5%, 125%) que aplica enquanto arrasta.
- Popovers e menus calculam o espaço sem a barra de rolagem: o menu Aparência não fica mais cortado embaixo dela.

## 2.4 · 20/11/2026
- Nomes de componentes pelos termos que designers e desenvolvedores usam: Acordeão (era "Seções que abrem"), Stepper (Passos), Texto corrido (Texto longo), Modal e drawer (Diálogo e gaveta), Alerta (Aviso), Badge, status e avatar (Selo), Card e indicador (Cartão), Campo de formulário, Checkbox, rádio e interruptor (Seleção), Tooltip, popover e termo, Barra de progresso. As classes não mudam.
- Cada componente mostra "Também chamado:" com os outros nomes conhecidos (FAQ, collapse, modal, dropdown, snackbar, stepper, onboarding…), e a busca acha por qualquer um deles.
- Acordeão com animação em todos os navegadores (`accordion.js`): a altura abre e fecha, o conteúdo aparece com um leve deslize, a seta gira e a linha escurece ao tocar. `details[name]` abre um por vez. Com "reduzir movimento", abre direto.
- Correção: ao fechar, o acordeão dava um salto de 20 px no fim. Agora a animação é no `details` inteiro (da altura do título até título + painel), a seta gira já no começo do fechamento e um clique no meio do fechamento reabre de onde está.

## 2.3 · 20/11/2026
- Busca na documentação: botão no topo e na barra lateral, atalho <kbd>⌘K</kbd> (ou <kbd>/</kbd>). Acha componentes, seções, tokens, classes (por exemplo `.btn`) e exemplos; o índice é lido das próprias páginas, então nunca fica desatualizado.
- Tema, alto contraste, densidade e tamanho da fonte saem do topo e vão para um único menu "Aparência".
- Página inicial com 14 blocos novos: campo, aviso e toast, navegação, diálogo, menu, passos e progresso, tour, termo, seções que abrem, estado vazio, ícones, raio e sombra, acessibilidade (contraste calculado no tema atual) e tela de referência.
- Busca: sem texto, mostra tudo agrupado na ordem da barra lateral (Componentes, Fundamentos, Padrões, Acessibilidade, Começar, Exemplos) e em ordem alfabética dentro de cada grupo; com texto, primeiro os títulos que começam com a busca, depois os que a contêm, depois classes e texto. Todas as linhas com a mesma altura (título e uma linha de detalhe).
- Menu Aparência não sai mais da tela com a fonte em 125%.
- `theme.js`: `[data-contrast-toggle]` também funciona num interruptor (checkbox). Ícones novos: `sliders`, `corner-down-left`.

## 2.2 · 20/11/2026
**Tela de referência: 1200 px.** Tudo é desenhado e conferido primeiro nesta largura.
- Barra lateral de 248 px (era 272): sobram 952 px para o conteúdo. Quatro indicadores cabem numa linha e a tabela de seis colunas não rola de lado.
- Novos tokens `--size-screen` (1200 px), `--size-content` (1120 px, conteúdo para de crescer em telas maiores) e `--size-prose` (72ch).
- Tabela com margens internas de 12 px (20 px nas bordas) e `td.wrap` para texto longo que pode quebrar linha.
- Título e ações da página lado a lado na tela de referência.

**Tipografia.** Nova seção "Hierarquia" em Fundamentos: cada nível (sobretítulo, título da página, descrição, seção, diálogo, subseção, texto, rótulo, dica, número, código) com tag, tamanho, peso, entrelinha, cor e exemplo, e as regras de uso dos títulos. `.text-sm` passa a 14 px (era 12) e entra `.lead`.

**Componentes para tutoriais e ajuda** (8 novos, total 24):
- Texto longo (`.prose`): largura de leitura, espaço entre títulos, listas, citação, código, figura e lista de definições.
- Passos (`.steps`, vertical e horizontal), com estados feito e atual.
- Seções que abrem (`.accordion`), com `details` nativo e altura animada.
- Progresso (`.progress`, com valor ou sem fim conhecido).
- Dica de ferramenta (`data-tooltip`), popover com botão de ajuda (`.help-button`) e termo com definição (`.term`), em `popover.js`.
- Glossário (`.glossary`) com índice de letras fixo e busca, em `glossary.js`.
- Índice da página (`.toc`) que marca a seção sendo lida, em `toc.js`.
- Tour guiado (`startTour()` em `tour.js`): véu com recorte no ponto mostrado, cartão com passo, barra de progresso, voltar e próximo, teclado e Esc.
- Novo exemplo: `examples/tutorial.html`. Novos ícones: `help-circle`, `arrow-left`, `arrow-right`, `lightbulb`, `book-open`, `map`, `clock`.

## 2.1 · 20/11/2026
- Alto contraste separado do tema: `data-contrast="more"` funciona no claro e no escuro (novo `tokens/themes/high-contrast-dark.json`). Trocar entre claro e escuro mantém o alto contraste. `data-contrast="normal"` desliga mesmo se o sistema pedir mais contraste.
- `theme.js`: `setContrast()`, `getContrast()`, `effectiveContrast()` e o botão `[data-contrast-toggle]`. O antigo `data-theme="hc"` (e `?theme=hc`) vira claro com alto contraste.
- Página inicial com painel de blocos feitos com os componentes reais.
- `check-contrast.mjs` confere os quatro temas.

## 2.0 · 20/11/2026
Novo visual, mais amplo e legível.

**Fundamentos**
- Neutros quase sem matiz (antes com viés verde), no claro e no escuro. O verde da marca fica para ação principal, item atual e marca.
- Densidade confortável passa a ser o padrão: controles de 44 px e texto de 16 px. A compacta (36 px, 14 px) vale com `data-density="compact"`.
- Raios maiores: 6, 10, 12, 16 e 20 px (`--radius-xl` é novo). Sombras mais suaves e a nova `--shadow-control` (leve relevo na base dos botões).
- Títulos maiores: h1 32 px, h2 24 px, h3 18 px.
- Movimento: 140, 220 e 320 ms e a nova curva `--ease-spring`, que passa um pouco do ponto e volta. Desligado com "reduzir movimento".
- Sai a faixa verde do topo (`.brand-bar`).

**Componentes**
- Abas como trilho com uma peça branca que desliza até a aba escolhida (`tabs.js`); no celular quebram em duas colunas em vez de rolar de lado.
- Casinha de marcar e rádio próprios, com o visto desenhado com um pequeno salto; interruptor maior.
- Indicador com ícone em destaque (`.stat-icon`) e comparação em pílula (`.delta`).
- Novos: avatar com iniciais (`.avatar`), célula principal com avatar e segunda linha (`.cell-main`), cabeçalho e barra de ferramentas da tabela (`.table-header`, `.table-toolbar`), páginas numeradas (`.pages`), tabela que vira lista de cartões no celular (`.table-cards`), resumo de números do registro (`.facts`), ícone do diálogo (`.dialog-icon`), cartão da conta na barra lateral (`.account`), trilha de navegação (`.breadcrumb`) e descrição da página (`.page-description`).
- Tabela dentro de um cartão, com linhas de 64 px; gaveta flutuante com cantos arredondados; véu desfocado atrás de diálogo e gaveta; toast que entra com salto e sai suavemente.
- Logotipo: o triângulo fica centrado na altura das maiúsculas.

## 1.1.1 · 19/11/2026
- Marca do Grin: triângulo equilátero verde antes da palavra, com altura de 2/3 da altura das maiúsculas (0,473 em), apoiado na linha de base. Substitui o quadrado com G, também no favicon.
- Tipografia: base de 16 px e só tamanhos pares (10, 12, 14, 16, 18, 20, 24, 32, 40). Saíram 11, 13, 15 e 30 px; `--text-md` e `--text-body` deixaram de existir. Controles: 14 px na densidade compacta, 16 px na confortável.
- Página inicial volta ao formato das demais páginas da documentação: o que é, conteúdo, instalação e princípios.
- Documentação no celular: a barra lateral virou uma gaveta aberta pelo botão do topo, em vez de uma faixa de links.
- Tema e densidade por seção: `data-theme` e `data-density` agora valem em qualquer elemento, não só na raiz.

## 1.1 · 19/11/2026
Revisão completa de design e de organização.

**Visual**
- Tipografia: Geist e Geist Mono (variáveis, com algarismos tabulares), servidas do próprio repositório em `assets/fonts`. Saiu a Public Sans.
- Cor: seis escalas de 12 passos em OKLCH (gray, green, teal, blue, amber, red), em claro e escuro, com papéis fixos por passo. Neutros quase cinza com leve viés verde. Tema escuro quase preto. A marca continua `#8dc63f`.
- Raios 4, 6, 8 e 12 px; quatro níveis de sombra; três durações de movimento.
- Componentes refinados: botões com sombra leve e hover mais claro, campos com hover, chips em pílula, selos menores, tabela com linhas de 40 px e números tabulares, diálogo com rodapé destacado, menus e toasts mais compactos. Faixa da marca de 6 para 3 px.
- Novos componentes: abas (com teclado) e interruptor. Novos: grupo de botões, opção com descrição, filtro de gravidade, barra de paginação.

**Organização**
- Classes renomeadas para um padrão único em inglês (bloco, partes com hífen, variações como classe extra; tons `crit`, `warn`, `info`, `ok`, `brand`).
- JavaScript e nomes de ícones em inglês (`icon()`, `paintIcons()`, `setTheme()`, `toast(text, { type, action, onAction })`). Tema guardado em `grin-theme`; `?theme=` na URL.
- Documentação reorganizada: visão geral, Começar (novo), Fundamentos com valores ao vivo e escalas, Componentes com exemplo, código, classes e quando usar, Padrões e Acessibilidade.
- Nova verificação `tools/check-markup.mjs`: toda classe usada existe no CSS e todo ícone existe.
- `AGENTS.md` com as regras para agentes de IA; `CLAUDE.md` passa a apontar para ele.

## 1.0 · 19/11/2026
- Primeira versão: tokens em três camadas, temas claro, escuro e alto contraste, duas densidades, 14 componentes, 3 exemplos e 4 guias.
