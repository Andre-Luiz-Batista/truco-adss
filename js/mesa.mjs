import { criarJogo, DUPLAS, JOGADORES } from './regras.mjs';

const jogo = criarJogo();
const porId = id => document.getElementById(id);
const tiposDeMao = { comum: 'Mão comum', onze: 'Mão de onze', ferro: 'Mão de ferro' };
const nomesDeAumento = { 3: 'truco', 6: 'seis', 9: 'nove', 12: 'doze' };
const arquivosDeNaipe = { ouros: 'diamonds', espadas: 'spades', copas: 'hearts', paus: 'clubs' };
const valoresFalados = { A: 'Ás', J: 'Valete', Q: 'Dama', K: 'Rei' };
const parceiros = ['Sua dupla', 'Outra dupla', 'Seu parceiro', 'Outra dupla'];
let estado = jogo.visao();
let selecionada = null;
let temporizador;

const pontos = n => n + (n === 1 ? ' ponto' : ' pontos');
const nomeDaCarta = carta => (valoresFalados[carta.valor] ?? carta.valor) + ' de ' + carta.naipe;

function imagemDaCarta(carta, rotulo) {
  const arquivo = carta
    ? arquivosDeNaipe[carta.naipe] + '/' + carta.valor + '.png'
    : 'backs/green.png';
  return '<img class="carta" src="assets/cartas/' + arquivo + '" alt="' + rotulo + '" draggable="false">';
}

function botao(id, texto, acao, extra = '', posicao) {
  return '<button type="button" id="' + id + '" class="botao ' + extra + '" data-acao="' + acao
    + '" data-revisao="' + estado.revisao + '"'
    + (posicao === undefined ? '' : ' data-posicao="' + posicao + '"')
    + '>' + texto + '</button>';
}

function assento(vez, mao, posicao, animar) {
  const alvo = porId('assento-' + posicao);
  const ativo = estado.fase === 'jogada' && vez === posicao;
  const decidindo = ['pedido', 'consulta'].includes(estado.fase) && vez === posicao;
  const reagindo = animar && mao?.pedido?.assento === posicao;
  const contagem = mao?.contagens[posicao] ?? 0;
  alvo.classList.toggle('ativo', ativo || decidindo);
  alvo.innerHTML = '<div class="retrato retrato-' + posicao + (reagindo ? ' retrato-reage' : '')
    + '" aria-hidden="true"><span class="cabelo"></span><span class="rosto"></span></div>'
    + '<div class="assento-texto"><strong>' + JOGADORES[posicao] + '</strong><span>' + parceiros[posicao]
    + '</span></div><div class="assento-info">'
    + (ativo ? '<span class="vez">' + (posicao === 0 ? 'Sua vez' : 'Vai jogar') + '</span>' : '')
    + (decidindo ? '<span class="vez">Vai decidir</span>' : '')
    + '</div><div class="leque" role="img" aria-label="'
    + contagem + (contagem === 1 ? ' carta' : ' cartas') + '">'
    + Array.from({ length: contagem }, () => imagemDaCarta(null, '')).join('') + '</div>';
}

function renderizarCentro(anterior) {
  const { mao } = estado;
  porId('vira').innerHTML = '<span class="somente-leitor">Vira</span>'
    + (mao
      ? imagemDaCarta(mao.vira, nomeDaCarta(mao.vira)) + imagemDaCarta(null, '') + '<span>Manilhas <strong>' + mao.manilha + '</strong></span>'
      : '<span class="espaco-carta" aria-hidden="true">♣</span>');

  porId('jogadas').closest('.centro').classList.toggle('rodada-apurada', mao?.jogadas.length === 4);

  const maoAnterior = anterior?.mao;
  const mesmaRodada = maoAnterior?.numero === mao?.numero && maoAnterior?.rodada === mao?.rodada;
  porId('jogadas').innerHTML = [0, 1, 2, 3].map(posicao => {
    const jogada = mao?.jogadas.find(item => item.assento === posicao);
    const nova = jogada && !(mesmaRodada && maoAnterior.jogadas.some(item => item.assento === posicao));
    if (!jogada) return '';
    const carta = imagemDaCarta(jogada.carta, jogada.coberta ? '' : nomeDaCarta(jogada.carta));
    return '<div class="jogada jogada-' + posicao + (nova ? ' jogada-nova' : '') + '">'
      + '<span class="somente-leitor">' + JOGADORES[posicao] + '</span>'
      + carta + (jogada.coberta ? '<span class="coberta">Coberta</span>' : '') + '</div>';
  }).join('');
}

function renderizarCartas() {
  const { mao, acoes, fase } = estado;
  const cartas = mao?.cartas ?? [];
  const ferro = mao?.tipo === 'ferro';
  const consultas = mao?.cartasParceiro.length;
  porId('mao').innerHTML = '<div class="mao-titulo"><strong>Suas cartas</strong>'
    + (acoes.posicoes?.length ? '<span>' + (ferro ? 'Escolha uma posição' : 'Selecione uma carta') + '</span>' : '')
    + '</div><div class="fileira-cartas">'
    + [0, 1, 2].map(posicao => {
      const item = cartas.find(carta => carta.posicao === posicao);
      if (!item) return '<div class="posicao-carta"></div>';

      const ativa = selecionada === posicao;
      const rotulo = ferro ? 'Carta da posição ' + (posicao + 1) : nomeDaCarta(item.carta);
      const podeJogar = acoes.posicoes?.includes(posicao);
      const imagem = imagemDaCarta(item.carta, podeJogar ? '' : rotulo);
      const controle = podeJogar
        ? '<button type="button" id="carta-' + posicao + '" class="selecionar" data-acao="selecionar" data-posicao="'
          + posicao + '" data-revisao="' + estado.revisao + '" aria-label="' + rotulo
          + '" aria-pressed="' + ativa + '">' + imagem + '</button>'
        : imagem;
      const confirmacao = ativa && podeJogar
        ? '<div class="confirmacao">'
          + botao('jogar', ferro ? 'Jogar carta' : 'Jogar aberta', 'jogar', 'principal', posicao)
          + (acoes.podeCobrir ? botao('cobrir', 'Jogar coberta', 'cobrir', '', posicao) : '')
          + '</div>'
        : '';
      return '<div class="posicao-carta' + (ativa ? ' selecionada' : '') + '">' + controle + confirmacao + '</div>';
    }).join('') + '</div>';

  porId('mao').classList.toggle('mao-jogavel', !!acoes.posicoes?.length);
  porId('mao').classList.toggle('mao-inativa', fase === 'inicio' || fase === 'fim');
  porId('consulta').innerHTML = consultas
    ? '<div class="consulta"><h3>Cartas de Choma, seu parceiro</h3><div>'
      + mao.cartasParceiro.map(({ carta }) => imagemDaCarta(carta, nomeDaCarta(carta))).join('')
      + '</div></div>'
    : '';
}

function descreverMao(resultado) {
  if (!resultado) return 'Aguardando a primeira mão.';
  if (resultado.dupla === null) return 'Mão empatada. Nenhuma dupla pontuou.';
  const motivo = { recusa: ' por recusa do aumento', onze: ' após a recusa da mão de onze', rodadas: ' nas rodadas' };
  return DUPLAS[resultado.dupla] + (resultado.dupla === 0 ? ' marcou ' : ' marcaram ')
    + pontos(resultado.pontos) + motivo[resultado.motivo] + '.';
}

function descreverRodada(resultado) {
  if (!resultado) return '';
  if (resultado.dupla === null) return 'Rodada ' + resultado.numero + ' empatada.';
  return 'Rodada ' + resultado.numero + ' · ' + DUPLAS[resultado.dupla] + (resultado.dupla === 0 ? ' venceu' : ' venceram') + '.';
}

function descreverEstado() {
  const { fase, mao, ator, acoes, vencedora, ultimaMao } = estado;
  if (fase === 'inicio') return {
    titulo: 'A mesa está pronta',
    texto: 'Você e Choma formam uma dupla. Bia e Nando jogam do outro lado. A primeira dupla a chegar a 12 vence.',
    botoes: botao('iniciar', 'Iniciar partida', 'iniciar', 'principal'),
  };
  if (fase === 'fim') return {
    titulo: vencedora === 0 ? 'Sua dupla venceu!' : 'Os adversários venceram!',
    texto: 'Placar final · ' + estado.placar.join(' a '),
    botoes: botao('iniciar', 'Nova partida', 'iniciar', 'principal'),
  };
  if (fase === 'entre-maos') return {
    titulo: 'Mão encerrada', texto: descreverMao(ultimaMao),
  };
  if (fase === 'entre-rodadas') return {
    titulo: 'Rodada encerrada', texto: descreverRodada(mao.ultimaRodada),
  };
  if (fase === 'consulta') return {
    titulo: 'Consulta da mão de onze',
    texto: ator === 0
      ? 'Se correr, os adversários ganham 1 ponto.'
      : 'Os adversários têm 11. Bia decide pela dupla.',
    botoes: ator === 0 ? botao('decidir-jogar', 'Jogar por 3', 'jogar-onze', 'principal')
      + botao('decidir-correr', 'Correr', 'correr') : '',
  };
  if (fase === 'pedido') return {
    titulo: 'Pedido de ' + nomesDeAumento[mao.pedido.valor],
    texto: (mao.pedido.assento === 0 ? 'Você pediu' : JOGADORES[mao.pedido.assento] + ' pediu')
      + ' o aumento para ' + pontos(mao.pedido.valor) + '. '
      + (ator === 0 ? 'Sua dupla decide.' : 'Bia decide pelos adversários.'),
    botoes: ator === 0 ? botao('aceitar', 'Aceitar', 'aceitar', 'principal')
      + botao('correr', 'Correr', 'correr')
      + (acoes.aumento ? botao('aumentar', 'Pedir ' + nomesDeAumento[acoes.aumento], 'aumentar') : '') : '',
  };
  return {
    titulo: ator === 0 ? 'Sua vez' : JOGADORES[ator] + ' vai jogar',
    texto: ator === 0
      ? (mao.tipo === 'ferro'
        ? 'Escolha uma posição. A carta só será revelada na mesa.'
        : 'Selecione uma carta e confirme a jogada.')
      : parceiros[ator] + ' · aguardando a jogada.',
    botoes: acoes.aumento ? botao('pedir', 'Pedir ' + nomesDeAumento[acoes.aumento], 'pedir') : '',
  };
}

function renderizar(anterior) {
  const foco = document.activeElement;
  const idFoco = foco?.matches('button[data-acao]') ? foco.id : null;
  const { mao, placar, ultimaMao, mensagem } = estado;
  const tela = descreverEstado();

  porId('pontos-sua-dupla').textContent = placar[0];
  porId('pontos-adversarios').textContent = placar[1];
  porId('tipo-mao').textContent = mao ? tiposDeMao[mao.tipo] + ' · Rodada ' + mao.rodada : 'Partida até 12';
  const valor = porId('valor-mao');
  valor.hidden = !mao;
  valor.textContent = mao?.valor != null ? 'Mão vale ' + mao.valor
    : mao ? 'Valor em consulta' : '';

  for (const posicao of [1, 2, 3]) assento(estado.ator, mao, posicao, anterior?.mao?.pedido?.valor !== mao?.pedido?.valor);
  renderizarCentro(anterior);
  renderizarCartas();
  porId('titulo-estado').textContent = tela.titulo;
  porId('texto-estado').textContent = tela.texto;
  porId('mensagem').textContent = estado.fase === 'jogada' ? mensagem : '';
  porId('acoes').innerHTML = tela.botoes ?? '';
  porId('ultima-mao').textContent = ultimaMao && estado.fase !== 'entre-maos' ? 'Última mão · ' + descreverMao(ultimaMao) : '';
  porId('ultima-rodada').textContent = estado.fase === 'entre-rodadas' ? '' : descreverRodada(mao?.ultimaRodada);

  if (idFoco) (porId(idFoco) ?? porId('titulo-estado')).focus({ preventScroll: true });
  if (!anterior || anterior.revisao !== estado.revisao) {
    const anuncio = [tela.titulo, tela.texto, mensagem].filter(Boolean).join(' ');
    if (porId('anuncio').textContent !== anuncio) porId('anuncio').textContent = anuncio;
  }
}

function executar(acao) {
  const resultado = jogo.dispatch(acao);
  const erro = porId('erro');
  erro.hidden = resultado.ok;
  erro.textContent = resultado.erro ?? '';
  if (!resultado.ok) return;

  const anterior = estado;
  estado = jogo.visao();
  selecionada = null;
  renderizar(anterior);
  agendar();
}

function agendar() {
  clearTimeout(temporizador);
  const acao = jogo.proximaAcaoAutomatica();
  if (!acao) return;

  const intervalo = { 'entre-maos': 1550, 'entre-rodadas': 1100, consulta: 1300, pedido: 1300 };
  temporizador = setTimeout(() => executar(acao), intervalo[estado.fase] ?? 650);
}

document.querySelector('main').addEventListener('click', evento => {
  const controle = evento.target.closest('button[data-acao]');
  if (!controle) return;

  const revisao = Number(controle.dataset.revisao);
  const acao = controle.dataset.acao;
  if (acao === 'selecionar') {
    const posicao = Number(controle.dataset.posicao);
    if (revisao === estado.revisao && estado.acoes.posicoes?.includes(posicao)) {
      selecionada = selecionada === posicao ? null : posicao;
      renderizar(estado);
    }
    return;
  }

  const base = { revisao, assento: 0 };
  if (acao === 'iniciar' || acao === 'pedir') {
    executar({ ...base, tipo: acao });
  } else if (acao === 'jogar' || acao === 'cobrir') {
    executar({ ...base, tipo: 'carta', posicao: Number(controle.dataset.posicao), coberta: acao === 'cobrir' });
  } else {
    executar({ ...base, tipo: 'responder', resposta: acao === 'jogar-onze' ? 'jogar' : acao });
  }
});

renderizar();
