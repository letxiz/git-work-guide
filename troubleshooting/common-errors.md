# Common Errors

## O que é?

Esta página reúne erros frequentes no uso do Git e a forma mais comum de solucioná-los.

---

## Sintaxe

```bash
git status
```

---

## Exemplo

```bash
git status
```

Saída:

```text
fatal: not a git repository
```

---

## Quando usar?

- Quando um comando retorna mensagens de erro.
- Quando o repositório não está no diretório esperado.
- Quando há problemas de configuração ou autenticação.

---

## Como resolver?

1. Verifique se você está dentro do diretório do repositório.
2. Confirme se o Git foi inicializado com `git init`.
3. Revise a configuração com `git config --list`.
4. Consulte a seção específica do problema para orientações adicionais.

---

## Dica

Mensagens de erro do Git costumam indicar exatamente o que precisa ser corrigido.
