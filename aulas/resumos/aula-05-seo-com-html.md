# Aula 05 — SEO com HTML

> 📄 Slides: [aula-05-seo-com-html.pdf](../slides/aula-05-seo-com-html.pdf)
> ⬅️ [Aula anterior](aula-04-midias-em-html.md) · 📚 [Índice](../README.md) · ➡️ [Próxima aula](aula-06-css-seletores-cores-tipografia.md)
> 🛠️ Atividade relacionada: [Atividade 05 — Site institucional com SEO](../../atividades/atividade-05-site-institucional-seo/) · 💡 Exemplo: [03-seo-no-head](../../exemplos/03-seo-no-head/)

## O que é SEO

**Search Engine Optimization**: técnicas para que o site apareça mais bem posicionado nos buscadores de forma **orgânica** (sem pagar).

| SEO orgânico | Links patrocinados |
|---|---|
| Resultado demora, mas se mantém. | Resultado imediato. |
| Sem custo por clique. | Custo alto e só dura enquanto a campanha estiver paga. |

Três frentes: entender o que o usuário busca, planejar conteúdo relevante e deixar o site rápido e bem estruturado.

## Como o buscador "lê" o site

1. **Crawling (rastreamento)** — robôs percorrem a web procurando páginas novas ou atualizadas. Um *sitemap* ajuda.
2. **Indexação** — o conteúdo é analisado (textos, títulos, imagens, tags, palavras-chave) e catalogado por tema.
3. **Ranqueamento** — a página é posicionada conforme vários fatores.

**Fatores que pesam:** arquitetura do site, autoridade da página/domínio, HTTPS, conteúdo único, palavra-chave no título, responsividade, URLs amigáveis, velocidade, TrustRank.

**PageRank:** nota (0 a 10) baseada na quantidade e qualidade de links que apontam para a página. Perdeu peso para "autoridade de domínio", mas bons links ainda contam. Ferramentas usadas na aula: seositecheckup.com e smallseotools.com.

## Checklist de SEO no HTML

### No `<head>`
- [ ] `<title>` único por página, até ~60 caracteres.
- [ ] `<meta name="description">` clara, até ~155 caracteres.
- [ ] `<meta name="viewport">` para celular.
- [ ] `<link rel="canonical">` para evitar conteúdo duplicado.
- [ ] Favicon e manifest (identidade e mais cliques).

### Na estrutura
- [ ] `<html lang="pt-BR">`.
- [ ] Tags semânticas (`header`, `main`, `article`, `section`, `footer`).
- [ ] **Um** `<h1>`; `h2`/`h3` em ordem, sem pular níveis só por estética.
- [ ] Links descritivos (nada de "clique aqui"), links internos e *breadcrumbs*.

### Mídia
- [ ] `alt` descritivo, sem encher de palavra-chave.
- [ ] `width` e `height` nas imagens para o layout não "pular" enquanto carrega.

### Extras
- [ ] Dados estruturados em **JSON-LD** (FAQ, Article, Product) → *rich results* e maior CTR.
- [ ] `<meta name="robots" content="noindex, nofollow">` só em páginas que não devem aparecer (ex.: resultados de busca interna).
- [ ] Acessibilidade: rótulos claros, contraste e navegação por teclado também melhoram o SEO.

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Curso de Web Design | Facens</title>
  <meta name="description" content="Materiais, resumos e projetos da disciplina de Web Design.">
  <link rel="canonical" href="https://exemplo.com/web-design">
  <link rel="icon" href="favicon.ico">
</head>
```

## Minhas anotações

- Boa parte do SEO "técnico" é simplesmente escrever HTML semântico e correto.
- A aparência dos títulos se resolve no CSS; o nível do heading tem que refletir a hierarquia do conteúdo.
