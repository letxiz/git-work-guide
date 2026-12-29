# Erros de permissão

## O que aconteceu?

O computador não deixou o Git ler ou mudar um arquivo. Quase sempre é porque outro programa está usando esse arquivo.

Mensagens comuns:

```text
error: open("planilha.xlsx"): Permission denied
error: unable to unlink old 'planilha.xlsx': Invalid argument
fatal: Unable to create '.../.git/index.lock': File exists.
```

---

## Um arquivo não pode ser lido ou mudado

1. Feche os programas que usam o arquivo, como Word, Excel ou o próprio projeto rodando.
2. Se a pasta fica no OneDrive ou no Google Drive, espere a sincronização terminar.
3. Digite o comando de novo.

Se continuar, reinicie o computador e tente outra vez. Evite abrir o terminal como administrador: isso pode criar arquivos que depois o seu usuário não consegue mudar.

---

## `index.lock: File exists`

O Git cria esse arquivo enquanto trabalha e apaga no fim. Se ele ficou, há um comando aberto ou algum foi interrompido.

1. Feche outros terminais e programas que usam o Git nesse projeto, como o VS Code.
2. Espere um pouco e tente de novo.
3. Só se tiver certeza de que nenhum comando do Git está rodando, apague o arquivo, na pasta principal do projeto:

```bash
rm .git/index.lock
```

Apague somente o `index.lock`. A pasta `.git` guarda todas as versões do projeto.

---

## A mensagem fala de `publickey` ou `403`?

O problema é o acesso ao GitHub, não o seu computador. Veja [Erros de autenticação](authentication-errors.md).
