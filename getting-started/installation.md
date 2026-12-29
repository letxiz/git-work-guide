# Instalar o Git

## Já tenho o Git?

Abra o terminal e digite:

```bash
git --version
```

Se aparecer um número, como `git version 2.50.0`, ele já está instalado. Vá para a [configuração inicial](git-config.md).

---

## Windows

1. Baixe o instalador em [git-scm.com/download/win](https://git-scm.com/download/win).
2. Abra o arquivo baixado e clique em **Next** até o fim. As opções que já vêm marcadas servem para começar.
3. No menu Iniciar, procure e abra o **Git Bash**. É nele que você pode digitar os comandos deste guia.

## macOS

Abra o **Terminal** e digite:

```bash
xcode-select --install
```

Confirme a instalação na janela que aparecer. Outras opções estão em [git-scm.com/download/mac](https://git-scm.com/download/mac).

## Linux

No Ubuntu ou no Debian:

```bash
sudo apt update
sudo apt install git
```

Usa outro Linux? Veja o comando certo em [git-scm.com/download/linux](https://git-scm.com/download/linux).

---

## Confira se deu certo

Feche o terminal, abra de novo e digite `git --version`. Deve aparecer o número da versão.

Apareceu `command not found` ou "não é reconhecido"? O terminal ainda não achou o Git. Confirme que a instalação terminou e abra um terminal novo.

## Próximo passo

[Diga ao Git quem é você](git-config.md).
