# Aula 07 — CSS: Box Model e Flexbox (+ gestão de projetos)

> 📄 Slides: [aula-07-css-box-model-e-flexbox.pdf](../slides/aula-07-css-box-model-e-flexbox.pdf)
> ⬅️ [Aula anterior](aula-06-css-seletores-cores-tipografia.md) · 📚 [Índice](../README.md) · ➡️ [Próxima aula](aula-08-javascript-sintaxe-e-estruturas.md)
> 🛠️ Atividade relacionada: [Atividade 07 — Rocket League (Box Model e Flexbox)](../../atividades/atividade-07-rocket-league-box-model-flexbox/) · 💡 Exemplo: [05-box-model-e-flexbox](../../exemplos/05-box-model-e-flexbox/)

## Parte 1 — Gestão de projetos web

Sem planejamento aparecem tarefas esquecidas, requisitos confusos, retrabalho, conflitos no Git e atrasos. Com um processo de gestão o time ganha responsabilidades claras, prioridades e entregas incrementais.

- **Backlog:** lista de tudo o que o produto precisa (funcionalidades, melhorias, correções), ordenada por prioridade.
- **Scrum:** framework ágil de entregas incrementais em *Sprints*, com inspeção e adaptação frequentes.
- Materiais do professor: [aula-gestao](https://github.com/deivisontakatu/aula-gestao) · [aula-gestao-produto](https://github.com/deivisontakatu/aula-gestao-produto) · [aula-scrum](https://github.com/deivisontakatu/aula-scrum)

> Isso é cobrado na AC2: o critério "Processo de Gestão do Backlog" vale 20% da nota.

## Parte 2 — Box Model

Todo elemento HTML é uma caixa com quatro camadas, de dentro para fora:

```
┌──────────── margin ────────────┐
│ ┌────────── border ──────────┐ │
│ │ ┌──────── padding ───────┐ │ │
│ │ │        content         │ │ │
│ │ └────────────────────────┘ │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
```

| Camada | O que é |
|---|---|
| `content` | Onde ficam texto e imagens. |
| `padding` | Respiro entre o conteúdo e a borda (pega a cor de fundo). |
| `border` | Linha em volta do padding. |
| `margin` | Distância para os outros elementos (sempre transparente). |

```css
.card {
  width: 250px;
  padding: 16px;
  border: 2px solid #333;
  margin: 12px;
  box-sizing: border-box; /* faz o width incluir padding e borda — layout mais previsível */
}
```

## Parte 3 — Flexbox

Layout **unidimensional**: organiza itens em uma linha **ou** em uma coluna. As propriedades principais vão no **pai** (o contêiner).

```css
.container {
  display: flex;
  flex-direction: row;            /* row | column */
  justify-content: space-between; /* eixo principal: flex-start | center | space-between | space-around */
  align-items: center;            /* eixo cruzado: flex-start | center | flex-end */
  flex-wrap: wrap;                /* deixa os itens quebrarem de linha */
  gap: 16px;                      /* espaço entre os itens */
}
```

> Dica: `justify-content` age no eixo do `flex-direction`; `align-items` no eixo perpendicular. Trocar para `column` troca os eixos.

Centralizar algo nos dois sentidos:

```css
.centro { display: flex; justify-content: center; align-items: center; }
```

## Layout responsivo

Adaptar o mesmo conteúdo a celular, tablet e desktop, sem fazer versões separadas. Com Flexbox + `flex-wrap` + *media queries* isso fica simples:

```css
@media (max-width: 768px) {
  .container { flex-direction: column; }
}
```

## Minhas anotações

- Jogo para treinar Flexbox: [Flexbox Froggy](https://flexboxfroggy.com/).
- Guia visual usado nos slides: [freeCodeCamp — Flexbox](https://www.freecodecamp.org/news/css-flexbox-tutorial-with-cheatsheet/).
