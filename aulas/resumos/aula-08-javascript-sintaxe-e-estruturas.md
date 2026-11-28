# Aula 08 — JavaScript: sintaxe, variáveis e estruturas

> 📄 Slides: [aula-08-javascript-sintaxe-e-estruturas.pdf](../slides/aula-08-javascript-sintaxe-e-estruturas.pdf)
> ⬅️ [Aula anterior](aula-07-css-box-model-e-flexbox.md) · 📚 [Índice](../README.md)
> 🛠️ Atividade relacionada: [Atividade 08 — Fortnite Battle Hub](../../atividades/atividade-08-fortnite-battle-hub/) · 💡 Exemplo: [06-javascript-basico](../../exemplos/06-javascript-basico/)

## O que é

Linguagem de programação que roda principalmente **no navegador** (*client side*). Serve para validar formulários, mudar estilos, inserir conteúdo dinamicamente e conversar com o servidor.

## Onde colocar o código

```html
<!-- 1. direto no HTML -->
<script> console.log("Olá"); </script>

<!-- 2. arquivo externo (recomendado) -->
<script src="script.js"></script>

<!-- 3. em atributos de evento -->
<button onclick="alert('Clicou!')">Clique</button>
```

## Variáveis

- Podem ser declaradas em qualquer ponto do código.
- São **case sensitive**: `nome`, `Nome` e `NOME` são diferentes.

| Palavra | Escopo | Pode reatribuir? |
|---|---|---|
| `var` | Função (vaza para fora de `if`/`for`) | Sim |
| `let` | Bloco `{ }` | Sim |
| `const` | Bloco `{ }` | Não |

> Regra prática: use `const` por padrão, `let` quando o valor muda e evite `var`.

```js
const nome = "João";
let idade = 20;
console.log(`Olá, ${nome}! Você tem ${idade} anos.`); // template string
console.log(typeof idade); // "number"
```

## Tipos de dados

`String` · `Number` · `Boolean` · `Undefined` · `Null` · `BigInt` · `Symbol` · `Object` (inclui arrays). O tipo é identificado automaticamente; `typeof` mostra qual é.

## Operadores

| Tipo | Operadores |
|---|---|
| Aritméticos | `+ - * / % ** ++ --` |
| Comparação | `== != === !== > < >= <=` |
| Lógicos | `&&` (E) · `\|\|` (OU) · `!` (NÃO) |
| Atribuição | `= += -= *= /= %=` |

> `==` compara só o valor (converte tipos: `"5" == 5` é `true`); `===` compara valor **e** tipo (`"5" === 5` é `false`). Prefira `===`.

## Condicionais

```js
const nota = 8;
if (nota >= 9) {
  console.log("Excelente");
} else if (nota >= 7) {
  console.log("Aprovado");
} else {
  console.log("Reprovado");
}

const resultado = nota >= 7 ? "Aprovado" : "Reprovado"; // ternário
```

## Repetição

- `for` → quantidade conhecida de repetições;
- `while` → repete enquanto a condição for verdadeira;
- `do...while` → executa pelo menos uma vez;
- `break` sai do laço, `continue` pula para a próxima volta.

```js
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) console.log(i); // pares
}
```

## Funções

```js
function somar(a, b) {        // declaração tradicional
  return a + b;
}
const multiplicar = (a, b) => a * b; // arrow function
```

Funções nativas muito usadas: `console.log()`, `alert()`/`prompt()`/`confirm()`, `document.getElementById()`/`querySelector()`, `addEventListener()`, `.innerHTML`/`.textContent`.

## Arrays e objetos

```js
const notas = [7, 8, 5, 9, 10];
notas.length;                         // 5
notas.forEach((n, i) => console.log(i, n));
const aprovados = notas.filter(n => n >= 7); // [7, 8, 9, 10]

const aluno = {
  nome: "Carlos",
  curso: "Engenharia",
  apresentar() {
    console.log(`Meu nome é ${this.nome}.`); // this = o próprio objeto
  }
};
aluno.apresentar();
```

## Ligando JS ao HTML (DOM)

```js
const botao = document.querySelector("#botao");
const saida = document.querySelector("#saida");
botao.addEventListener("click", () => {
  saida.textContent = "Você clicou!";
});
```

## Minhas anotações

- A aula também avisou sobre as datas da apresentação da AC2 (no máximo 4 grupos por dia, por sorteio).
- Referência oficial da linguagem: [MDN — JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript).
