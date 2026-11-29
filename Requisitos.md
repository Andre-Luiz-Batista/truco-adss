# Requisitos

## Requisitos funcionais

### RF-001 — Iniciar partida

**Descrição**

O sistema deve montar a mesa automaticamente com uma pessoa e três bots e iniciar em 0 a 0.

**Regras de negócio relacionadas**

RN-001, RN-002, RN-003, RN-010

**Critérios de aceite**

- A ação de iniciar monta as duplas fixas e abre a primeira mão.
- Ao iniciar outra partida depois do resultado final, o placar volta a 0 a 0 e uma nova abertura é sorteada.

**Casos de uso relacionados**

UC-001

---

### RF-002 — Preparar a mão e apresentar a mesa

**Descrição**

O sistema deve distribuir cartas, definir a vira, identificar o tipo de mão pelo placar e apresentar a mesa à pessoa.

**Regras de negócio relacionadas**

RN-002, RN-003, RN-004, RN-008, RN-009

**Critérios de aceite**

- Há 12 cartas distribuídas e uma vira, todas distintas.
- A mesa mostra placar, duplas, vira, rodada, assento da vez ou dupla que deve decidir, valor confirmado quando definido, pedido pendente e ações válidas para a pessoa.
- As cartas e decisões disponíveis respeitam o tipo de mão.

**Casos de uso relacionados**

UC-001, UC-002, UC-004, UC-005

---

### RF-003 — Registrar jogada e resolver rodada

**Descrição**

O sistema deve receber uma escolha de carta com a modalidade permitida, consumir a carta e calcular o resultado quando houver quatro jogadas.

**Regras de negócio relacionadas**

RN-003, RN-004, RN-005, RN-006, RN-009, RN-011

**Critérios de aceite**

- Tentativas fora da vez, com carta indisponível, com modalidade inválida ou durante decisão pendente são rejeitadas.
- Cartas comuns empatam pelo valor.
- Manilhas seguem a ordem dos naipes.
- A próxima abertura segue o resultado da rodada.

**Casos de uso relacionados**

UC-002, UC-005

---

### RF-004 — Negociar aumento

**Descrição**

O sistema deve receber o pedido na vez do jogador e disponibilizar as respostas válidas ao representante da dupla desafiada.

**Regras de negócio relacionadas**

RN-007, RN-008, RN-009, RN-011

**Critérios de aceite**

- Se o pedido inicial for aceito, o valor passa a 3.
- Correr de um pedido de 6 dá 3 à dupla que pediu 6.
- Aceitar 12 retoma a vez original e encerra a possibilidade de aumento.
- Pedidos são rejeitados nas mãos especiais.

**Casos de uso relacionados**

UC-003

---

### RF-005 — Decidir mão de onze

**Descrição**

O sistema deve apresentar a consulta e receber a decisão da dupla com 11 pontos.

**Regras de negócio relacionadas**

RN-008, RN-010, RN-011

**Critérios de aceite**

- Apenas a pessoa decide quando sua dupla está com 11. Quando a dupla adversária está com 11, apenas o bot do assento 1 decide.
- Jogar libera a mão valendo 3.
- Correr dá 1 ao adversário.
- A dupla adversária não pode responder.

**Casos de uso relacionados**

UC-004

---

### RF-006 — Apurar mão e partida

**Descrição**

O sistema deve aplicar o resultado de rodadas ou de negociação, atualizar o placar e preparar a mão seguinte ou exibir a dupla vencedora.

**Regras de negócio relacionadas**

RN-005, RN-006, RN-007, RN-008, RN-009, RN-010

**Critérios de aceite**

- Vitória seguida de empate encerra após duas rodadas.
- Vitórias divididas e empate na terceira dão a mão à primeira vencedora.
- Três empates não pontuam.
- Se uma dupla com 10 ganhar uma mão de 3, a partida termina com 12 para essa dupla.

**Casos de uso relacionados**

UC-002, UC-003, UC-004, UC-005

---

### RF-007 — Comunicar resultado e ações inválidas

**Descrição**

O sistema deve informar se a ação foi aceita ou rejeitada e mostrar o resultado de rodada, mão e partida quando apurados, inclusive se houver transição automática.

**Regras de negócio relacionadas**

RN-004, RN-005, RN-006, RN-007, RN-008, RN-009, RN-010

**Critérios de aceite**

- Uma ação rejeitada deixa cartas, turno, decisões e placar intactos.
- Jogadores podem identificar o resultado da última mão e o motivo, incluindo empate ou recusa, após iniciar a mão seguinte.

**Casos de uso relacionados**

UC-001, UC-002, UC-003, UC-004, UC-005

---

### RF-008 — Executar ações dos bots

**Descrição**

O sistema deve executar automaticamente as jogadas e decisões dos bots pela mesma validação aplicada às ações da pessoa.

**Regras de negócio relacionadas**

RN-003, RN-004, RN-007, RN-008, RN-009, RN-011

**Critérios de aceite**

- Um bot só escolhe entre as opções legais do estado atual e joga cartas abertas.
- Ao chegar a vez da pessoa ou uma decisão de sua dupla, os bots aguardam.
- Um bot pode pedir aumento no próprio turno se a regra permitir, inclusive quando é parceiro da pessoa.
- Decisões da dupla adversária são executadas apenas pelo bot do assento 1.

**Casos de uso relacionados**

UC-002, UC-003, UC-004, UC-005

## Requisitos não funcionais

### RNF-001 — Confidencialidade das cartas

**Categoria**

Privacidade

**Descrição**

As informações apresentadas na página devem respeitar a visibilidade da pessoa. O estado interno da partida local pode conter todas as cartas para calcular as jogadas e os resultados.

**Critério verificável**

Em cada tipo de mão, verificar que o conteúdo exibido, os rótulos de acessibilidade e os dados dos controles visíveis não identificam cartas alheias protegidas, cartas cobertas de bots nem cartas ainda ocultas da pessoa na mão de ferro.

**Requisitos relacionados**

RF-002, RF-003, RF-005, RF-007

---

### RNF-002 — Consistência das ações

**Categoria**

Confiabilidade

**Descrição**

Cada ação válida deve produzir uma única transição completa. O estado exibido e as opções dos bots devem corresponder ao estado atual da partida.

**Critério verificável**

Ao repetir uma jogada ou decisão já processada, verificar que a carta não volta à mão, a vez não avança novamente e a pontuação não duplica. Ao apresentar respostas incompatíveis ao mesmo pedido ou à mesma consulta, apenas uma pode produzir efeito. Um comando atrasado de uma mão ou decisão encerrada não altera a atual.

**Requisitos relacionados**

RF-003, RF-004, RF-005, RF-006, RF-007, RF-008

---

### RNF-003 — Clareza do estado da mesa

**Categoria**

Usabilidade

**Descrição**

O jogador deve identificar cartas abertas, cartas ocultas, dupla, placar, fase e ações disponíveis. Informações essenciais têm indicação textual ou símbolo com rótulo e não dependem apenas de cor.

**Critério verificável**

Conferir nos estados de jogada, aumento pendente, consulta, mão de ferro e fim de partida se as informações e ações pertinentes são distinguíveis com as cores removidas.

**Requisitos relacionados**

RF-002, RF-004, RF-005, RF-007
