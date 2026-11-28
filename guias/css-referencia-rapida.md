# CSS — referência rápida

⬅️ [Guias](README.md) · 📚 Aulas relacionadas: [06](../aulas/resumos/aula-06-css-seletores-cores-tipografia.md) · [07](../aulas/resumos/aula-07-css-box-model-e-flexbox.md)

## Seletores

| Seletor | Exemplo | Seleciona |
|---|---|---|
| Tag | `p` | Todos os `<p>` |
| Classe | `.card` | Elementos com `class="card"` |
| Id | `#topo` | O elemento com `id="topo"` |
| Descendente | `nav a` | `<a>` dentro de `<nav>` |
| Filho direto | `ul > li` | `<li>` filhos diretos de `<ul>` |
| Vários | `h1, h2` | Os dois |
| Atributo | `input[type="email"]` | Campos de e-mail |
| Pseudo-classe | `a:hover`, `li:nth-child(2)`, `input:focus` | Estados/posições |
| Pseudo-elemento | `p::first-line`, `.x::before` | Partes do elemento |
| Universal | `*` | Tudo |

**Especificidade (quem vence):** in-line > `#id` > `.classe`/`:pseudo` > `tag`. Empate → vale a regra escrita por último.

## Cores e unidades

- Cores: `red`, `#1e5bd8`, `rgb(30 91 216)`, `rgba(0,0,0,.5)`, `hsl(220 76% 48%)`.
- Unidades: `px` (fixa), `%` (do pai), `em` (do elemento pai), `rem` (da raiz), `vw`/`vh` (da tela).

## Texto

```css
font-family: Arial, sans-serif;
font-size: 1rem;
font-weight: 700;
line-height: 1.6;
text-align: center;          /* left | right | justify */
text-decoration: none;
text-transform: uppercase;
letter-spacing: 1px;
```

## Box Model

```css
width: 300px;  height: 200px;
padding: 10px 20px;          /* vertical horizontal */
border: 2px solid #333;
border-radius: 8px;
margin: 0 auto;              /* centraliza bloco com largura definida */
box-sizing: border-box;      /* width inclui padding e borda */
```

## Display e posição

```css
display: block | inline | inline-block | flex | grid | none;
position: static | relative | absolute | fixed | sticky;
top: 0; left: 0; z-index: 10;
```

## Flexbox (no contêiner)

```css
display: flex;
flex-direction: row | column;
justify-content: flex-start | center | flex-end | space-between | space-around | space-evenly;
align-items: stretch | flex-start | center | flex-end;
flex-wrap: wrap;
gap: 16px;
```

Nos itens: `flex: 1` (ocupa o espaço que sobrar), `flex: 1 1 200px`, `order: 2`, `align-self: center`.

## Grid (bônus)

```css
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 16px;
```

## Fundo, borda e efeitos

```css
background: url("img.jpg") center / cover no-repeat;
background: linear-gradient(90deg, #1e5bd8, #00b4d8);
box-shadow: 0 4px 12px rgba(0,0,0,.15);
opacity: .8;
transition: transform .2s ease;
transform: scale(1.05);
cursor: pointer;
```

## Responsividade

```css
/* desktop primeiro */
@media (max-width: 1024px) { /* tablet */ }
@media (max-width: 600px)  { /* celular */ }

img { max-width: 100%; height: auto; }   /* imagem nunca estoura o contêiner */
```

## Variáveis

```css
:root { --primaria: #1e5bd8; }
.botao { background: var(--primaria); }
```
