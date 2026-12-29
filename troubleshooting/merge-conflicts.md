# Conflitos de merge

## O que é?

Um conflito de merge acontece quando o Git não consegue combinar automaticamente as alterações de duas branches, geralmente porque ambas mudaram o mesmo trecho.

---

## Exemplo

```bash
git merge feature/nova-funcionalidade
```

Saída:

```text
Auto-merging arquivo.txt
CONFLICT (content): Merge conflict in arquivo.txt
Automatic merge failed; fix conflicts and then commit the result.
```

---

## Como ler os marcadores

O Git marca o trecho em conflito dentro do arquivo:

```text
<<<<<<< HEAD
titulo: Oi
=======
titulo: Bem-vindo
>>>>>>> feature/nova-funcionalidade
```

- Entre `<<<<<<<` e `=======`: a versão da sua branch atual.
- Entre `=======` e `>>>>>>>`: a versão da branch que está sendo integrada.

Em um **rebase**, os lados se invertem: `HEAD` é a base, e o outro lado é o seu commit.

---

## Como resolver?

1. Veja os arquivos em conflito com `git status`. Eles aparecem como `both modified`.
2. Abra cada arquivo e decida o resultado: uma das versões ou uma combinação das duas.
3. Apague os três marcadores. O trecho acima poderia ficar assim:

```text
titulo: Oi, bem-vindo
```

4. Marque o arquivo como resolvido e conclua o merge:

```bash
git add arquivo.txt
git commit
```

---

## Quero desistir do merge

```bash
git merge --abort
```

Isso cancela o merge e tenta restaurar o estado anterior. Consulte [Desfazer merge](undo-merge.md).

---

## Dica

Antes do commit, execute os testes do projeto e procure marcadores esquecidos com `git diff --check HEAD`.
