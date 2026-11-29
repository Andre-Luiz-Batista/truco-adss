# Casos de Uso

## UC-001 — Iniciar partida

**Objetivo**

Iniciar partida.

**Ator principal**

Jogador humano.

**Pré-condições**

A página está aberta e não há partida em andamento.

**Gatilho**

O jogador escolhe iniciar uma partida.

**Pós-condições de sucesso**

A primeira mão está aberta em 0 a 0.

**Fluxo principal**

1. O sistema coloca o jogador e os três bots nos assentos fixos e inicializa o placar em 0 a 0.
2. O sistema sorteia quem abre, distribui as cartas e revela a vira.
3. O sistema apresenta a mesa ao jogador e indica o primeiro a jogar. Se for um bot, executa sua ação conforme o UC-002 ou UC-003.

**Fluxos alternativos e exceções**

**A1 — Nova partida após o resultado final (passo 1).** O sistema descarta o estado da partida concluída e segue o fluxo principal.

**Regras de negócio relacionadas**

RN-001, RN-002, RN-003, RN-010, RN-011

**Requisitos relacionados**

RF-001, RF-002, RF-007

---

## UC-002 — Jogar uma carta

**Objetivo**

Jogar uma carta.

**Ator principal**

Jogador da vez.

**Pré-condições**

Há uma mão ativa, sem decisão pendente, com carta disponível para o jogador.

**Gatilho**

O jogador escolhe uma carta disponível.

**Pós-condições de sucesso**

A carta é consumida e o sistema apresenta a próxima vez ou o resultado.

**Fluxo principal**

1. O jogador escolhe uma carta para jogar aberta.
2. O sistema valida a vez e a disponibilidade da carta e registra a jogada.
3. O sistema revela a carta e passa a vez ao próximo assento. Na quarta jogada, apura e apresenta o resultado da rodada.
4. Se a mão continuar, o sistema identifica o próximo abridor. Se terminar, aplica a pontuação e apresenta o resultado antes de prosseguir conforme A2.

**Fluxos alternativos e exceções**

**A1 — Carta coberta (passo 1).** Em rodada elegível, o jogador pode optar por cobrir a carta. O sistema a consome sem revelá-la aos demais e aplica a RN-005 na apuração.

**A2 — Fim de mão (passo 4).** Com partida encerrada, o sistema mostra o placar final e a dupla vencedora. Caso contrário, prepara a próxima mão e disponibiliza seu estado, incluindo a consulta do UC-004 ou as jogadas do UC-005 quando aplicáveis.

**E1 — Jogada inválida (passo 2).** O sistema informa o motivo e preserva o estado.

**Regras de negócio relacionadas**

RN-002, RN-003, RN-004, RN-005, RN-006, RN-010, RN-011

**Requisitos relacionados**

RF-002, RF-003, RF-006, RF-007, RF-008

---

## UC-003 — Solicitar e responder a aumento

**Objetivo**

Solicitar e responder a aumento.

**Ator principal**

Jogador da vez.

**Atores secundários**

Representante da dupla desafiada, que pode mudar durante a negociação.

**Pré-condições**

Mão comum, sem pedido pendente, com próximo aumento permitido à dupla.

**Gatilho**

O jogador solicita o próximo valor antes de jogar.

**Pós-condições de sucesso**

O jogo retoma a vez suspensa ou encerra a mão por recusa.

**Fluxo principal**

1. O sistema valida o pedido e suspende a vez, informando valor confirmado e valor solicitado.
2. O representante da dupla desafiada aceita.
3. O sistema confirma o novo valor e libera a vez do jogador que iniciou a negociação.

**Fluxos alternativos e exceções**

**A1 — Correr (passo 2).** O sistema encerra a mão, dá à dupla autora do pedido pendente o valor confirmado e aplica UC-002 A2.

**A2 — Aumentar (passo 2).** Se houver valor seguinte, o sistema confirma o valor recebido, registra o novo pedido, troca a dupla desafiada e retorna ao passo 2.

**E1 — Pedido ou resposta inválida (passos 1 e 2).** O sistema rejeita a ação sem alterar o estado, inclusive quando o pedido já tiver sido respondido.

**Regras de negócio relacionadas**

RN-007, RN-008, RN-009, RN-010, RN-011

**Requisitos relacionados**

RF-004, RF-006, RF-007, RF-008

---

## UC-004 — Decidir mão de onze

**Objetivo**

Decidir mão de onze.

**Ator principal**

Representante da dupla com 11 pontos.

**Pré-condições**

Cartas distribuídas e exatamente uma dupla com 11 pontos.

**Gatilho**

O sistema abre a consulta antes da primeira jogada.

**Pós-condições de sucesso**

A mão começa a valer 3 ou termina com 1 ponto para a dupla adversária.

**Fluxo principal**

1. O sistema indica a consulta na mesa e, se a pessoa estiver na dupla com 11, mostra as seis cartas da dupla.
2. O representante escolhe jogar.
3. O sistema registra a decisão, encerra a consulta e libera a primeira jogada com valor confirmado de 3.

**Fluxos alternativos e exceções**

**A1 — Correr (passo 2).** O sistema aplica 1 ponto à dupla adversária e segue UC-002 A2.

**E1 — Decisão inválida (passo 2).** O sistema rejeita resposta de quem não representa a dupla com 11 ou dirigida a uma consulta já encerrada, preservando o estado.

**Regras de negócio relacionadas**

RN-002, RN-004, RN-008, RN-010, RN-011

**Requisitos relacionados**

RF-002, RF-005, RF-006, RF-007, RF-008

---

## UC-005 — Disputar mão de ferro

**Objetivo**

Disputar mão de ferro.

**Ator principal**

Jogador da vez.

**Pré-condições**

Placar em 11 a 11 e cartas distribuídas.

**Gatilho**

Chega a vez do jogador durante a mão de ferro.

**Pós-condições de sucesso**

A vez avança, a partida termina ou começa nova mão de ferro.

**Fluxo principal**

1. O sistema mostra posições disponíveis sem revelar as cartas e indica a vira.
2. O jogador escolhe uma posição. O sistema valida a escolha, revela a carta e aplica os passos 3 e 4 do UC-002.
3. Quando a apuração determinar uma vencedora, o passo 4 atribui 1 ponto e o fluxo UC-002 A2 exibe o resultado final.

**Fluxos alternativos e exceções**

**A1 — Três empates (passo 2).** O sistema mantém 11 a 11 e inicia outra mão de ferro, com abertura no assento seguinte ao abridor anterior.

**E1 — Escolha inválida (passo 2).** Aplica-se UC-002 E1. Aumentos permanecem indisponíveis.

**Regras de negócio relacionadas**

RN-002, RN-003, RN-005, RN-006, RN-009, RN-010, RN-011

**Requisitos relacionados**

RF-002, RF-003, RF-006, RF-007, RF-008
