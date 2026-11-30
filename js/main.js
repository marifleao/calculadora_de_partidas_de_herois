const readline = require("readline");

const faixasDeNivel = [
  { minimo: 0, maximo: 10, nome: "Ferro" },
  { minimo: 11, maximo: 20, nome: "Bronze" },
  { minimo: 21, maximo: 50, nome: "Prata" },
  { minimo: 51, maximo: 80, nome: "Ouro" },
  { minimo: 81, maximo: 90, nome: "Diamante" },
  { minimo: 91, maximo: 100, nome: "Lendário" },
  { minimo: 101, maximo: Infinity, nome: "Imortal" },
];

function calcularNivel(saldoVitorias) {
  let nivel = "Ferro";

  for (let indice = 0; indice < faixasDeNivel.length; indice++) {
    const faixa = faixasDeNivel[indice];
    const saldoDentroDaFaixa = saldoVitorias >= faixa.minimo && saldoVitorias <= faixa.maximo;

    if (saldoDentroDaFaixa) {
      nivel = faixa.nome;
      break;
    }
  }

  return nivel;
}

function calcularPartidasRankeadas(vitorias, derrotas) {
  let saldoVitorias = vitorias - derrotas;

  if (saldoVitorias < 0) {
    saldoVitorias = 0;
  }

  const nivel = calcularNivel(saldoVitorias);

  return { saldoVitorias, nivel };
}

function exibirResultado(resultado) {
  const saldoVitorias = resultado.saldoVitorias;
  const nivel = resultado.nivel;

  console.log("");
  console.log(`O Herói tem de saldo de ${saldoVitorias} vitória(s) e está no nível de ${nivel}`);
  console.log("");
}

function criarLeitor() {
  const leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const respostasPendentes = [];
  let resolverPendente = null;
  let fechado = false;

  leitor.on("line", (linha) => {
    if (resolverPendente) {
      const resolver = resolverPendente;
      resolverPendente = null;
      resolver(linha);
      return;
    }

    respostasPendentes.push(linha);
  });

  leitor.on("close", () => {
    fechado = true;

    if (resolverPendente) {
      const resolver = resolverPendente;
      resolverPendente = null;
      resolver(null);
    }
  });

  function perguntar(texto) {
    process.stdout.write(texto);

    if (respostasPendentes.length > 0) {
      return Promise.resolve(respostasPendentes.shift());
    }

    if (fechado) {
      return Promise.resolve(null);
    }

    return new Promise((resolve) => {
      resolverPendente = resolve;
    });
  }

  function fechar() {
    leitor.close();
  }

  return { perguntar, fechar };
}

async function perguntarNumero(perguntar, mensagem) {
  while (true) {
    const resposta = await perguntar(mensagem);

    if (resposta === null) {
      return null;
    }

    const texto = resposta.trim();
    const numeroValido = /^\d+$/.test(texto);

    if (numeroValido) {
      return Number(texto);
    }

    console.log("Informe um número inteiro igual ou maior que zero.");
  }
}

async function perguntarSeContinua(perguntar) {
  while (true) {
    const resposta = await perguntar("Deseja calcular outro herói? (s/n): ");

    if (resposta === null) {
      return false;
    }

    const opcao = resposta.trim().toLowerCase();

    if (opcao === "s" || opcao === "sim") {
      return true;
    }

    if (opcao === "n" || opcao === "nao" || opcao === "não") {
      return false;
    }

    console.log("Digite 's' para continuar ou 'n' para encerrar.");
  }
}

function exibirAbertura() {
  console.log("============================================");
  console.log("     CALCULADORA DE PARTIDAS RANKEADAS      ");
  console.log("  Desafio 2 | Lógica de Programação | DIO   ");
  console.log("============================================");
  console.log("O nível usa o saldo de vitórias. Saldo menor ou igual a 10 é Ferro.");
  console.log("O saldo é vitórias - derrotas. Se ficar negativo, o valor mostrado é 0.");
  console.log("");
}

async function principal() {
  const { perguntar, fechar } = criarLeitor();
  let continuar = true;

  exibirAbertura();

  while (continuar) {
    const vitorias = await perguntarNumero(perguntar, "Quantidade de vitórias: ");

    if (vitorias === null) {
      break;
    }

    const derrotas = await perguntarNumero(perguntar, "Quantidade de derrotas: ");

    if (derrotas === null) {
      break;
    }

    const resultado = calcularPartidasRankeadas(vitorias, derrotas);
    exibirResultado(resultado);

    continuar = await perguntarSeContinua(perguntar);
  }

  console.log("Até a próxima partida!");
  fechar();
}

principal();
