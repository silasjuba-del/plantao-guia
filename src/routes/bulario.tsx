import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { bulario } from "@/data/bulario";
import { fichaById } from "@/data/catalog";

export const Route = createFileRoute("/bulario")({ component: Bulario });

function Bulario() {
  const [q, setQ] = useState("");
  const [aberto, setAberto] = useState<string | null>(null);

  const lista = useMemo(() => {
    const termo = q.trim().toLowerCase();
    if (!termo) return bulario;
    return bulario.filter((b) => {
      const blob = [b.nome, ...b.usos.map((u) => u.fichaNome)].join(" ").toLowerCase();
      return blob.includes(termo);
    });
  }, [q]);

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-28 pt-5">
      <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Do que já está nas fichas</p>
      <h1 className="mt-1 font-display text-3xl leading-tight font-semibold">Bulário</h1>
      <p className="mt-2 text-sm text-muted">
        {bulario.length} fármacos citados nas receitas. Não é bula de fabricante: é o trecho da ficha em que o nome aparece.
      </p>

      <label className="mt-4 flex min-h-11 items-center gap-2 rounded-card border border-line bg-surface px-3">
        <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
        <span className="sr-only">Buscar fármaco</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Nome do fármaco ou da doença"
          className="w-full bg-transparent py-3 text-base text-fg outline-none placeholder:text-muted"
        />
      </label>

      <ul className="mt-4 flex flex-col gap-2">
        {lista.map((b) => {
          const abertoEste = aberto === b.id;
          return (
            <li key={b.id} className="rounded-card border border-line bg-surface">
              <button
                type="button"
                onClick={() => setAberto(abertoEste ? null : b.id)}
                className="flex min-h-11 w-full items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <span>
                  <span className="block font-display text-lg font-semibold">{b.nome}</span>
                  <span className="text-sm text-muted">
                    {b.usos.length} {b.usos.length === 1 ? "ficha" : "fichas"}
                  </span>
                </span>
                <span className="text-sm text-primary">{abertoEste ? "Fechar" : "Abrir"}</span>
              </button>
              {abertoEste ? (
                <div className="flex flex-col gap-3 border-t border-line px-4 py-3">
                  {b.usos.map((uso) => (
                    <article key={uso.fichaId + uso.cenario}>
                      <p className="text-sm font-semibold">{uso.fichaNome}</p>
                      <p className="text-sm text-muted">{uso.cenario}</p>
                      <ul className="mt-1 flex flex-col gap-1 text-sm">
                        {uso.trechos.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      <p className="mt-1 text-xs text-muted">
                        {fichaById(uso.fichaId)?.fontes[0] ?? "Fonte da ficha"}
                      </p>
                      <Link
                        to="/"
                        search={{ ficha: uso.fichaId }}
                        className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primary"
                      >
                        Abrir ficha
                      </Link>
                    </article>
                  ))}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      {lista.length === 0 ? (
        <p className="mt-8 text-center text-sm text-muted">Nenhum fármaco com esse nome nas fichas.</p>
      ) : null}
    </main>
  );
}
