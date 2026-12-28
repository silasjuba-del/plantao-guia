import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  BookOpen,
  Copy,
  Search,
  Star,
  TriangleAlert,
} from "lucide-react";
import { ESPECIALIDADES, LOTE_LABEL, fichas, type Ficha, type Receita } from "@/data/catalog";
import { usePrefs } from "@/lib/prefs";

const FAV_KEY = "plantao-favs";

type Filtro = "novas" | "todas" | string;

function loadFavs(): string[] {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function Plantao({ abrirId = null }: { abrirId?: string | null }) {
  const [q, setQ] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("novas");
  const [especialidade, setEspecialidade] = useState("");
  const [aberta, setAberta] = useState<string | null>(abrirId);
  const [favs, setFavs] = useState<string[]>([]);
  const [copiado, setCopiado] = useState<string | null>(null);
  const { prefs, setFonte } = usePrefs();

  useEffect(() => {
    setFavs(loadFavs());
  }, []);

  useEffect(() => {
    if (abrirId) setAberta(abrirId);
  }, [abrirId]);

  function toggleFav(id: string) {
    setFavs((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem(FAV_KEY, JSON.stringify(next));
      return next;
    });
  }

  const lista = useMemo(() => {
    const termo = q.trim().toLowerCase();
    return fichas.filter((f) => {
      if (filtro === "novas" && !f.novo) return false;
      if (filtro === "favoritas" && !favs.includes(f.id)) return false;
      if (especialidade && f.especialidade !== especialidade) return false;
      if (!termo) return true;
      const blob = [f.nome, f.cid, f.foco, f.diagnostico, ...f.sinonimos, ...f.sintomas, ...f.alarmes].join(" ").toLowerCase();
      return blob.includes(termo);
    });
  }, [q, filtro, favs, especialidade]);

  const ficha = fichas.find((f) => f.id === aberta) ?? null;
  const novas = fichas.filter((f) => f.novo).length;

  async function copiar(fichaAlvo: Ficha, receita: Receita) {
    const texto = [
      fichaAlvo.nome,
      receita.cenario,
      ...receita.linhas,
      receita.duracao ? "Tempo: " + receita.duracao : "",
      receita.quantidade ? "Quantidade: " + receita.quantidade : "",
      receita.ajustes ? "Ajuste: " + receita.ajustes : "",
      receita.alternativa ? "Se não der: " + receita.alternativa : "",
      ...fichaAlvo.alarmes.map((item) => "Atenção: " + item),
      ...fichaAlvo.nao_fazer.map((item) => "Não fazer: " + item),
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(receita.id);
      window.setTimeout(() => setCopiado(null), 1600);
    } catch {
      setCopiado(null);
    }
  }

  if (ficha) {
    return (
      <FichaView
        ficha={ficha}
        favorita={favs.includes(ficha.id)}
        copiado={copiado}
        onBack={() => setAberta(null)}
        onFav={() => toggleFav(ficha.id)}
        onCopy={(receita) => copiar(ficha, receita)}
      />
    );
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-28 pt-5">
      <header className="mb-5">
        <p className="text-xs font-semibold text-primary">
          Plantão · {fichas.length} fichas
        </p>
        <h1 className="mt-1 font-display text-3xl leading-tight font-semibold tracking-tight text-fg">
          Emergências
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
          {LOTE_LABEL}. A ficha mostra a conduta corrigida. Onde o livro errou a impressão, a dose da bula ou do protocolo brasileiro fica no lugar. O médico assina.
        </p>
      </header>
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={() => setFonte(prefs.fonte === "sm" ? "md" : prefs.fonte === "md" ? "lg" : "sm")}
          className="inline-flex min-h-11 items-center rounded-full border border-line px-3 text-sm font-semibold"
        >
          Letra {prefs.fonte === "sm" ? "P" : prefs.fonte === "lg" ? "G" : "M"}
        </button>
      </div>

      <label className="flex min-h-12 items-center gap-2 rounded-card border border-line bg-surface/90 px-3 shadow-sm">
        <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
        <span className="sr-only">Buscar doença</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar doença, CID ou sintoma"
          className="w-full bg-transparent py-3 text-base text-fg outline-none placeholder:text-muted"
        />
      </label>

      <label className="mt-4 block text-xs font-semibold tracking-[0.14em] text-muted uppercase">
        Especialidade
        <select
          value={especialidade}
          onChange={(e) => {
            const id = e.target.value;
            setEspecialidade(id);
            if (id && filtro === "novas") setFiltro("todas");
          }}
          className="mt-2 block min-h-11 w-full rounded-card border border-line bg-surface px-3 text-base font-semibold tracking-normal text-fg normal-case"
        >
          <option value="">Todas</option>
          {ESPECIALIDADES.map((e) => (
            <option key={e.id} value={e.id}>
              {e.label}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        <Chip ativo={filtro === "novas"} onClick={() => setFiltro("novas")}>
          Lote novo · {novas}
        </Chip>
        <Chip ativo={filtro === "todas"} onClick={() => setFiltro("todas")}>
          Todas
        </Chip>
        <Chip ativo={filtro === "favoritas"} onClick={() => { setFiltro("favoritas"); setQ(""); }}>
          Guardadas
        </Chip>
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {lista.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                onClick={() => setAberta(f.id)}
                className="flex w-full flex-col gap-1 rounded-card border border-line bg-surface/90 px-4 py-3.5 text-left shadow-sm transition-colors hover:border-primary/70"
              >
                <span className="flex items-center gap-2">
                  {f.novo ? (
                    <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold tracking-wide text-ink uppercase">
                      Novo
                    </span>
                  ) : null}
                  <span className="text-xs tracking-wide text-muted uppercase">
                    {rotulo(f.especialidade)} · {f.cid}
                  </span>
                </span>
                <span className="font-display text-lg leading-snug font-semibold text-fg">{f.nome}</span>
                <span className="line-clamp-2 text-sm text-muted">{f.foco}</span>
              </button>
            </li>
          ))}
      </ul>

      {lista.length === 0 ? (
        <p className="mt-8 text-center text-sm text-muted">
          {filtro === "favoritas" && favs.length > 0 && q.trim()
            ? "A busca está escondendo as guardadas. Apague o texto para vê-las."
            : "Nada com esse filtro. Tente o nome ou o CID."}
        </p>
      ) : null}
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
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "shrink-0 rounded-full border px-3 py-2 text-sm font-semibold " +
        (ativo
          ? "border-primary bg-primary text-ink"
          : "border-line bg-surface text-fg")
      }
    >
      {children}
    </button>
  );
}

function FichaView({
  ficha,
  favorita,
  copiado,
  onBack,
  onFav,
  onCopy,
}: {
  ficha: Ficha;
  favorita: boolean;
  copiado: string | null;
  onBack: () => void;
  onFav: () => void;
  onCopy: (r: Receita) => void;
}) {
  const { prefs, setFonte } = usePrefs();
  const quadro = ficha.sintomas.filter(
    (item) => !/não descreve|nao descreve|capítulo não|capitulo não/i.test(item),
  );
  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-28 pt-3">
      <div className="sticky top-0 z-10 -mx-4 mb-4 flex items-center gap-2 border-b border-line bg-bg/95 px-4 py-2 backdrop-blur">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold text-fg"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Lista
        </button>
        <button
          type="button"
          onClick={onFav}
          className="ml-auto inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold text-primary"
          aria-pressed={favorita}
        >
          <Star className={"size-4 " + (favorita ? "fill-primary" : "")} aria-hidden="true" />
          {favorita ? "Guardada" : "Guardar"}
        </button>
        <button
          type="button"
          onClick={() => setFonte(prefs.fonte === "sm" ? "md" : prefs.fonte === "md" ? "lg" : "sm")}
          className="inline-flex min-h-11 items-center rounded-full px-2 text-sm font-semibold"
        >
          Letra {prefs.fonte === "sm" ? "P" : prefs.fonte === "lg" ? "G" : "M"}
        </button>
      </div>

      <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
        {ficha.novo ? `${LOTE_LABEL} · ` : ""}
        {rotulo(ficha.especialidade)} · {ficha.cid}
      </p>
      <h1 className="mt-1 font-display text-3xl leading-tight font-semibold">{ficha.nome}</h1>
      {ficha.revisado ? (
        <p className="mt-2 inline-block rounded-full border-2 border-primary px-3 py-1 text-base font-bold text-fg">
          Revisado em {ficha.revisado.split("-").reverse().join("/")}
        </p>
      ) : null}
      <p className="mt-3 text-base text-fg">{ficha.diagnostico}</p>

      {ficha.definicao ? (
        <Section titulo="A doença">
          <dl className="grid gap-3 text-base text-fg">
            <Dado rotulo="Definição" valor={ficha.definicao} />
            <Dado rotulo="Epidemiologia" valor={ficha.epidemiologia ?? ""} />
            <Dado rotulo="Fisiopatologia" valor={ficha.fisiopatologia ?? ""} />
          </dl>
        </Section>
      ) : null}

      {quadro.length > 0 ? (
        <Section titulo="Quadro">
          <ul className="flex flex-col gap-1 text-sm">
            {quadro.map((s) => (
              <li key={s} className="text-muted">
                {s}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {ficha.alarmes.length > 0 ? (
        <Section titulo="Atenção" tom="alerta">
          <ul className="flex flex-col gap-2">
            {ficha.alarmes.map((s) => (
              <li key={s} className="flex gap-2 text-sm">
                <TriangleAlert className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {ficha.nao_fazer.length > 0 ? (
        <Section titulo="Não fazer">
          <ul className="flex flex-col gap-1 text-sm text-muted">
            {ficha.nao_fazer.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Section>
      ) : null}

      <div className="mt-6 flex flex-col gap-3">
        {ficha.receitas.map((r) => (
          <article key={r.id} className="rounded-card border border-line bg-surface p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-wide text-primary uppercase">{r.porta}</p>
                <h2 className="mt-1 font-display text-lg leading-snug font-semibold">{r.cenario}</h2>
              </div>
              <button
                type="button"
                onClick={() => onCopy(r)}
                className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full border border-line px-3 text-sm font-semibold text-fg"
              >
                <Copy className="size-4" aria-hidden="true" />
                {copiado === r.id ? "Copiado" : "Copiar"}
              </button>
            </div>
            <ol className="mt-3 flex list-decimal flex-col gap-2 pl-5 text-sm">
              {r.linhas.map((linha) => (
                <li key={linha}>{linha}</li>
              ))}
            </ol>
            <dl className="mt-4 grid gap-2 text-sm">
              <Dado rotulo="Tempo" valor={r.duracao} />
              <Dado rotulo="Quantidade" valor={r.quantidade} />
              <Dado rotulo="Ajuste" valor={r.ajustes} />
              <Dado rotulo="Se não der" valor={r.alternativa} />
            </dl>
          </article>
        ))}
      </div>

      <footer className="mt-6 flex gap-2 rounded-card border border-line bg-raised p-4 text-sm text-muted">
        <BookOpen className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <div>
          {ficha.fontes.map((f) => (
            <p key={f}>{f}</p>
          ))}
        </div>
      </footer>
    </main>
  );
}

function Section({
  titulo,
  tom,
  children,
}: {
  titulo: string;
  tom?: "alerta";
  children: ReactNode;
}) {
  return (
    <section
      className={
        "mt-5 rounded-card border p-4 " +
        (tom === "alerta" ? "border-primary bg-raised" : "border-line bg-surface")
      }
    >
      <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{titulo}</h2>
      <div className="mt-2">{children}</div>
    </section>
  );
}

function Dado({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div>
      <dt className="text-xs tracking-wide text-muted uppercase">{rotulo}</dt>
      <dd className="text-fg">{valor}</dd>
    </div>
  );
}

function rotulo(id: string) {
  return ESPECIALIDADES.find((e) => e.id === id)?.label ?? id;
}
