# 💡 Exemplos práticos

Exemplos curtos que escrevi para revisar cada tema, todos comentados linha a linha. Diferente das atividades (que são trabalhos grandes do grupo), aqui cada pasta isola **um assunto** para consulta rápida.

| Nº | Exemplo | Tema | Aula | Arquivos |
|:--:|---|---|:--:|---|
| 01 | [Estrutura semântica](01-estrutura-semantica/) | Esqueleto HTML5 com `header`, `nav`, `main`, `article`, `aside`, `footer` | [03](../aulas/resumos/aula-03-fundamentos-do-html.md) | `index.html` |
| 02 | [Mídias, formulários e tabelas](02-midias-formularios-tabelas/) | `img`, `video`, `audio`, links, listas, tabela e formulário | [04](../aulas/resumos/aula-04-midias-em-html.md) | `index.html` |
| 03 | [SEO no head](03-seo-no-head/) | `title`, `meta description`, `canonical`, breadcrumb e JSON-LD | [05](../aulas/resumos/aula-05-seo-com-html.md) | `index.html` |
| 04 | [CSS: seletores e tipografia](04-css-seletores-e-tipografia/) | CSS in-line, interno e externo; seletores; `position` | [06](../aulas/resumos/aula-06-css-seletores-cores-tipografia.md) | `index.html`, `style.css` |
| 05 | [Box Model e Flexbox](05-box-model-e-flexbox/) | Camadas da caixa e painel interativo de Flexbox | [07](../aulas/resumos/aula-07-css-box-model-e-flexbox.md) | `index.html`, `style.css` |
| 06 | [JavaScript básico](06-javascript-basico/) | Calculadora de média com variáveis, laços, funções, arrays, objetos e eventos | [08](../aulas/resumos/aula-08-javascript-sintaxe-e-estruturas.md) | `index.html`, `script.js` |

## Como rodar

Não precisa instalar nada: basta abrir o `index.html` de cada pasta no navegador. No VS Code, a extensão **Live Server** recarrega a página sozinha a cada alteração.

```bash
# ou, pelo terminal, um servidor local simples:
cd exemplos
python -m http.server 8000   # depois acesse http://localhost:8000
```

> Os exemplos 02 e 03 usam imagens, vídeo e áudio de demonstração hospedados pelo MDN (licença CC0), então precisam de internet para carregar as mídias.

⬅️ [Voltar ao início](../README.md)
