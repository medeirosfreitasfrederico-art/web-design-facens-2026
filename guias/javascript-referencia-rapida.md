# JavaScript — referência rápida

⬅️ [Guias](README.md) · 📚 Aula relacionada: [08](../aulas/resumos/aula-08-javascript-sintaxe-e-estruturas.md)

## Variáveis e tipos

```js
const PI = 3.14;      // não reatribui
let contador = 0;     // reatribui
// var: escopo de função — evitar

typeof "texto";       // "string"
typeof 10;            // "number"
typeof true;          // "boolean"
typeof undefined;     // "undefined"
typeof null;          // "object" (curiosidade histórica da linguagem)
typeof [];            // "object"  → use Array.isArray([])
```

Conversões: `Number("5")`, `String(5)`, `parseInt("10px")`, `parseFloat("3.5")`.

## Strings

```js
const nome = "Ana";
`Olá, ${nome}!`             // template string
nome.length                 // 3
nome.toUpperCase()          // "ANA"
"  oi  ".trim()             // "oi"
"web design".includes("web")// true
"a,b,c".split(",")          // ["a","b","c"]
```

## Operadores

```js
+  -  *  /  %  **  ++  --
=== !== > < >= <=     // prefira === e !==
&& || !               // E, OU, NÃO
= += -= *= /=
cond ? seVerdadeiro : seFalso
```

## Controle de fluxo

```js
if (x > 0) { } else if (x === 0) { } else { }

switch (dia) {
  case "sab":
  case "dom": console.log("fim de semana"); break;
  default: console.log("dia útil");
}

for (let i = 0; i < 5; i++) { }
while (cond) { }
do { } while (cond);
for (const item of lista) { }   // percorre valores
break; continue;
```

## Funções

```js
function soma(a, b = 0) { return a + b; }   // parâmetro com valor padrão
const dobro = n => n * 2;                   // arrow function
const saudar = (nome) => { return `Oi, ${nome}`; };
```

## Arrays

```js
const n = [3, 1, 2];
n.push(4); n.pop(); n.length;
n.forEach((v, i) => console.log(i, v));
n.map(v => v * 2);          // novo array transformado
n.filter(v => v > 1);       // novo array filtrado
n.find(v => v > 1);         // primeiro que satisfaz
n.reduce((acc, v) => acc + v, 0); // soma
n.includes(2);  n.indexOf(2);
[...n].sort((a, b) => a - b);     // cópia ordenada
```

## Objetos

```js
const aluno = { nome: "Carlos", idade: 20, apresentar() { return this.nome; } };
aluno.nome;  aluno["idade"];  aluno.curso = "EC";
Object.keys(aluno);   // ["nome","idade","apresentar","curso"]
const { nome, idade } = aluno;  // desestruturação
JSON.stringify(aluno); JSON.parse('{"a":1}');
```

## DOM

```js
const el = document.querySelector("#id .classe");
const todos = document.querySelectorAll(".item");

el.textContent = "Texto";            // seguro (não interpreta HTML)
el.innerHTML = "<b>HTML</b>";
el.classList.add("ativo");  el.classList.toggle("aberto");
el.style.color = "red";
el.setAttribute("aria-expanded", "true");
el.dataset.categoria;                // lê data-categoria

const novo = document.createElement("li");
lista.appendChild(novo);
novo.remove();
```

## Eventos

```js
botao.addEventListener("click", () => { });
form.addEventListener("submit", e => { e.preventDefault(); });
campo.addEventListener("input", e => console.log(e.target.value));
document.addEventListener("keydown", e => { if (e.key === "Escape") fechar(); });
window.addEventListener("scroll", () => { });
```

## Extras úteis em projetos

```js
// guardar dados no navegador
localStorage.setItem("tema", "escuro");
localStorage.getItem("tema");

// temporizadores
setTimeout(() => { }, 1000);
const id = setInterval(() => { }, 1000);  clearInterval(id);

// buscar dados de uma API
const resp = await fetch("https://api.exemplo.com/dados");
const dados = await resp.json();
```
