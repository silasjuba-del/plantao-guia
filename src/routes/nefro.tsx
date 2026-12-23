import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, Copy, Search } from "lucide-react";
import {
  FONTE_NEFRO,
  ORDEM_SECAO,
  fichaNefroById,
  fichasNefro,
  situacaoNefro,
  textoFicha,
  textoSecao,
  type FichaNefro,
} from "@/data/nefro";

type Busca = { t?: string };
type Filtro = "todas" | "estudo" | "pendente";

export const Route = createFileRoute("/nefro")({
  validateSearch: (search: Record<string, unknown>): Busca => {
    const t = search.t;
    if (typeof t !== "string" || t.length < 1 || t.length > 80) return {};
    return { t };
  },
  component: Nefro,
});

function Nefro() {
  const { t } = Route.useSearch();
  const navigate = Route.useNavigate();
  const aberto = t ? fichaNefroById(t) : undefined;

  function abrir(id: string | null) {
    navigate({ search: id ? { t: id } : {} });
  }

  if (aberto) return <Ficha ficha={aberto} onBack={() => abrir(null)} />;
  return <Lista onOpen={abrir} />;
}

function Lista({ onOpen }: { onOpen: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const pendentes = fichasNefro.filter((item) => situacaoNefro(item.id) === "parcial").length;

  const lista = useMemo(() => {
    const termo = q.trim().toLowerCase();
    return fichasNefro.filter((item) => {
      const estado = situacaoNefro(item.id);
      if (filtro === "estudo" && estado !== "aprovado") return false;
      if (filtro === "pendente" && estado !== "parcial") return false;
      if (!termo) return true;
      const receita = item.modelo_receita.principio_ativo ?? "";
      return [item.nome, item.id, textoSecao(item.secoes.definicao), receita].join(" ").toLowerCase().includes(termo);
    });
  }, [q, filtro]);

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-28 pt-5">
      <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Estudo · não é o guia</p>
      <h1 className="mt-1 font-display text-3xl leading-tight font-semibold">Nefrologia</h1>
      <p className="mt-2 text-sm text-muted">
        {fichasNefro.length} fichas. {pendentes} pendentes: a fonte não nomeou princípio ativo. Nenhuma receita está ratificada.
      </p>
      <aside className="mt-4 rounded-card border border-line bg-surface px-4 py-3 text-sm">{FONTE_NEFRO}</aside>

      <label className="mt-4 flex min-h-11 items-center gap-2 rounded-card border border-line bg-surface px-3">
        <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
        <span className="sr-only">Buscar na nefrologia</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Doença ou fármaco"
          className="w-full bg-transparent py-3 text-base text-fg outline-none placeholder:text-muted"
        />
      </label>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {(
          [
            ["todas", "Todas"],
            ["estudo", "Estudo"],
            ["pendente", "Pendente"],
          ] as const
        ).map(([id, nome]) => (
          <button
            key={id}
            type="button"
            onClick={() => setFiltro(id)}
            className={
              "shrink-0 rounded-full border px-3 py-2 text-sm font-semibold " +
              (filtro === id ? "border-primary bg-primary text-ink" : "border-line bg-surface text-fg")
            }
          >
            {nome}
          </button>
        ))}
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {lista.length === 0 ? (
          <li className="rounded-card border border-line bg-surface px-4 py-6 text-sm text-muted">Nada com esse filtro.</li>
        ) : (
          lista.map((item) => {
            const pendente = situacaoNefro(item.id) === "parcial";
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onOpen(item.id)}
                  className="flex min-h-11 w-full flex-col gap-1 rounded-card border border-line bg-surface px-4 py-3 text-left"
                >
                  <span className="font-display text-lg leading-tight font-semibold">{item.nome}</span>
                  <span className="line-clamp-2 text-sm text-muted">{textoSecao(item.secoes.definicao)}</span>
                  <span className="text-xs font-semibold tracking-wide text-primary uppercase">
                    {pendente ? "Pendente" : "Estudo"} · receita inativa
                  </span>
                </button>
              </li>
            );
          })
        )}
      </ul>
    </main>
  );
}

function Ficha({ ficha, onBack }: { ficha: FichaNefro; onBack: () => void }) {
  const [copiado, setCopiado] = useState(false);
  const pendente = situacaoNefro(ficha.id) === "parcial";
  const receita = ficha.modelo_receita;

  async function copiar() {
    try {
      await navigator.clipboard.writeText(textoFicha(ficha));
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
          {copiado ? "Copiado" : "Copiar estudo"}
        </button>
      </div>

      <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
        {pendente ? "Pendente" : "Estudo"} · receita não ratificada
      </p>
      <h1 className="mt-1 font-display text-3xl leading-tight font-semibold">{ficha.nome}</h1>

      {ORDEM_SECAO.map((bloco) => (
        <section key={bloco.chave} className="mt-5">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{bloco.titulo}</h2>
          <p className="mt-2 text-sm">{textoSecao(ficha.secoes[bloco.chave])}</p>
        </section>
      ))}

      <aside className="mt-5 rounded-card border border-primary/40 bg-surface px-4 py-3 text-sm">
        <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">Receita inativa</p>
        <p className="mt-2">
          {receita.principio_ativo
            ? `${receita.principio_ativo}${receita.dose_padrao ? ` · ${receita.dose_padrao}` : " · sem miligrama na página"}`
            : "A fonte não nomeou princípio ativo. A ficha fica pendente."}
        </p>
        {receita.via || receita.frequencia || receita.duracao ? (
          <p className="mt-2 text-muted">
            {[receita.via, receita.frequencia, receita.duracao].filter(Boolean).join(" · ")}
          </p>
        ) : null}
        {receita.texto_modelo ? <p className="mt-2">{receita.texto_modelo}</p> : null}
        <ul className="mt-2 flex flex-col gap-1 border-l-2 border-line pl-3 text-muted">
          {receita.alertas_seguranca.map((alerta) => (
            <li key={alerta}>{alerta}</li>
          ))}
        </ul>
      </aside>

      {ficha.rastreabilidade.metadados_extracao.lacunas.length > 0 ? (
        <section className="mt-5">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">O que a página não fechou</h2>
          <ul className="mt-2 flex flex-col gap-1 border-l-2 border-line pl-3 text-sm">
            {ficha.rastreabilidade.metadados_extracao.lacunas.map((lacuna) => (
              <li key={lacuna}>{lacuna}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-5">
        <h2 className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Fonte aberta</h2>
        <ul className="mt-2 flex flex-col gap-3 text-sm">
          {ficha.rastreabilidade.fontes.map((fonte) => (
            <li key={fonte.id}>
              <p className="font-semibold">{fonte.titulo}</p>
              <p className="text-muted">{fonte.editor} · acesso {fonte.data_acesso}</p>
              <p className="mt-1">{fonte.localizador}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
