# Guia de estilo do Truco Paulista

## Direção visual

A partida acontece em uma mesa de quintal brasileira no fim da tarde. A madeira quente enquadra o feltro verde. A luz âmbar e os painéis creme deixam a mesa acolhedora. As cartas em pixel art dão o tom retrô. Use contornos bem marcados, sombras curtas e retratos cartoon com formas simples para acompanhar o baralho.

A composição segue a vista aérea de uma mesa de cartas. Os parceiros ficam em lados opostos, e cada jogada aparece diante do assento de origem. A referência enviada orienta a distribuição sobre o feltro. A posição dos quatro assentos também pode ser vista no guia da [American Contract Bridge League](https://www.acbl.org/learn/).

## Paleta inicial

| Uso | Cor |
| --- | --- |
| Feltro da mesa | Verde `#25483B` |
| Moldura e fundo | Marrom `#462E28` |
| Painéis claros e texto sobre a mesa | Creme `#FFF3D8` |
| Texto sobre painéis claros | Marrom escuro `#292019` |
| Foco e destaques | Âmbar `#F7C66C` |

Use âmbar com texto escuro para o destaque principal. Identifique vez, resultado, dupla e disponibilidade com texto ou símbolos rotulados, conforme o RNF-003. A textura do feltro e da madeira deve ficar discreta sob textos e cartas.

Use uma fonte arredondada para títulos e placar, como Bricolage Grotesque, e uma fonte simples para ações e mensagens, como Nunito. Preveja fontes do sistema como alternativa.

## Organização da mesa

- **Topo.** Coloque o placar dentro da moldura, no topo do feltro. Ali também ficam o tipo de mão, a rodada e o valor confirmado. Dispense o título acima da mesa.
- **Posições.** Na ordem de jogo, o assento 0 fica embaixo, o 1 à direita, o 2 acima e o 3 à esquerda. Os bots têm retrato, nome e um leque de versos que diminui a cada jogada. Coloque o leque à direita dos retratos de Choma e Bia e à esquerda do retrato de Nando. Centralize o retrato sobre o nome e deixe pelo menos 10 px entre o leque e o retrato. As cartas da pessoa identificam o assento inferior.
- **Centro.** Coloque a vira parcialmente sob o monte central, com valor e naipe legíveis. Disponha as jogadas ao redor desse monte na direção do assento de origem, com espaço entre as cartas jogadas e o monte. As cartas jogadas devem ser maiores que as do monte. Mantenha “Vira” como rótulo de acessibilidade. Preserve a indicação da manilha e o rótulo “Coberta” quando necessário.
- **Base.** Posicione a mão da pessoa junto à borda inferior. Mantenha os resultados no canto inferior esquerdo e os pedidos e respostas no canto inferior direito, sobre o feltro. Em telas estreitas, use uma faixa abaixo da mão para os resultados e as decisões. Em telas baixas, compacte os espaços e as cartas para manter o placar e as ações no campo de visão.

## Cartas e bots

- **Baralho.** Use o Pixel Cards, de Jfred, licenciado em CC0. Aproveite as 40 faces do truco (A, 2 a 7, J, Q e K dos quatro naipes) e escolha um único verso do pacote para todas as cartas ocultas. Preserve as proporções de 50 × 75 da arte e use escala sem suavização para manter os pixels nítidos. [Pixel Cards](https://jfredd.itch.io/pixel-cards)
- **Seleção.** Ao selecionar uma carta, eleve-a cerca de 8 px acima da linha das demais e mantenha seu assento na fileira. Mostre as ações imediatamente abaixo da carta selecionada. Reserve espaço para os botões, mantendo as outras cartas visíveis e selecionáveis. Se a pessoa selecionar outra carta, apenas a nova fica elevada e recebe os botões.
- **Confirmação.** Selecionar a carta prepara a jogada. O botão “Jogar aberta” confirma a jogada aberta. Quando a regra permitir, “Jogar coberta” aparece no mesmo grupo e confirma a jogada coberta. Na mesa, a carta coberta aparece pelo verso com o rótulo “Coberta”.
- **Bots.** Use retratos cartoon pequenos, com nome e identificação do parceiro. Uma alteração breve de expressão basta para marcar um aumento ou o resultado de uma mão. Reserve o espaço dos retratos para que as reações não desloquem cartas ou controles.

## Estados da partida

| Estado | Tratamento na interface |
| --- | --- |
| Turno da pessoa | Realce a mão da pessoa. No canto inferior direito, mostre “Pedir truco”, “Pedir seis”, “Pedir nove” ou “Pedir doze” conforme a jogada disponível. |
| Aumento recebido | Identifique quem pediu e o valor solicitado junto aos botões. O valor confirmado permanece no topo. Exiba “Aceitar”, “Correr” e, quando disponível, “Pedir [próximo valor]”. |
| Mão de onze | Durante a decisão da própria dupla, separe as cartas da pessoa das cartas do parceiro com rótulos. Mostre “Jogar por 3” e “Correr”. Informe ao lado dos botões que a recusa dá um ponto aos adversários. Retire a consulta ao confirmar a decisão. |
| Mão de ferro | Mantenha a vira pública. Mostre as cartas próprias pelo verso, com rótulos como “Carta da posição 2”. A seleção eleva o verso e mostra apenas “Jogar carta” abaixo dele. Revele a carta quando chegar à mesa. |
| Resultado | Exiba quem ganhou e quantos pontos marcou, ou “Mão empatada”. No fim da partida, mostre a dupla vencedora, o placar final e “Nova partida”. |

## Movimento e interação

Use movimentos curtos para mostrar o caminho da carta até a mesa e um destaque leve para marcar a apuração. Dê tempo para perceber a ação dos bots, mantendo cada resultado disponível para leitura mesmo após a próxima jogada. Respeite a preferência de movimento reduzido com transições instantâneas e os mesmos sinais de estado.

Permita selecionar cartas e acionar controles com toque, mouse e teclado. Indique o foco de forma visível. Mostre decisões pendentes perto da mão da pessoa, sem encobrir a vira, o placar ou as cartas jogadas.

## Revisão da interface

- Conferir a mesa com três cartas, quatro jogadas e um pedido de aumento em uma tela estreita e em uma tela larga.
- Selecionar a carta central e depois uma das laterais. Conferir que a elevação e os botões acompanham a seleção, ficam visíveis e só oferecem jogadas permitidas.
- Verificar que é possível identificar a vez, a dupla e o resultado com as cores removidas.
- Percorrer uma negociação e uma mão especial usando apenas o teclado.
- Conferir os estados de carta coberta e mão de ferro também nos rótulos de acessibilidade.

As ações e os estados seguem as regras e os requisitos do jogo. [Regras de Negócio](Regras-de-Negocio.md) · [Requisitos](Requisitos.md) · [Casos de Uso](Casos-de-Uso.md)
