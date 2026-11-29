# Regras de Negócio

Estas regras especificam uma partida de truco paulista entre duas duplas. **Partida** é a disputa até 12 pontos. **Mão** é a disputa iniciada por uma distribuição. **Rodada** é a sequência de quatro jogadas. **Vira** é a carta pública que define as manilhas.

## RN-001 — Mesa, duplas e placar

**Regra**

A partida começa em 0 a 0 com uma pessoa e três bots em posições fixas. A pessoa ocupa o assento 0 e tem como parceiro o bot do assento 2. Os bots dos assentos 1 e 3 formam a dupla adversária. A ordem de jogo é 0 → 1 → 2 → 3 → 0. Uma mão tem até três rodadas. Cada rodada tem uma jogada por assento.

**Requisitos relacionados**

RF-001

---

## RN-002 — Distribuição e abertura

**Regra**

Na primeira mão, sorteia-se a posição de abertura com chances iguais. A cada nova mão, inclusive após empate ou recusa, abre o assento seguinte ao que abriu a anterior. Em cada mão, reúnem-se e embaralham-se as 40 cartas (4, 5, 6, 7, Q, J, K, A, 2 e 3 de cada naipe). Distribui-se uma carta por assento na ordem de jogo, começando pelo abridor, por três passagens. A próxima carta é a vira, revelada a todos. As 27 restantes ficam fora da mão.

**Requisitos relacionados**

RF-001, RF-002

---

## RN-003 — Força das cartas

**Regra**

A força normal, da menor para a maior, segue 4 → 5 → 6 → 7 → Q → J → K → A → 2 → 3. As quatro cartas do valor seguinte ao da vira nesse ciclo são as manilhas (após 3 vem 4). Qualquer manilha supera qualquer carta normal. Entre manilhas, a força crescente é ouros → espadas → copas → paus. Naipe de carta normal é irrelevante.

**Requisitos relacionados**

RF-001, RF-002, RF-003, RF-008

---

## RN-004 — Jogada e visibilidade

**Regra**

Joga apenas o assento da vez, usando uma carta ainda disponível. A jogada comum revela a carta. A partir da segunda rodada, o jogador pode escolher jogá-la coberta. Ela é consumida, fica oculta até o fim da partida para os demais e tem força inferior a qualquer carta aberta. Em mão de ferro vale a RN-009. Fora das exceções descritas, cada jogador vê somente suas próprias cartas ainda disponíveis, a vira e as cartas abertas jogadas.

**Requisitos relacionados**

RF-002, RF-003, RF-007, RF-008

---

## RN-005 — Resultado da rodada

**Regra**

Depois de quatro jogadas, somente as cartas abertas de maior força determinam o resultado. Se pertencem a uma só dupla, ela ganha e o primeiro assento que jogou uma dessas cartas abre a próxima rodada. Se pertencem a ambas as duplas ou se todas as cartas foram cobertas, há empate e o mesmo assento abre a próxima rodada. Após cada jogada que não encerra a rodada, a vez vai ao próximo assento.

**Requisitos relacionados**

RF-003, RF-006, RF-007

---

## RN-006 — Resultado da mão

**Regra**

Após duas rodadas, se os resultados forem duas vitórias da mesma dupla ou uma vitória e um empate, essa dupla vence a mão. Se houver uma vitória para cada dupla ou dois empates, disputa-se a terceira rodada. Vitória na terceira decide nesses dois cenários. Se a terceira empatar, vence quem ganhou a primeira, se houve vencedor. Três empates encerram a mão sem pontuar. O desempate segue esse critério também após pedidos de aumento.

**Requisitos relacionados**

RF-003, RF-006, RF-007

---

## RN-007 — Truco, seis, nove e doze

**Regra**

A mão comum começa valendo 1. Antes de jogar sua carta, o assento da vez pode solicitar o próximo valor da sequência 1 → 3 → 6 → 9 → 12. A partir de 3, apenas a dupla que aceitou o último aumento pode solicitar o próximo. Um pedido suspende a jogada original. O representante da dupla desafiada, definido na RN-011, decide. Cada pedido admite uma única resposta válida.

| Resposta | Consequência |
| --- | --- |
| Aceitar | Confirma o valor solicitado e devolve a vez ao assento que estava para jogar quando o primeiro pedido abriu a negociação. |
| Correr | Encerra a mão. A dupla autora do pedido pendente recebe o último valor confirmado. |
| Aumentar | Confirma o valor recebido, solicita imediatamente o próximo e passa a resposta à outra dupla. A jogada original continua suspensa. |

Quando o pedido vale 12, só cabe aceitar ou correr. Exemplo: correr de um pedido inicial de 3 dá 1 ponto. Retrucar de 3 para 6 e depois receber uma recusa dá 3 pontos à dupla que pediu 6.

**Requisitos relacionados**

RF-004, RF-006, RF-007, RF-008

---

## RN-008 — Mão de onze

**Regra**

Se exatamente uma dupla começa a mão com 11 pontos, os dois parceiros dessa dupla podem ver as seis cartas dela durante a consulta. Seu representante, definido na RN-011, decide pela dupla. Jogar fixa o valor em 3, encerra a consulta e libera a primeira jogada. Correr encerra a mão e dá 1 ponto à dupla adversária. Aumentos ficam indisponíveis para ambas as duplas.

**Requisitos relacionados**

RF-002, RF-004, RF-005, RF-006, RF-007, RF-008

---

## RN-009 — Mão de ferro

**Regra**

Em 11 a 11, a mão é obrigatória, vale 1 ponto e não admite aumentos. A vira fica pública. Cada jogador escolhe uma posição entre suas cartas ainda disponíveis sem conhecer o conteúdo. A carta escolhida é revelada na mesa e conta normalmente. Não há jogada coberta opcional. Se todas as rodadas empatarem, repete-se a mão de ferro com nova distribuição e rotação da abertura.

**Requisitos relacionados**

RF-002, RF-003, RF-004, RF-006, RF-007, RF-008

---

## RN-010 — Pontuação e encerramento

**Regra**

A dupla vencedora da mão recebe os pontos devidos uma única vez. Se a soma atingir ou ultrapassar 12, a partida termina com essa dupla vencedora e o placar final exibe 12 para ela. Caso contrário, inicia-se automaticamente outra mão conforme o placar atualizado. Uma mão sem vencedor mantém o placar. Encerrada a partida, o jogador pode iniciar outra com novo placar e novo sorteio. Ações da partida concluída são inválidas.

**Requisitos relacionados**

RF-001, RF-005, RF-006, RF-007

---

## RN-011 — Representação das duplas e ação dos bots

**Regra**

A pessoa responde aos pedidos de aumento dirigidos à sua dupla e decide se ela joga ou corre na mão de onze. Na dupla adversária, o bot do assento 1 toma essas decisões. A representação se aplica somente às decisões da dupla. Nos turnos de carta, cada assento joga por si e pode pedir aumento quando tiver direito, inclusive o bot parceiro.

Quando for sua vez, o bot escolhe por sorteio entre jogar e pedir o próximo aumento, se esse pedido for permitido. Se escolher jogar, sorteia uma carta disponível, ou uma posição disponível na mão de ferro, e a joga aberta. Quando precisar decidir pela dupla, sorteia entre as respostas válidas. Cada opção do mesmo sorteio tem a mesma chance. A escolha usa somente as opções disponíveis ao bot, sem usar valores de cartas ocultas. Os bots avançam automaticamente até chegar uma ação da pessoa ou terminar a partida.

**Requisitos relacionados**

RF-003, RF-004, RF-005, RF-008
