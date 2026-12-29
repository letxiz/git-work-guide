# Git Commit

## O que é?

O comando `git commit` salva uma versão do projeto com tudo que você escolheu usando `git add`. A mensagem funciona como uma etiqueta: explica o que mudou. A versão fica só no seu computador até você usar `git push`.

---

## Sintaxe

```bash
git commit -m "mensagem do commit"
```

---

## Exemplo

```bash
git commit -m "Adiciona documentação inicial"
```

Saída:

```text
[main 1a2b3c4] Adiciona documentação inicial
 1 file changed, 2 insertions(+)
```

---

## Quando usar?

- Após preparar as alterações com `git add`.
- Para salvar um conjunto lógico de mudanças.

---

## Dica

Use mensagens de commit claras e objetivas, descrevendo o que foi alterado.
