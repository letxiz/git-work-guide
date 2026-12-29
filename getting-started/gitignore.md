# Ignorar arquivos com .gitignore

Nos comandos desta página, troque `index.html` pelo nome do seu arquivo.

## O que é?

O arquivo `.gitignore` lista o que o Git não deve começar a rastrear, como dependências, arquivos gerados e credenciais. Normalmente, ele fica na raiz do projeto e deve ser commitado.

---

## Exemplo

```gitignore
# Dependências
node_modules/

# Arquivos gerados
dist/
*.log

# Variáveis de ambiente
.env
.env.*
!.env.example
```

---

## Regras comuns

| Padrão | O que ignora |
| --- | --- |
| `.env` | Arquivos ou pastas com esse nome, em qualquer pasta |
| `dist/` | Pastas chamadas `dist` e seu conteúdo |
| `*.log` | Tudo que termina em `.log` |
| `/config.json` | Apenas o `config.json` na mesma pasta do `.gitignore` |
| `!.env.example` | Nada: cria uma exceção a uma regra anterior |

---

## O arquivo já foi commitado?

O `.gitignore` não afeta arquivos já rastreados. Adicione a regra e pare de rastrear o arquivo:

```bash
git rm --cached .env
git add .gitignore
git commit -m "chore: para de rastrear o .env"
```

O arquivo continua no seu computador, mas será removido do repositório a partir desse commit. Quem atualizar o projeto poderá ter a cópia local removida.

Para uma pasta, use `git rm -r --cached node_modules`.

---

## Cuidado com senhas e tokens

O arquivo continua no histórico mesmo depois do `git rm --cached`. Se uma credencial foi enviada para o remoto, **revogue-a e gere outra imediatamente**.

---

## Dica

Para descobrir qual regra está ignorando um arquivo:

```bash
git check-ignore -v index.html
```

O GitHub mantém modelos para várias linguagens em https://github.com/github/gitignore.
