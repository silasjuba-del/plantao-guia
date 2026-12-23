# Um worktree

Grok e Cursor trabalham neste repositório, nunca em dois worktrees ao mesmo tempo.

1. `node scripts/agent-checkout.mjs instalar`
2. `node scripts/agent-checkout.mjs status`
3. Se `livre`: `node scripts/agent-checkout.mjs declarar --agente grok --worktree principal`
4. Se `aberto` por outro agente: pare. Não crie worktree, branch paralela nem outra pasta.
5. Busca antes de abrir ficha: `node scripts/indice-agentico.mjs buscar termo`
6. Fonte no Drive: `node scripts/sync-drive.mjs`. Atualize `ultima_parada` em `drive/biblioteca.json` e `parou_em` com `node scripts/agent-checkout.mjs parar --nota "..."`.
7. Commit só no worktree declarado. O hook recusa commit com status livre ou com segundo worktree.
8. Merge na `main`. Depois: `node scripts/agent-checkout.mjs limpar` e um commit só de `agents/checkout.json`.

O PDF do guia não entra no git. Clínica, cardio e nefro não emprestam miligrama ao plantão.
