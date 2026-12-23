import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { Globe, Search } from "lucide-react";
import { fichas } from "@/data/catalog";
import { pesquisarWeb, type PesquisaWeb } from "@/lib/pesquisa-web";

function textoLimpo(texto: string) {
  return texto
    .replace(/\[\[?\d+\]\]?\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function Pesquisa() {
  const [q, setQ] = useState("");
  const [pedido, setPedido] = useState("");
  const [busy, setBusy] = useState(false);
  const [resultado, setResultado] = useState<PesquisaWeb | null>(null);

  const locais = useMemo(() => {
    const termo = pedido.trim().toLowerCase();
    if (termo.length < 3) return [];
    return fichas
      .filter((f) =>
        [f.nome, f.cid, f.foco, ...f.sinonimos, ...f.receitas.flatMap((r) => r.farmacos)]
          .join(" ")
          .toLowerCase()
          .includes(termo),
      )
      .slice(0, 5);
  }, [pedido]);

  async function buscar(e: FormEvent) {
    e.preventDefault();
    const termo = q.trim();
    if (termo.length < 3 || busy) return;
    setPedido(termo);
    setBusy(true);
    setResultado(null);
    try {
      const resp = await pesquisarWeb({ data: { q: termo } });
      setResultado(resp);
    } catch (err) {
      setResultado({
        ok: false,
        error: err instanceof Error ? err.message : "Não foi possível buscar.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-28 pt-5">
      <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Fora do guia</p>
      <h1 className="mt-1 font-display text-3xl leading-tight font-semibold">Pesquisa web</h1>
      <p className="mt-2 text-sm text-muted">
        Uma busca por vez. O que voltar da web não é prescrição e não substitui a ficha. Dose só vale se a fonte citada disser.
      </p>

      <form onSubmit={buscar} className="mt-4 flex flex-col gap-2">
        <label className="flex min-h-11 items-center gap-2 rounded-card border border-line bg-surface px-3">
          <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
          <span className="sr-only">Consulta</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ex.: dose de adenosina na TSV"
            className="w-full bg-transparent py-3 text-base text-fg outline-none placeholder:text-muted"
          />
        </label>
        <button
          type="submit"
          disabled={busy || q.trim().length < 3}
          className="min-h-11 rounded-full bg-primary text-sm font-semibold text-ink disabled:opacity-50"
        >
          {busy ? "Buscando…" : "Buscar na web"}
        </button>
      </form>

      {locais.length > 0 ? (
        <section className="mt-6">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Nas fichas</h2>
          <ul className="mt-2 flex flex-col gap-2">
            {locais.map((f) => (
              <li key={f.id}>
                <Link
                  to="/"
                  search={{ ficha: f.id }}
                  className="block rounded-card border border-line bg-surface px-4 py-3"
                >
                  <p className="font-display text-lg font-semibold">{f.nome}</p>
                  <p className="text-sm text-muted">{f.foco}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {resultado?.ok === false ? (
        <p className="mt-6 text-sm text-fg">{resultado.error}</p>
      ) : null}

      {resultado?.ok ? (
        <article className="mt-6 rounded-card border border-line bg-surface p-4">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-primary uppercase">
            <Globe className="size-4" aria-hidden="true" />
            Web
          </div>
          <p className="mt-3 text-sm whitespace-pre-wrap">{textoLimpo(resultado.texto)}</p>
          {resultado.fontes.length > 0 ? (
            <ul className="mt-4 flex flex-col gap-2">
              {resultado.fontes.map((fonte) => (
                <li key={fonte.url}>
                  <a
                    href={fonte.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-primary underline"
                  >
                    {fonte.titulo}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted">A resposta não trouxe link. Não use número sem abrir a fonte.</p>
          )}
        </article>
      ) : null}
    </main>
  );
}

export const Route = createFileRoute("/pesquisa")({ component: Pesquisa });
