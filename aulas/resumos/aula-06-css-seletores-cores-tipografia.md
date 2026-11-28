# Aula 06 — CSS: seletores, cores, tipografia e layouts básicos

> 📄 Slides: [aula-06-css-seletores-cores-tipografia.pdf](../slides/aula-06-css-seletores-cores-tipografia.pdf)
> ⬅️ [Aula anterior](aula-05-seo-com-html.md) · 📚 [Índice](../README.md) · ➡️ [Próxima aula](aula-07-css-box-model-e-flexbox.md)
> 🛠️ Atividade relacionada: [Atividade 06 — Fan site Brawl Stars](../../atividades/atividade-06-fan-site-brawl-stars/) · 💡 Exemplo: [04-css-seletores-e-tipografia](../../exemplos/04-css-seletores-e-tipografia/)

## Antes do código: regras do projeto final

A aula trouxe os requisitos do projeto da AC2/AF. O site precisa ter:

| Requisito | Mínimo |
|---|---|
| Páginas diferentes, interligadas por links | 5 |
| Mídias (imagens, vídeos, áudios...) | 20 |
| Estilizações CSS diferentes | 30 |
| Funcionalidades | 10 |
| Commits no GitHub | 30 |
| Menu interativo, responsividade (desktop/tablet/celular), README.md e deploy | obrigatórios |

## Benchmarking e prototipação

- **Benchmarking:** estudar soluções parecidas que já existem para achar padrões de interface, comparar funcionalidades e não repetir erros dos outros.
- **Prototipação:** desenhar a interface antes de programar para validar a ideia cedo e reduzir retrabalho. Ferramentas citadas: Figma (plugins html.to.design, Musho.ai) e ferramentas com IA como o Stitch, do Google.

## Sintaxe do CSS

```css
seletor {
  propriedade: valor;
}

body { background-color: #FF0000; }   /* equivale ao antigo <body bgcolor="#FF0000"> */
```

## Três formas de aplicar

| Forma | Como | Quando usar |
|---|---|---|
| In-line | `<p style="color:red">` | Só testes ou ajustes pontuais. |
| Interno | `<style>` dentro do `<head>` | Estilo de uma única página. |
| **Externo** | `<link rel="stylesheet" href="style.css">` | **Recomendado**: reaproveita em várias páginas e facilita a manutenção. |

## Seletores básicos

```css
p { }                 /* por tag: todos os <p> */
.botao-primario { }   /* por classe: vários elementos */
#cabecalho { }        /* por id: um elemento único */
nav a { }             /* descendente: links dentro do nav */
a:hover { }           /* pseudo-classe: estado do elemento */
```

## Propriedades vistas em aula

| Grupo | Propriedades |
|---|---|
| Cor | `color`, `background-color` |
| Texto | `font-family`, `font-size` (px, em, rem, %), `text-align` |
| Espaço | `margin` (fora da borda), `padding` (dentro da borda), `border` |
| Tamanho | `width`, `height` |
| Exibição | `display: block / inline / flex` |
| Posição | `position: static / relative / absolute / fixed` + `top`, `right`, `bottom`, `left` |

Atalhos de `margin`/`padding`:

```css
margin: 20px;                 /* os 4 lados */
padding: 10px 20px;           /* vertical | horizontal */
margin: 10px 5px 15px 20px;   /* topo | direita | baixo | esquerda (sentido horário) */
```

## Minhas anotações

- A "cascata" do nome: quando duas regras batem no mesmo elemento, vale a mais específica (id > classe > tag); empatando, vale a última escrita.
- Material de apoio do professor: [github.com/deivisontakatu/aula-css](https://github.com/deivisontakatu/aula-css).
- Referência rápida de propriedades: [`guias/css-referencia-rapida.md`](../../guias/css-referencia-rapida.md).
