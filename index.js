"use strict";

const readline = require("readline");

function calcularSaldo(vitorias, derrotas) {
  return vitorias - derrotas;
}

function determinarNivel(vitorias) {
  if (vitorias <= 10) return "Ferro";
  if (vitorias <= 20) return "Bronze";
  if (vitorias <= 50) return "Prata";
  if (vitorias <= 80) return "Ouro";
  if (vitorias <= 90) return "Diamante";
  if (vitorias <= 100) return "Lendário";
  return "Imortal";
}

function extrairNumeros(texto) {
  // Usa split (requisito do desafio) para quebrar a entrada em tokens
  const tokens = String(texto)
    .trim()
    .replaceAll(",", " ")
    .split(/\s+/);

  const numeros = [];
  for (const token of tokens) {
    const n = Number(token);
    if (Number.isFinite(n)) numeros.push(n);
    if (numeros.length >= 2) break;
  }

  return numeros;
}

function formatarSaida(saldoVitorias, nivel) {
  return `O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`;
}

function main() {
  // 1) Tenta ler de argumentos: node index.js 20 5
  const args = process.argv.slice(2);
  if (args.length >= 2) {
    const vitorias = Number(args[0]);
    const derrotas = Number(args[1]);

    if (!Number.isFinite(vitorias) || !Number.isFinite(derrotas)) {
      console.error("Erro: informe números válidos. Ex: node index.js 20 5");
      process.exit(1);
    }

    const saldo = calcularSaldo(vitorias, derrotas);
    const nivel = determinarNivel(vitorias);
    console.log(formatarSaida(saldo, nivel));
    return;
  }

  // 2) Modo interativo (com laço de repetição para validar entrada)
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  function perguntar() {
    rl.question(
      "Digite vitórias e derrotas (ex: 20 5 ou 20,5): ",
      (linha) => {
        const [vitorias, derrotas] = extrairNumeros(linha);

        if (!Number.isFinite(vitorias) || !Number.isFinite(derrotas)) {
          console.log("Entrada inválida. Tente novamente.");
          perguntar();
          return;
        }

        const saldo = calcularSaldo(vitorias, derrotas);
        const nivel = determinarNivel(vitorias);
        console.log(formatarSaida(saldo, nivel));
        rl.close();
      }
    );
  }

  perguntar();
}

main();
