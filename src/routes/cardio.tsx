import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, Copy, Search } from "lucide-react";
import {
  FONTE_CARDIO,
  GRUPOS,
  temaCardioById,
  temasCardio,
  textoTema,
  type GrupoCardio,
  type TemaCardio,
} from "@/data/cardio";

type Busca = { t?: string };

export const Route = createFileRoute("/cardio")({
  validateSearch: (search: Record<string, unknown>): Busca => {
    const t = search.t;
    if (typeof t !== "string" || t.length < 1 || t.length > 40) return {};
    return { t };
  },
  component: Cardio,
});

function Cardio() {
  const { t } = Route.useSearch();
  const navigate = Route.useNavigate();
  const aberto = t ? temaCardioById(t) : undefined;

  function abrir(id: string | null) {
    navigate({ search: id ? { t: id } : {} });
  }

  if (aberto) return <Ficha tema={aberto} onBack={() => abrir(null)} />;
  return <Lista onOpen={abrir} />;
}

function Lista({ onOpen }: { onOpen: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [grupo, setGrupo] = useState<GrupoCardio | "todas">("todas");

  const lista = useMemo(() => {
    const termo = q.trim().toLowerCase();
    return temasCardio.filter((item) => {
      if (grupo !== "todas" && item.grupo !== grupo) return false;
      if (!termo) return true;
      return [item.nome, item.cid, item.definicao, item.conduta, item.farmaco ?? ""].join(" ").toLowerCase().includes(termo);
    });
  }, [q, grupo]);

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-28 pt-5">
      <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Diretriz · não é o guia</p>
      <h1 className="mt-1 font-display text-3xl leading-tight font-semibold">Cardiologia</h1>
      <p className="mt-2 text-sm text-muted">
        {temasCardio.length} fichas. Nenhuma posologia veio fechada: o fármaco aparece pelo nome, sem miligrama para assinar.
      </p>
      <aside className="mt-4 rounded-card border border-line bg-surface px-4 py-3 text-sm">{FONTE_CARDIO}</aside>

      <label className="mt-4 flex min-h-11 items-center gap-2 rounded-card border border-line bg-surface px-3">
        <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
        <span className="sr-only">Buscar na cardiologia</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Doença, CID ou fármaco"
          className="w-full bg-transparent py-3 text-base text-fg outline-none placeholder:text-muted"
        />
      </label>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {GRUPOS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGrupo(g.id)}
            className={
              "shrink-0 rounded-full border px-3 py-2 text-sm font-semibold " +
              (grupo === g.id ? "border-primary bg-primary text-ink" : "border-line bg-surface text-fg")
            }
          >
            {g.nome}
          </button>
        ))}
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {lista.length === 0 ? (
          <li className="rounded-card border border-line bg-surface px-4 py-6 text-sm text-muted">Nada com esse filtro.</li>
        ) : (
          lista.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onOpen(item.id)}
                className="flex min-h-11 w-full flex-col gap-1 rounded-card border border-line bg-surface px-4 py-3 text-left"
              >
                <span className="font-display text-lg leading-tight font-semibold">{item.nome}</span>
                <span className="line-clamp-2 text-sm text-muted">{item.conduta}</span>
                <span className="text-xs font-semibold tracking-wide text-primary uppercase">{item.cid} · sem dose fechada</span>
              </button>
            </li>
          ))
        )}
      </ul>
    </main>
  );
}

function Ficha({ tema, onBack }: { tema: TemaCardio; onBack: () => void }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(textoTema(tema));
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 1600);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-28 pt-3">
      <div className="sticky top-0 z-10 -mx-4 mb-4 flex items-center gap-2 border-b border-line bg-bg/95 px-4 py-2 backdrop-blur">
        <button type="button" onClick={onBack} className="inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Lista
        </button>
        <button type="button" onClick={copiar} className="ml-auto inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold text-primary">
          <Copy className="size-4" aria-hidden="true" />
          {copiado ? "Copiado" : "Copiar"}
        </button>
      </div>

      <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">{tema.cid} · sem miligrama</p>
      <h1 className="mt-1 font-display text-3xl leading-tight font-semibold">{tema.nome}</h1>
      <p className="mt-3 text-base">{tema.definicao}</p>

      <Bloco titulo="Quadro">{tema.quadro}</Bloco>
      <section className="mt-5">
        <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Diagnóstico</h2>
        <p className="mt-2 text-sm">{tema.diagnostico}</p>
      </section>
      <section className="mt-5">
        <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Conduta</h2>
        <p className="mt-2 text-sm">{tema.conduta}</p>
      </section>
      <Bloco titulo="O que pode complicar">{tema.complicacoes}</Bloco>

      <aside className="mt-5 rounded-card border border-primary/40 bg-surface px-4 py-3 text-sm">
        <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">Sem receita</p>
        <p className="mt-2">{tema.farmaco ?? "Este lote não nomeia um fármaco com posologia."}</p>
        {tema.alerta ? <p className="mt-2 text-muted">{tema.alerta}</p> : null}
      </aside>

      <p className="mt-5 text-xs text-muted">{tema.fonte}</p>
    </main>
  );
}

function Bloco({ titulo, children }: { titulo: string; children: string[] }) {
  return (
    <section className="mt-5">
      <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{titulo}</h2>
      <ul className="mt-2 flex flex-col gap-1 border-l-2 border-line pl-3 text-sm">
        {children.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
