import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, Copy, Search, Star } from "lucide-react";
import { AREAS, FONTE_CLINICA, topicoById, topicos, type AreaId, type Topico } from "@/data/clinica";

const GUARDADAS = "clinica-guardadas";

type Busca = { t?: string };

export const Route = createFileRoute("/clinica")({
  validateSearch: (search: Record<string, unknown>): Busca => {
    const t = search.t;
    if (typeof t !== "string" || t.length < 1 || t.length > 40) return {};
    return { t };
  },
  component: Clinica,
});

function loadGuardadas(): string[] {
  try {
    const raw = localStorage.getItem(GUARDADAS);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function Clinica() {
  const { t } = Route.useSearch();
  const navigate = Route.useNavigate();
  const aberto = t ? topicoById(t) : undefined;

  function abrir(id: string | null) {
    navigate({ search: id ? { t: id } : {}, replace: false });
  }

  if (aberto) return <Ficha topico={aberto} onBack={() => abrir(null)} />;
  return <Lista onOpen={abrir} />;
}

function Lista({ onOpen }: { onOpen: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [area, setArea] = useState<AreaId | "todas" | "guardadas">("todas");
  const [guardadas] = useState<string[]>(() => loadGuardadas());

  const lista = useMemo(() => {
    const termo = q.trim().toLowerCase();
    return topicos.filter((item) => {
      if (area === "guardadas" && !guardadas.includes(item.id)) return false;
      if (area !== "todas" && area !== "guardadas" && item.area !== area) return false;
      if (!termo) return true;
      const blob = [item.nome, item.resumo, ...item.blocos.flatMap((b) => [b.titulo, ...b.itens])]
        .join(" ")
        .toLowerCase();
      return blob.includes(termo);
    });
  }, [q, area, guardadas]);

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-28 pt-5">
      <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Harrison 16ª · apontamento</p>
      <h1 className="mt-1 font-display text-3xl leading-tight font-semibold">Clínica médica</h1>
      <p className="mt-2 text-sm text-muted">
        {topicos.length} fichas de estudo. Onde o resumo não traz dose, a ficha também não traz. Não mistura com o guia do plantão.
      </p>

      <aside className="mt-4 rounded-card border border-line bg-surface px-4 py-3 text-sm">
        <p>{FONTE_CLINICA}</p>
      </aside>

      <label className="mt-4 flex min-h-11 items-center gap-2 rounded-card border border-line bg-surface px-3">
        <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
        <span className="sr-only">Buscar na clínica médica</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Sintoma, doença ou número"
          className="w-full bg-transparent py-3 text-base text-fg outline-none placeholder:text-muted"
        />
      </label>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        <Chip ativo={area === "todas"} onClick={() => setArea("todas")}>
          Todas · {topicos.length}
        </Chip>
        <Chip ativo={area === "guardadas"} onClick={() => setArea("guardadas")}>
          Guardadas · {guardadas.length}
        </Chip>
        {AREAS.map((a) => (
          <Chip key={a.id} ativo={area === a.id} onClick={() => setArea(a.id)}>
            {a.nome}
          </Chip>
        ))}
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {lista.length === 0 ? (
          <li className="rounded-card border border-line bg-surface px-4 py-6 text-sm text-muted">
            Nada com esse filtro. O resumo só cobre gastro, nefro, cardio, pneumo e hemato.
          </li>
        ) : (
          lista.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onOpen(item.id)}
                className="flex min-h-11 w-full flex-col gap-1 rounded-card border border-line bg-surface px-4 py-3 text-left"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-display text-lg leading-tight font-semibold">{item.nome}</span>
                  {guardadas.includes(item.id) ? <Star className="size-4 shrink-0 fill-primary text-primary" aria-hidden="true" /> : null}
                </span>
                <span className="text-sm text-muted">{item.resumo}</span>
                <span className="text-xs font-semibold tracking-wide text-primary uppercase">
                  {AREAS.find((a) => a.id === item.area)?.nome} · {item.paginas}
                </span>
              </button>
            </li>
          ))
        )}
      </ul>
    </main>
  );
}

function Ficha({ topico, onBack }: { topico: Topico; onBack: () => void }) {
  const [guardadas, setGuardadas] = useState<string[]>(() => loadGuardadas());
  const [copiado, setCopiado] = useState(false);
  const guardada = guardadas.includes(topico.id);
  const area = AREAS.find((a) => a.id === topico.area)?.nome ?? topico.area;

  function toggle() {
    setGuardadas((prev) => {
      const next = prev.includes(topico.id) ? prev.filter((id) => id !== topico.id) : [...prev, topico.id];
      localStorage.setItem(GUARDADAS, JSON.stringify(next));
      return next;
    });
  }

  async function copiar() {
    const texto = [
      topico.nome,
      `${area} · ${topico.paginas}`,
      topico.resumo,
      ...topico.blocos.flatMap((b) => [b.titulo, ...b.itens.map((i) => `• ${i}`)]),
      topico.aviso ?? "",
      FONTE_CLINICA,
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 1600);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-28 pt-4">
      <button type="button" onClick={onBack} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Clínica
      </button>

      <p className="mt-3 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
        {area} · {topico.paginas}
      </p>
      <h1 className="mt-1 font-display text-3xl leading-tight font-semibold">{topico.nome}</h1>
      <p className="mt-2 text-sm text-muted">{topico.resumo}</p>

      <div className="mt-4 flex gap-2">
        <button type="button" onClick={toggle} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold">
          <Star className={guardada ? "size-4 fill-primary text-primary" : "size-4"} aria-hidden="true" />
          {guardada ? "Guardada" : "Guardar"}
        </button>
        <button type="button" onClick={copiar} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold">
          <Copy className="size-4" aria-hidden="true" />
          {copiado ? "Copiada" : "Copiar"}
        </button>
      </div>

      {topico.aviso ? (
        <aside className="mt-4 rounded-card border border-primary/50 bg-surface px-4 py-3 text-sm">
          <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">Como o resumo escreveu</p>
          <p className="mt-1">{topico.aviso}</p>
        </aside>
      ) : null}

      <div className="mt-4 flex flex-col gap-3">
        {topico.blocos.map((bloco) => (
          <section key={bloco.titulo} className="rounded-card border border-line bg-surface px-4 py-3">
            <h2 className="font-display text-lg font-semibold">{bloco.titulo}</h2>
            <ul className="mt-2 flex flex-col gap-2 text-sm">
              {bloco.itens.map((item) => (
                <li key={item} className="border-l-2 border-line pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">{FONTE_CLINICA}</p>
    </main>
  );
}

function Chip({
  ativo,
  onClick,
  children,
}: {
  ativo: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "shrink-0 min-h-11 rounded-full border px-3 text-sm font-semibold " +
        (ativo ? "border-primary bg-primary text-ink" : "border-line bg-surface text-fg")
      }
    >
      {children}
    </button>
  );
}
