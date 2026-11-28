# Aula 03 — Fundamentos do HTML

> 📄 Slides: [aula-03-fundamentos-do-html.pdf](../slides/aula-03-fundamentos-do-html.pdf)
> ⬅️ [Aula anterior](aula-02-web-design-e-controle-de-versoes.md) · 📚 [Índice](../README.md) · ➡️ [Próxima aula](aula-04-midias-em-html.md)
> 🛠️ Atividade relacionada: [Atividade 03 — Página Ninja H2R](../../atividades/atividade-03-pagina-ninja-h2r/) · 💡 Exemplo: [01-estrutura-semantica](../../exemplos/01-estrutura-semantica/)

## HTML em poucas palavras

**HyperText Markup Language** é uma linguagem de *marcação* (não de programação): ela diz ao navegador **o que** cada pedaço de conteúdo é. O HTML5 trouxe tags semânticas novas, melhor integração com CSS/JS e padronizou o comportamento das tags.

## Anatomia de um elemento

```html
<a href="https://www.facens.br" target="_blank">Site da Facens</a>
<!-- tag de abertura + atributos | conteúdo | tag de fechamento -->
```

- **Atributos** dão informação extra: `href` (destino do link), `src` (caminho da imagem), `alt` (descrição da imagem), `id`, `class`...
- Alguns elementos **não têm fechamento** (elementos vazios): `<br>`, `<img>`, `<meta>`, `<input>`, `<hr>`.

## Estrutura do documento

| Tag | Função |
|---|---|
| `<!DOCTYPE html>` | Avisa que o documento é HTML5. |
| `<html lang="pt-BR">` | Raiz do documento e idioma. |
| `<head>` | Metadados (título, charset, links para CSS) — não aparece na página. |
| `<body>` | Tudo o que é exibido. |

## Tags semânticas (HTML5)

| Tag | Quando usar |
|---|---|
| `<header>` | Cabeçalho da página ou de uma seção. |
| `<nav>` | Bloco de links de navegação. |
| `<main>` | Conteúdo principal (um por página). |
| `<section>` | Agrupa conteúdo de um mesmo tema. |
| `<article>` | Conteúdo independente, que faz sentido sozinho (um post, uma notícia). |
| `<aside>` | Conteúdo lateral/complementar. |
| `<footer>` | Rodapé da página ou da seção. |

```html
<section id="posts">
  <article class="post">
    <header><h2>Meu blog</h2></header>
    <p>Texto do artigo.</p>
  </article>
</section>
```

## Texto

- Títulos: `<h1>` a `<h6>` (um `<h1>` por página, os outros em ordem hierárquica).
- Parágrafo `<p>` × quebra de linha `<br>`: o parágrafo é um bloco separado; o `<br>` só pula linha.
- Formatação: `<b>`/`<strong>`, `<i>`/`<em>`, `<sub>`, `<sup>`.
- Comentários: `<!-- assim -->`, em uma ou várias linhas.

## ⚠️ Tags e atributos antigos

Os slides mostram `align`, `<font>`, `bgcolor`, `<u>`, `<s>`/`<strike>` e `<center>` para entender código legado. **No HTML5 eles estão obsoletos** — a aparência deve ir para o CSS:

```html
<!-- antigo -->
<h1 align="center"><font color="blue">Título</font></h1>
<!-- atual -->
<h1 style="text-align:center; color:blue">Título</h1>  <!-- melhor ainda: em um arquivo .css -->
```

## Minhas anotações

- Pensar primeiro no **significado** do conteúdo e escolher a tag por isso, não pela aparência.
- IDs são únicos (`#rodape`), classes se repetem (`.post`) — isso volta forte na aula de CSS.
