# HTML — referência rápida

⬅️ [Guias](README.md) · 📚 Aulas relacionadas: [03](../aulas/resumos/aula-03-fundamentos-do-html.md) · [04](../aulas/resumos/aula-04-midias-em-html.md) · [05](../aulas/resumos/aula-05-seo-com-html.md)

## Modelo para começar qualquer página

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Título da página</title>
  <meta name="description" content="Resumo da página em até 155 caracteres.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <nav><!-- links --></nav>
  </header>
  <main>
    <h1>Assunto principal</h1>
  </main>
  <footer></footer>
  <script src="script.js"></script>
</body>
</html>
```

## Estrutura e semântica

| Tag | Uso |
|---|---|
| `<header>` / `<footer>` | Cabeçalho / rodapé da página ou de uma seção |
| `<nav>` | Navegação |
| `<main>` | Conteúdo principal (um por página) |
| `<section>` | Bloco temático |
| `<article>` | Conteúdo independente |
| `<aside>` | Conteúdo complementar |
| `<div>` / `<span>` | Contêiner genérico de bloco / de linha (sem significado) |

## Texto

| Tag | Uso |
|---|---|
| `<h1>`…`<h6>` | Títulos em hierarquia |
| `<p>` | Parágrafo |
| `<br>` | Quebra de linha |
| `<strong>` / `<b>` | Importância / negrito |
| `<em>` / `<i>` | Ênfase / itálico |
| `<sub>` / `<sup>` | Subscrito / sobrescrito |
| `<code>` | Trecho de código |
| `<!-- -->` | Comentário |

## Links e mídia

```html
<a href="pagina.html">Interno</a>
<a href="https://site.com" target="_blank">Nova aba</a>
<a href="#secao">Âncora</a>
<a href="mailto:email@exemplo.com">E-mail</a>

<img src="foto.jpg" alt="Descrição" width="300" height="200">
<video src="video.mp4" controls poster="capa.jpg"></video>
<audio controls><source src="som.mp3" type="audio/mpeg"></audio>
```

## Listas e tabelas

```html
<ul><li>Item</li></ul>          <!-- marcadores -->
<ol><li>Passo</li></ol>         <!-- numerada -->

<table>
  <thead><tr><th>Coluna</th></tr></thead>
  <tbody><tr><td>Dado</td></tr></tbody>
</table>
```

## Formulários

```html
<form action="#" method="post">
  <label for="n">Nome</label>
  <input id="n" name="nome" type="text" required>
  <input type="email">  <input type="password">  <input type="number" min="0" max="10">
  <input type="checkbox"> <input type="radio" name="grupo"> <input type="date">
  <select><option>Opção</option></select>
  <textarea rows="4"></textarea>
  <button type="submit">Enviar</button>
</form>
```

## Atributos globais úteis

`id` (único) · `class` (reutilizável) · `style` (in-line) · `title` (dica ao passar o mouse) · `data-*` (dados para o JS) · `aria-label` (rótulo para leitores de tela) · `hidden`

## ⚠️ Obsoletos no HTML5 (use CSS)

`<font>`, `<center>`, `<u>`, `<strike>`, e os atributos `align`, `bgcolor`, `border` (em tabelas), `link`, `vlink`, `alink`.
