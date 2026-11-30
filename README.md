<div align="center">

# ⚔️ Calculadora de Partidas Rankeadas

**Desafio 2** da Formação **Lógica de Programação** na plataforma **DIO**

Informe vitórias e derrotas no console e descubra o saldo e o nível do herói.

<br>

<img src="https://img.shields.io/badge/JavaScript-Node.js-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
<img src="https://img.shields.io/badge/Desafio-02-E50914?style=for-the-badge" alt="Desafio 2">
<img src="https://img.shields.io/badge/DIO-L%C3%B3gica%20de%20Programa%C3%A7%C3%A3o-6C63FF?style=for-the-badge" alt="DIO">

</div>

---

## 🎯 Objetivo

O programa recebe a quantidade de **vitórias** e **derrotas** de um jogador, calcula o saldo de rankeadas e informa em qual nível o herói está.

O nível usa o **saldo de vitórias**, calculado com `vitórias - derrotas`. Saldo menor ou igual a **10** é **Ferro**. Se as derrotas passarem das vitórias, o saldo exibido é **0** e o nível continua **Ferro**.

```text
saldoVitorias = vitórias - derrotas

se saldoVitorias < 0
  saldoVitorias = 0
```

No final, o console mostra a mensagem do desafio:

```text
O Herói tem de saldo de {saldoVitorias} vitória(s) e está no nível de {nivel}
```

---

## 🏅 Níveis

As faixas abaixo usam o saldo. **0 a 10** é Ferro. O Bronze começa em **11**.

<div align="center">

<img src="https://img.shields.io/badge/Ferro-0%20a%2010-71797E?style=for-the-badge" alt="Ferro">
<img src="https://img.shields.io/badge/Bronze-11%20a%2020-CD7F32?style=for-the-badge" alt="Bronze">
<img src="https://img.shields.io/badge/Prata-21%20a%2050-C0C0C0?style=for-the-badge&labelColor=555555" alt="Prata">
<img src="https://img.shields.io/badge/Ouro-51%20a%2080-FFD700?style=for-the-badge&labelColor=8A6A00" alt="Ouro">
<img src="https://img.shields.io/badge/Diamante-81%20a%2090-00BFFF?style=for-the-badge" alt="Diamante">
<img src="https://img.shields.io/badge/Lend%C3%A1rio-91%20a%20100-9B30FF?style=for-the-badge" alt="Lendário">
<img src="https://img.shields.io/badge/Imortal-101%2B-FF4500?style=for-the-badge" alt="Imortal">

</div>

| Saldo de vitórias | Nível | Emblema |
| --- | --- | --- |
| 0 a 10 | Ferro | ⚙️ |
| 11 a 20 | Bronze | 🥉 |
| 21 a 50 | Prata | 🥈 |
| 51 a 80 | Ouro | 🥇 |
| 81 a 90 | Diamante | 💎 |
| 91 a 100 | Lendário | 🔮 |
| 101 ou mais | Imortal | 👑 |

---

## 🚀 Como utilizar

É preciso ter o [Node.js](https://nodejs.org/) instalado.

Na pasta do projeto, execute:

```bash
node js/main.js
```

O programa pergunta as vitórias, depois as derrotas, mostra o resultado e oferece um novo cálculo. Para encerrar, responda `n`.

### ✅ Exemplo

```text
============================================
     CALCULADORA DE PARTIDAS RANKEADAS
  Desafio 2 | Lógica de Programação | DIO
============================================
O nível usa o saldo de vitórias. Saldo menor ou igual a 10 é Ferro.
O saldo é vitórias - derrotas. Se ficar negativo, o valor mostrado é 0.

Quantidade de vitórias: 75
Quantidade de derrotas: 20

O Herói tem de saldo de 55 vitória(s) e está no nível de Ouro

Deseja calcular outro herói? (s/n): n
Até a próxima partida!
```

Nesse exemplo, `75 - 20 = 55`. O saldo **55** fica na faixa de **Ouro**. Com 12 vitórias e 13 derrotas, o saldo vira **0** e o nível é **Ferro**.

Vitórias e derrotas precisam ser números inteiros iguais ou maiores que zero. Se o valor for inválido, o programa pede de novo.

---

## 🧰 O que o código utiliza

| Conceito | Onde aparece |
| --- | --- |
| 📦 Variáveis | `vitorias`, `derrotas`, `saldoVitorias`, `nivel` e `resultado` |
| ➕ Operadores | subtração do saldo e comparações `>=` e `<=` |
| 🔁 Laços de repetição | `for` para achar a faixa de nível e `while` para novos heróis |
| 🔀 Estruturas de decisão | `if` para a faixa, a validação e a opção de continuar |
| 🧩 Funções | `calcularPartidasRankeadas`, `calcularNivel` e `exibirResultado` |

A função principal devolve o saldo e o nível. O programa guarda esse retorno na variável `resultado` e só então escreve a mensagem.

---

## 📁 Arquivos

```text
calculadora-de_partidas_de_herois/
├── js/
│   └── main.js     # programa interativo no console
└── README.md       # este guia
```

---

<div align="center">

⚔️ Boa partida, herói. ⚔️

<sub>Projeto de estudo referente ao Desafio 2 da Formação Lógica de Programação da DIO.</sub>

</div>
