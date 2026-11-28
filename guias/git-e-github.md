# Git e GitHub — guia rápido

⬅️ [Guias](README.md) · 📚 Aula relacionada: [Aula 02](../aulas/resumos/aula-02-web-design-e-controle-de-versoes.md)

## Conceitos

| Termo | Significado |
|---|---|
| **Repositório** | Pasta cujo histórico é controlado pelo Git. |
| **Commit** | Uma "foto" do projeto em um momento, com mensagem e autor. |
| **Staging (área de preparação)** | Onde ficam as mudanças escolhidas para o próximo commit. |
| **Branch** | Linha de desenvolvimento paralela (ex.: `main`, `menu-mobile`). |
| **Remote / origin** | A cópia do repositório no GitHub. |
| **Push / Pull** | Enviar / trazer commits do GitHub. |
| **Pull Request** | Pedido para juntar uma branch na outra, com revisão. |

## Configuração (uma vez por computador)

```bash
git config --global user.name  "Seu Nome"
git config --global user.email "seu@email.com"
git --version
```

## Começar um projeto

```bash
# opção A: projeto novo local
git init
git add .
git commit -m "Cria estrutura inicial do projeto"
git branch -M main
git remote add origin https://github.com/usuario/repositorio.git
git push -u origin main

# opção B: copiar um repositório que já existe
git clone https://github.com/usuario/repositorio.git
```

## Dia a dia

```bash
git status                 # o que mudou?
git add arquivo.html       # prepara um arquivo
git add .                  # prepara tudo
git commit -m "Adiciona seção de contato"
git push                   # envia
git pull                   # atualiza com o que o grupo enviou
git log --oneline          # histórico resumido
```

## Branches (trabalho em grupo)

```bash
git switch -c menu-mobile  # cria e entra na branch
# ... edita e commita ...
git push -u origin menu-mobile
# no GitHub: abrir Pull Request → revisar → Merge
git switch main
git pull
```

## Desfazer coisas

```bash
git restore arquivo.css           # descarta mudanças não commitadas no arquivo
git restore --staged arquivo.css  # tira do staging, mantém a mudança
git commit --amend -m "Nova msg"  # corrige a mensagem do último commit (antes do push)
git revert <hash>                 # cria um commit que desfaz outro (seguro após push)
```

## Boas mensagens de commit

- Verbo no presente + o que mudou: `Adiciona`, `Corrige`, `Ajusta`, `Remove`.
- Uma mudança lógica por commit.
- ✅ `Corrige alinhamento do menu no celular` · ❌ `update`, `aaa`, `final2`

## Publicar com GitHub Pages

1. No repositório: **Settings → Pages**.
2. Em *Source*, escolha a branch `main` e a pasta `/ (root)`.
3. Depois de alguns minutos o site fica em `https://usuario.github.io/repositorio/`.

## `.gitignore`

Arquivo que lista o que **não** deve ir para o repositório:

```
node_modules/
.DS_Store
.vscode/
*.log
```
