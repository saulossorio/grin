# Pendências

Mudanças a incorporar ao Grin. Cada item descreve o comportamento já definido nas telas que o usam e o que falta decidir. Ao implementar um item, tire-o desta lista e anote a mudança no `CHANGELOG.md`.

## Revisão da documentação e dos exemplos

A revisão de 23/12/2026 entrou na 3.39. Faltam estes itens.

- As notas das releases 3.23, 3.10, 3.4 e 2.20 no GitHub citam ferramentas que usam o Grin. O `CHANGELOG.md` já foi corrigido. A correção das notas usa `gh release edit` e precisa do sim do dono do produto.
- Tour guiado, congelado pelo dono do produto.
  - `components/tour/tour.html` diz "A lista filtra enquanto você digita.". O texto de `docs/components.html` usa "durante a digitação".
  - `docs/components.html` tem "Quer conhecer o básico?" no exemplo de tour, em tom de conversa.
  - A documentação coloca o botão do tour no rodapé da barra lateral. Desde a 3.27, a Ajuda é uma página. Falta decidir onde fica a entrada do tour.
  - O verificador de tom não lê `tour.html` até esses textos mudarem.
