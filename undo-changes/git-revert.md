# Git Revert

Nos comandos desta página, troque `a1b2c3d` pelo código do seu commit.

## O que é?

O comando `git revert` cria uma nova versão que faz o contrário de outra. A antiga continua no histórico, por isso é a opção mais segura para algo que já foi enviado.

---

## Para que serve?

- Desfazer alterações de forma segura.
- Remover o efeito de um commit específico em branches compartilhadas.
- Manter um histórico claro para equipe e auditoria.

---

## Sintaxe

```bash
git revert a1b2c3d
```

---

## Principais opções

```bash
git revert HEAD
```

- Reverte o último commit criado.

```bash
git revert --no-edit a1b2c3d
```

- Cria o commit de reversão sem abrir o editor para mensagem.

```bash
git revert -n a1b2c3d
```

- Reverte as alterações sem criar automaticamente um commit.

---

## Exemplos práticos de uso

### 1. Reverter o último commit

```bash
git revert HEAD
```

### 2. Reverter um commit específico

```bash
git log --oneline -5
```

```bash
git revert 1a2b3c4
```

### 3. Reverter sem abrir o editor de mensagem

```bash
git revert --no-edit 1a2b3c4
```

---

## Quando utilizar?

- Quando o commit já foi enviado para o repositório remoto.
- Quando a equipe precisa preservar o histórico sem reescrever commits.
- Quando você quer desfazer uma mudança com segurança em ambiente profissional.

---

## Cuidados e erros comuns

- `git revert` não apaga o commit original; ele cria outro commit de reversão.
- Se houver conflitos, será necessário resolvê-los manualmente.
- Em commits que alteraram várias partes do código, pode ser necessário revisar o resultado com cuidado.

---

## Diferença entre `git reset` e `git revert`

- `git reset` move o ponteiro do branch e pode reescrever o histórico.
- `git revert` cria um novo commit de desfazimento, preservando o histórico.

Exemplo profissional:

```bash
git log --oneline -3
```

```bash
git revert 1a2b3c4
```

Esse fluxo é recomendado quando o commit já está compartilhado com outros desenvolvedores.
