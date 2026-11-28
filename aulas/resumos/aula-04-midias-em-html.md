# Aula 04 — Mídias, formulários, listas e tabelas em HTML

> 📄 Slides: [aula-04-midias-em-html.pdf](../slides/aula-04-midias-em-html.pdf)
> ⬅️ [Aula anterior](aula-03-fundamentos-do-html.md) · 📚 [Índice](../README.md) · ➡️ [Próxima aula](aula-05-seo-com-html.md)
> 🛠️ Atividade relacionada: [Atividade 04 — Mídias, formulários e tabelas](../../atividades/atividade-04-midias-formularios-tabelas/) · 💡 Exemplo: [02-midias-formularios-tabelas](../../exemplos/02-midias-formularios-tabelas/)

## Imagens

```html
<img src="img/foto.png" alt="Descrição da imagem" width="300">
```

- `src` e `alt` são obrigatórios. O `alt` é lido por leitores de tela e aparece se a imagem não carregar.
- Sem `width`/`height`, a imagem aparece no tamanho original. Informando só uma dimensão, a outra se ajusta **proporcionalmente**.
- Caminhos: `imagem.png` (mesma pasta), `pasta/imagem.png` (subpasta), `../imagem.png` (pasta acima).

## Vídeo e áudio (sem plugins)

```html
<video src="video.mp4" controls width="480" poster="capa.jpg"></video>

<audio controls>
  <source src="musica.mp3" type="audio/mpeg">
  <source src="musica.ogg" type="audio/ogg">
  Seu navegador não suporta áudio.
</audio>
```

- `controls` mostra play/pause/volume; sem ele o usuário não consegue controlar a mídia.
- Várias `<source>` aumentam a compatibilidade — o navegador usa a primeira que entender.

## Links

```html
<a href="https://www.google.com">Texto simples</a>
<a href="https://www.google.com"><img src="logo.png" alt="Google"></a>  <!-- imagem clicável -->
<a href="https://www.google.com" target="_blank">Abre em nova aba</a>
<a href="#contato">Vai para a seção com id="contato"</a>
```

## Listas

```html
<ol>  <!-- ordenada (numerada) -->
  <li>Passo 1</li>
  <li>Passo 2</li>
</ol>
<ul>  <!-- não ordenada (marcadores) -->
  <li>Item A</li>
  <li>Item B</li>
</ul>
```

## Tabelas

Hierarquia: `table > (thead | tbody) > tr (linha) > th/td (célula)`.

```html
<table>
  <thead>
    <tr><th>Nome</th><th>Curso</th></tr>
  </thead>
  <tbody>
    <tr><td>Ana</td><td>Engenharia</td></tr>
  </tbody>
</table>
```

## Formulários

```html
<form action="processar.php" method="post">
  <label for="nome">Nome:</label>
  <input type="text" id="nome" name="nome" required>

  <label for="email">E-mail:</label>
  <input type="email" id="email" name="email" required>

  <label for="msg">Mensagem:</label>
  <textarea id="msg" name="mensagem"></textarea>

  <button type="submit">Enviar</button>
</form>
```

- O `for` do `<label>` liga o rótulo ao `id` do campo (clicar no texto foca o campo — melhor acessibilidade).
- `type="email"` e `required` já dão validação básica no navegador.

## `id`, `class` e `<div>`

- `id` → identifica **um** elemento (único na página).
- `class` → agrupa **vários** elementos que compartilham estilo.
- `<div>` → contêiner genérico, sem significado; serve para agrupar e estilizar.

## Minhas anotações

- Antes de colocar uma `<div>`, perguntar se não existe uma tag semântica mais adequada.
- Tabela é para **dados tabulares**, não para montar layout.
