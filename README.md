# 2️⃣ Calculadora de Partidas Rankeadas (JavaScript)

Autor: Leandro da Silva Stampini

Desafio DIO: criar uma função que recebe vitórias e derrotas, calcula o saldo (`vitórias - derrotas`) e retorna o nível do jogador.

## Regras de nível (por vitórias)

- `<= 10` = Ferro
- `11–20` = Bronze
- `21–50` = Prata
- `51–80` = Ouro
- `81–90` = Diamante
- `91–100` = Lendário
- `>= 101` = Imortal

## Como executar

### Opção 1 — passando argumentos

```bash
node index.js 20 5
```

### Opção 2 — modo interativo

```bash
node index.js
```

Depois digite, por exemplo:
- `20 5`
- `20,5`

## Saída esperada

`O Herói tem de saldo de {saldoVitorias} está no nível de {nivel}`
