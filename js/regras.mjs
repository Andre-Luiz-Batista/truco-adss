export const JOGADORES = ['Você', 'Bia', 'Choma', 'Nando'];
export const DUPLAS = ['Sua dupla', 'Adversários'];
export const VALORES = ['4', '5', '6', '7', 'Q', 'J', 'K', 'A', '2', '3'];
export const NAIPES = ['ouros', 'espadas', 'copas', 'paus'];

const AUMENTOS = [1, 3, 6, 9, 12];
const BARALHO = VALORES.flatMap(valor => NAIPES.map(naipe => ({ valor, naipe })));

const duplaDe = assento => assento % 2;
const proximoAssento = assento => (assento + 1) % JOGADORES.length;
const proximoValor = valor => AUMENTOS[AUMENTOS.indexOf(valor) + 1];

function sortear(opcoes, aleatorio) {
  return opcoes[Math.floor(aleatorio() * opcoes.length)];
}

function distribuir(abridor, aleatorio) {
  const baralho = [...BARALHO];
  for (let i = baralho.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    [baralho[i], baralho[j]] = [baralho[j], baralho[i]];
  }

  const cartas = JOGADORES.map(() => []);
  for (let i = 0; i < 12; i++) {
    cartas[(abridor + i) % JOGADORES.length].push(baralho[i]);
  }

  const vira = baralho[12];
  const manilha = VALORES[(VALORES.indexOf(vira.valor) + 1) % VALORES.length];
  return { cartas, vira, manilha };
}

function apurarRodada(jogadas, manilha, abridor) {
  const abertas = jogadas.filter(jogada => !jogada.coberta);
  const forca = ({ carta }) => carta.valor === manilha
    ? VALORES.length + NAIPES.indexOf(carta.naipe)
    : VALORES.indexOf(carta.valor);
  const maiorForca = Math.max(...abertas.map(forca));
  const melhores = abertas.filter(jogada => forca(jogada) === maiorForca);
  const primeira = melhores[0];

  if (!primeira || melhores.some(jogada => duplaDe(jogada.assento) !== duplaDe(primeira.assento))) {
    return { vencedora: null, abridor };
  }
  return { vencedora: duplaDe(primeira.assento), abridor: primeira.assento };
}

function apurarMao(rodadas) {
  const [primeira, segunda, terceira] = rodadas;
  if (rodadas.length === 2) {
    if (primeira === null) return segunda ?? undefined;
    if (segunda === null || primeira === segunda) return primeira;
  }
  if (rodadas.length === 3) return terceira ?? primeira;
  return undefined;
}

export function criarJogo(aleatorio = Math.random) {
  let revisao = 0;
  let placar = [0, 0];
  let mao;
  let fase = 'inicio';
  let ultimaMao = null;
  let vencedora = null;
  let mensagem = '';

  function abrirMao(abridor) {
    const duplaComOnze = placar.indexOf(11);
    const tipo = placar.every(pontos => pontos === 11)
      ? 'ferro'
      : duplaComOnze >= 0 ? 'onze' : 'comum';

    mao = {
      ...distribuir(abridor, aleatorio),
      numero: (mao?.numero ?? 0) + 1,
      abridor,
      abridorRodada: abridor,
      vez: abridor,
      tipo,
      consulta: tipo === 'onze' ? duplaComOnze : null,
      valor: tipo === 'onze' ? null : 1,
      direitoDeAumento: null,
      pedido: null,
      jogadas: [],
      rodadas: [],
      ultimaRodada: null,
    };
    fase = tipo === 'onze' ? 'consulta' : 'jogada';
  }

  function encerrarMao(dupla, pontos, motivo) {
    ultimaMao = { dupla, pontos, motivo };
    if (dupla !== null) {
      placar[dupla] = Math.min(12, placar[dupla] + pontos);
      if (placar[dupla] === 12) {
        vencedora = dupla;
        fase = 'fim';
        return;
      }
    }
    fase = 'entre-maos';
  }

  function atorAtual() {
    if (fase === 'consulta') return mao.consulta;
    if (fase === 'pedido') return 1 - mao.pedido.dupla;
    if (fase === 'jogada') return mao.vez;
    return null;
  }

  function aumentoDisponivel() {
    if (fase !== 'jogada' || mao.tipo !== 'comum') return null;
    if (mao.valor !== 1 && mao.direitoDeAumento !== duplaDe(mao.vez)) return null;
    return proximoValor(mao.valor) ?? null;
  }

  function opcoes(assento) {
    if (assento === null || assento !== atorAtual()) return {};
    if (fase === 'consulta') return { respostas: ['jogar', 'correr'] };
    if (fase === 'pedido') {
      const aumento = proximoValor(mao.pedido.valor);
      return { respostas: aumento ? ['aceitar', 'correr', 'aumentar'] : ['aceitar', 'correr'], aumento };
    }
    return {
      posicoes: mao.cartas[assento].flatMap((carta, posicao) => carta ? [posicao] : []),
      podeCobrir: mao.tipo !== 'ferro' && mao.rodadas.length > 0,
      aumento: aumentoDisponivel(),
    };
  }

  function jogar(assento, posicao, coberta) {
    const carta = mao.cartas[assento][posicao];
    mao.cartas[assento][posicao] = null;
    mao.jogadas.push({ assento, carta, coberta });
    mensagem = coberta ? JOGADORES[assento] + ' jogou uma carta coberta.' : '';

    if (mao.jogadas.length < JOGADORES.length) {
      mao.vez = proximoAssento(assento);
      return;
    }

    const resultado = apurarRodada(mao.jogadas, mao.manilha, mao.abridorRodada);
    mao.rodadas.push(resultado.vencedora);
    mao.ultimaRodada = { numero: mao.rodadas.length, dupla: resultado.vencedora };
    const dupla = apurarMao(mao.rodadas);
    if (dupla !== undefined) {
      encerrarMao(dupla, dupla === null ? 0 : mao.valor, dupla === null ? 'empate' : 'rodadas');
      return;
    }
    mao.abridorRodada = resultado.abridor;
    mao.vez = resultado.abridor;
    fase = 'entre-rodadas';
  }

  function responder(assento, resposta) {
    const dupla = duplaDe(assento);
    if (fase === 'consulta') {
      mao.consulta = null;
      if (resposta === 'correr') {
        mensagem = 'A dupla com 11 correu.';
        encerrarMao(1 - dupla, 1, 'onze');
      } else {
        mao.valor = 3;
        fase = 'jogada';
        mensagem = 'A mão de onze foi aceita.';
      }
      return;
    }

    const pedido = mao.pedido;
    mao.pedido = null;
    if (resposta === 'correr') {
      mensagem = 'O pedido de ' + pedido.valor + ' foi recusado.';
      encerrarMao(pedido.dupla, mao.valor, 'recusa');
      return;
    }
    mao.valor = pedido.valor;
    mao.direitoDeAumento = dupla;
    if (resposta === 'aumentar') {
      mao.pedido = { assento, dupla, valor: proximoValor(mao.valor) };
      mensagem = '';
      return;
    }
    mensagem = 'Aumento aceito. A mão vale ' + mao.valor + '.';
    fase = 'jogada';
  }

  function dispatch(acao) {
    const rejeitar = erro => ({ ok: false, erro });
    if (!acao || acao.revisao !== revisao) return rejeitar('Essa ação já passou.');
    const { tipo, assento } = acao;
    if (tipo === 'iniciar') {
      if (fase !== 'inicio' && fase !== 'fim') return rejeitar('Já há uma partida em andamento.');
      placar = [0, 0];
      mao = undefined;
      ultimaMao = null;
      vencedora = null;
      mensagem = '';
      abrirMao(sortear([0, 1, 2, 3], aleatorio));
    } else if (tipo === 'avancar') {
      if (fase === 'entre-maos') {
        mensagem = '';
        abrirMao(proximoAssento(mao.abridor));
      } else if (fase === 'entre-rodadas') {
        mensagem = '';
        mao.jogadas = [];
        fase = 'jogada';
      } else {
        return rejeitar('A mesa ainda precisa de uma jogada ou decisão.');
      }
    } else {
      if (atorAtual() === null || assento !== atorAtual()) return rejeitar('A mesa está aguardando outra ação.');
      const legais = opcoes(assento);
      if (tipo === 'carta') {
        if (!legais.posicoes?.includes(acao.posicao)) return rejeitar('Essa carta não está disponível para jogar.');
        if (typeof acao.coberta !== 'boolean' || (acao.coberta && !legais.podeCobrir)) {
          return rejeitar('Essa modalidade de jogada não está disponível.');
        }
        jogar(assento, acao.posicao, acao.coberta);
      } else if (tipo === 'pedir') {
        if (fase !== 'jogada' || !legais.aumento) return rejeitar('Aumento indisponível.');
        mao.pedido = { assento, dupla: duplaDe(assento), valor: legais.aumento };
        mensagem = '';
        fase = 'pedido';
      } else if (tipo === 'responder') {
        if (!legais.respostas?.includes(acao.resposta)) return rejeitar('Essa resposta não está disponível.');
        responder(assento, acao.resposta);
      } else {
        return rejeitar('Ação inválida.');
      }
    }
    revisao++;
    return { ok: true };
  }

  function proximaAcaoAutomatica() {
    if (fase === 'entre-rodadas' || fase === 'entre-maos') return { tipo: 'avancar', revisao };

    const assento = atorAtual();
    if (assento === null || assento === 0) return null;

    const base = { assento, revisao };
    const legais = opcoes(assento);
    if (legais.respostas) {
      return { ...base, tipo: 'responder', resposta: sortear(legais.respostas, aleatorio) };
    }

    const tipo = legais.aumento ? sortear(['carta', 'pedir'], aleatorio) : 'carta';
    if (tipo === 'pedir') return { ...base, tipo };
    return { ...base, tipo, posicao: sortear(legais.posicoes, aleatorio), coberta: false };
  }

  function visao() {
    const copiarCarta = carta => ({ ...carta });
    const cartasVisiveis = (assento, esconder) => mao.cartas[assento].flatMap((carta, posicao) =>
      carta ? [{ posicao, carta: esconder ? null : copiarCarta(carta) }] : []);
    const dadosDaMao = mao && {
      numero: mao.numero,
      tipo: mao.tipo,
      rodada: Math.min(3, mao.rodadas.length + (mao.jogadas.length === 4 ? 0 : 1)),
      rodadaResultados: [...mao.rodadas],
      consulta: mao.consulta,
      valor: mao.valor,
      vira: copiarCarta(mao.vira),
      manilha: mao.manilha,
      pedido: mao.pedido && { ...mao.pedido },
      contagens: mao.cartas.map(cartas => cartas.filter(Boolean).length),
      cartas: cartasVisiveis(0, mao.tipo === 'ferro'),
      cartasParceiro: fase === 'consulta' && mao.consulta === 0 ? cartasVisiveis(2, false) : [],
      jogadas: mao.jogadas.map(({ assento, carta, coberta }) => ({
        assento, coberta, carta: coberta ? null : copiarCarta(carta),
      })),
      ultimaRodada: mao.ultimaRodada && { ...mao.ultimaRodada },
    };

    return {
      revisao, fase, placar: [...placar], mao: dadosDaMao, ator: atorAtual(),
      ultimaMao: ultimaMao && { ...ultimaMao }, vencedora, mensagem, acoes: opcoes(0),
    };
  }

  return { visao, dispatch, proximaAcaoAutomatica };
}
