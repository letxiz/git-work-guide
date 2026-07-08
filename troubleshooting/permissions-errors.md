# Permissions Errors

## O que é?

Esse problema ocorre quando o Git ou o sistema operacional impede a modificação ou leitura de determinados arquivos ou diretórios.

---

## Sintaxe

```bash
git add .
```

---

## Exemplo

```bash
git add .
```

Saída:

```text
error: could not open 'arquivo.txt' for writing
```

---

## Quando usar?

- Quando arquivos não podem ser alterados ou salvos.
- Quando há problemas de permissões no sistema operacional.
- Quando um arquivo está protegido ou travado por outro processo.

---

## Como resolver?

1. Verifique se o arquivo ou pasta possui permissões adequadas.
2. Feche programas que possam estar usando o arquivo.
3. Ajuste as permissões no sistema operacional, se necessário.
4. Tente executar o comando novamente.

---

## Dica

Em ambientes Windows, confira se o arquivo não está aberto em outro editor ou aplicativo.
