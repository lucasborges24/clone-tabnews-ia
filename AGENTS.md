# AGENTS.md

Este arquivo orienta agentes de IA ao trabalhar neste repositório.

## Visão geral

Página única, romântica e interativa ("Lucas & Sofia"), feita em Next.js (App Router) com JavaScript puro. Apesar do nome do repositório (`clone-tabnews-ia`), **não é um clone do TabNews**.

O visual imita uma planta arquitetônica (papel com grade, rótulos de canto, cotas).

## Comandos

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm start       # serve o build de produção
npm test        # build + sobe o servidor + testes e2e (precisa do banco no ar)
npm run services:up    # sobe o postgres local (docker)
npm run services:stop  # para o postgres local
```

## Convenções

- Node: versão fixa em `engines.node` do `package.json` (fonte única). O `.nvmrc` e o CI seguem essa versão; ao trocar, atualize os dois.
- Idioma: textos da interface, comentários e mensagens de commit em português (pt-BR).
- Constantes de comportamento ficam no topo do arquivo em que são usadas. Ajuste-as ali em vez de usar números mágicos.
- Mantenha o tom e a estética: planta técnica, humor de dev, textos curtos e em minúsculas.
- Cores e fontes devem usar as variáveis CSS existentes em `app/globals.css`.

## Rotas e testes

- **Toda rota precisa de um teste e2e** em `tests/`, espelhando o caminho da rota (ex.: `/api/v1/status` → `tests/api/v1/status/get.test.js`).
- Os testes e2e acessam o servidor de produção (`next start`) e o banco **de verdade**. Não use mocks de banco nem de rede.
- O servidor sobe uma vez só, em `tests/setup.js`. Porta e URL ficam em `tests/config.js`.
- Rota nova sem teste e2e não deve ser mergeada.
- Credenciais do banco local ficam em `.env.development` (fora do git). No CI, vêm do ambiente em `.github/workflows/testes.yml`.

## Fluxo de trabalho (GitHub Flow)

- Siga o GitHub Flow: nunca commite direto na `main`. Todo trabalho vai em uma branch curta e entra por pull request.
- **Sempre parta da `main` atualizada**: `git switch main && git pull` antes de `git switch -c <branch>`.
- Abra o PR, espere os checks (`testes`, `eslint`, `prettier`) ficarem verdes e só então faça o merge.
- **Depois do merge, apague a branch local e a remota** (`git push origin --delete <branch>` e `git branch -d <branch>`) e volte para a `main` atualizada.

## Cuidados

- **Mobile primeiro**: o site será aberto principalmente no celular. Use `100dvh`, evite depender de hover e teste toques.
- Não commite `.next/` nem `node_modules/`.
- Este projeto é pessoal e tem conteúdo íntimo (nomes, data de casamento). Não altere esse conteúdo sem pedido explícito.
