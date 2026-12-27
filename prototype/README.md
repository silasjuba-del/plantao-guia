# Protótipo de UI/UX do plantão

Pasta separada. Não substitui a interface atual em `src/`.

O protótipo só lê o catálogo já publicado (`src/data/catalog.ts` e lotes). Não inventa ficha, não muda dose e não mistura clínica, cardio nem nefro.

## Como abrir

Na raiz do repositório, com Node 22:

```sh
node --experimental-strip-types prototype/server.mjs
```

Abre em `http://127.0.0.1:8090/`.

Fluxo: busca, lista, abrir uma ficha existente (por exemplo `#/ficha/sepse` ou `#/ficha/celulite`) e estado vazio (`#/vazio` ou uma busca sem resultado).

A interface atual continua nas rotas de `src/routes/`. Este PR não deve ser mesclado sem o usuário pedir.
