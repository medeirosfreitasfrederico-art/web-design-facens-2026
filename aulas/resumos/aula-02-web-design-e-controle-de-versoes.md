# Aula 02 — Introdução a Web Design e controle de versões

> 📄 Slides: [aula-02-web-design-e-controle-de-versoes.pdf](../slides/aula-02-web-design-e-controle-de-versoes.pdf)
> ⬅️ [Aula anterior](aula-01-apresentacao-da-disciplina.md) · 📚 [Índice](../README.md) · ➡️ [Próxima aula](aula-03-fundamentos-do-html.md)
> 🛠️ Atividade relacionada: [Atividade 02 — Quiz de QI](../../atividades/atividade-02-quiz-de-qi/)

## O que é Web Design

Criar sites que, além de bonitos, sejam **funcionais, fáceis de usar e acessíveis**. É uma área que mistura criatividade, tecnologia e um pouco de psicologia (como as pessoas leem e navegam).

## Vocabulário da área

| Termo | Em uma frase |
|---|---|
| **Design visual** | Cores, tipografia, imagens e layout — a "cara" do site e sua identidade. |
| **UX (experiência do usuário)** | Quão fácil e agradável é usar o site: navegação, clareza, fluxo das tarefas. |
| **UI (interface do usuário)** | Os elementos com que a pessoa interage: botões, menus, formulários. |
| **Responsividade** | O site se adapta a desktop, tablet e celular. |
| **Acessibilidade** | Qualquer pessoa, inclusive com deficiência, consegue perceber, entender e navegar. |

> **UX × UI:** UX é a sensação geral de uso; UI é a aparência e o comportamento de cada componente.

### Princípios de composição

- **Equilíbrio** — distribuir os elementos sem sobrecarregar um lado da tela.
- **Contraste** — destacar o que importa com cor, tamanho ou forma.
- **Proximidade** — agrupar o que é relacionado.
- **Repetição** — manter padrões visuais para dar consistência.
- **Hierarquia** — ordenar por importância e guiar o olhar.

## As três camadas da web

| Camada | Tecnologia | Responsável por |
|---|---|---|
| Estrutura | HTML | O que existe na página (títulos, textos, imagens, links). |
| Apresentação | CSS | Como aparece (cores, fontes, espaçamentos, layout). |
| Comportamento | JavaScript | O que acontece quando o usuário interage. |

## Controle de versões, Git e GitHub

- **Versionamento** = guardar o histórico de mudanças dos arquivos, saber quem mudou o quê e poder voltar atrás.
- **Git** é a ferramenta que faz isso localmente; **GitHub** hospeda o repositório na nuvem e facilita o trabalho em grupo.

Fluxo básico usado nas atividades:

```bash
git init                         # transforma a pasta em repositório
git add .                        # prepara (stage) as alterações
git commit -m "mensagem clara"   # registra uma versão
git branch -M main
git remote add origin <url-do-repositorio>
git push -u origin main          # envia para o GitHub
```

Antes do primeiro commit:

```bash
git config --global user.name  "Seu Nome"
git config --global user.email "seu@email.com"
```

## Minhas anotações

- Mensagens de commit devem dizer **o que** mudou ("Adiciona formulário de contato"), não "update" ou "teste".
- Guia completo de comandos: [`guias/git-e-github.md`](../../guias/git-e-github.md).
