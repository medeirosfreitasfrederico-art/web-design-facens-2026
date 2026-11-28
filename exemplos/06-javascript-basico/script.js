// Exemplo 06 — script.js
// Cada bloco corresponde a um tópico da Aula 08.

// ---------- 1. Variáveis e tipos ----------
const MEDIA_MINIMA = 7;   // const: não muda
let notas = [];           // let: será reatribuída no "Limpar"
console.log("Tipo de MEDIA_MINIMA:", typeof MEDIA_MINIMA); // "number"

// ---------- 2. Objeto com método ----------
const aluno = {
  nome: "Frederico",
  curso: "Engenharia da Computação",
  apresentar() {
    console.log(`Meu nome é ${this.nome} e curso ${this.curso}.`);
  }
};
aluno.apresentar();

// ---------- 3. Funções ----------
// declaração tradicional
function calcularMedia(lista) {
  let soma = 0;
  // laço for: percorre o array pelo índice
  for (let i = 0; i < lista.length; i++) {
    soma += lista[i];        // operador de atribuição +=
  }
  return soma / lista.length;
}

// arrow function + operador ternário
const situacao = media => (media >= MEDIA_MINIMA ? "Aprovado" : "Reprovado");

// ---------- 4. Condicional if / else if / else ----------
function conceito(media) {
  if (media >= 9) {
    return "Excelente";
  } else if (media >= MEDIA_MINIMA) {
    return "Bom";
  } else {
    return "Precisa melhorar";
  }
}

// ---------- 5. DOM: selecionar elementos ----------
const form = document.querySelector("#form-nota");
const campo = document.getElementById("nota");
const lista = document.querySelector("#lista");
const resultado = document.querySelector("#resultado");
const botaoLimpar = document.querySelector("#limpar");

// atualiza a tela a partir do array
function renderizar() {
  lista.innerHTML = "";
  // forEach: percorre o array sem índice manual
  notas.forEach((nota, indice) => {
    const li = document.createElement("li");
    li.textContent = `Nota ${indice + 1}: ${nota.toFixed(1)}`;
    lista.appendChild(li);
  });

  if (notas.length === 0) {           // === compara valor e tipo
    resultado.textContent = "Adicione pelo menos uma nota.";
    resultado.className = "";
    return;
  }

  const media = calcularMedia(notas);
  const acimaDaMedia = notas.filter(n => n >= MEDIA_MINIMA).length; // filter
  resultado.textContent =
    `Média ${media.toFixed(2)} — ${situacao(media)} (${conceito(media)}). ` +
    `${acimaDaMedia} de ${notas.length} nota(s) acima de ${MEDIA_MINIMA}.`;
  resultado.className = media >= MEDIA_MINIMA ? "aprovado" : "reprovado";
}

// ---------- 6. Eventos ----------
form.addEventListener("submit", evento => {
  evento.preventDefault();            // não recarrega a página
  const valor = Number(campo.value);

  // operadores lógicos: && (E), || (OU), ! (NÃO)
  if (campo.value === "" || valor < 0 || valor > 10) {
    alert("Digite uma nota entre 0 e 10.");
    return;
  }

  notas.push(valor);
  campo.value = "";
  campo.focus();
  renderizar();
});

botaoLimpar.addEventListener("click", () => {
  notas = [];
  renderizar();
});

// ---------- 7. Laços no console (exemplos da aula) ----------
console.log("Pares de 1 a 10:");
for (let i = 1; i <= 10; i++) {
  if (i % 2 !== 0) continue;          // continue: pula ímpares
  console.log(i);
}

let contador = 3;
while (contador > 0) {
  console.log("while:", contador);
  contador--;                         // decremento
}
