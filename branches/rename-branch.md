# Git Branch -m

## O que é?

O comando `git branch -m` renomeia uma branch local.

---

## Sintaxe

```bash
git branch -m <novo-nome>
```

Ou para renomear uma branch específica:

```bash
git branch -m <nome-atual> <novo-nome>
```

---

## Exemplo

```bash
git branch -m feature/nova-funcionalidade feature/novo-nome
```

Saída:

```text
No output
```

---

## Quando usar?

- Para ajustar o nome de uma branch conforme o contexto do trabalho.
- Quando o nome atual ficou pouco claro ou desatualizado.

---

## Dica

Para renomear uma branch remota, é necessário fazer o ajuste também no repositório remoto.
