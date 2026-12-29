# Configuração inicial

Antes de salvar a primeira versão, o Git precisa saber quem é você. Faça isso uma vez em cada computador.

## 1. Seu nome e e-mail

Troque pelos seus dados e mantenha as aspas:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "email@email.com"
```

Use o mesmo e-mail da sua conta do GitHub. Assim, ele reconhece que os commits são seus.

**Atenção:** esse e-mail fica gravado em cada commit. Em um projeto público, qualquer pessoa pode ver. Se não quiser mostrar o seu, abra no GitHub **Settings → Emails**, ative a opção de manter o e-mail privado e use aqui o endereço terminado em `users.noreply.github.com` que aparece lá.

## 2. O nome da branch principal

```bash
git config --global init.defaultBranch main
```

Com isso, todo projeto novo começa com a branch `main`, o mesmo nome usado pelo GitHub.

## 3. Confira

```bash
git config --global --list
```

Seu nome e e-mail devem aparecer na lista. Errou alguma coisa? Digite o mesmo comando de novo com o valor certo.

---

## Opcional: abrir mensagens no VS Code

Às vezes o Git abre um editor para você escrever uma mensagem. Se você usa o VS Code, pode escolher ele:

```bash
git config --global core.editor "code --wait"
```

Quando ele abrir, escreva a mensagem, salve e feche a aba para o Git continuar.

## Próximo passo

[Faça seu primeiro projeto](primeiro-projeto.md).
