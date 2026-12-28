import { useState, type ReactNode } from "react";
import { ArrowLeft, ChevronDown, Copy, Star } from "lucide-react";
import { Atalhos } from "@/components/investigar";
import { ESPECIALIDADES, fichas, type Ficha, type Receita } from "@/data/catalog";
import { usePrefs } from "@/lib/prefs";
import divergencias from "@/motor/divergencias.json";
import { REPETIDAS, diferenciais } from "@/motor/motor";
import brutos from "@/motor/textos.json";

type Texto = Partial<
  Record<
    | "definicao"
    | "epidemiologia"
    | "fisiopatologia"
    | "quadro"
    | "diagnostico"
    | "tratamento"
    | "complicacoes"
    | "agudizacao"
    | "evolucao",
    string
  > &
    Record<"fazer" | "nao_fazer" | "atencao" | "cautela" | "monitorar", string[]>
> & { fontes: { titulo: string; url: string }[] };

const TEXTOS = brutos as Record<string, Texto>;
const DIVERGE = divergencias as Record<string, { texto: string; fonte: string }>;

/** Recado de quem transcreveu o livro, não conduta. Vai para o fim da ficha. */
const NOTA_DE_TRANSCRICAO = /^não (inventar|copiar|unificar)\b/i;

export function rotulo(id: string) {
  return ESPECIALIDADES.find((e) => e.id === id)?.label ?? id;
}

export function proximaLetra(f: "sm" | "md" | "lg") {
  return f === "sm" ? "md" : f === "md" ? "lg" : "sm";
}

function irPara(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function FichaView({
  ficha,
  favorita,
  copiado,
  onAbrir,
  onBack,
  onFav,
  onCopy,
}: {
  ficha: Ficha;
  favorita: boolean;
  copiado: string | null;
  onAbrir: (id: string) => void;
  onBack: () => void;
  onFav: () => void;
  onCopy: (r: Receita) => void;
}) {
  const { prefs, setFonte } = usePrefs();
  const [academico, setAcademico] = useState(false);
  const t = TEXTOS[ficha.id] ?? TEXTOS[REPETIDAS[ficha.id] ?? ""];
  const diferencial = diferenciais(fichas, ficha.id);
  const diverge = DIVERGE[ficha.id];
  // O texto longo de como confirmar fica no acadêmico quando a ficha já diz o essencial.
  const diagnosticoPobre =
    ficha.diagnostico.length < 110 || /cap[íi]tulo|bizu|p[áa]gina/i.test(ficha.diagnostico);
  const notas = ficha.nao_fazer.filter((s) => NOTA_DE_TRANSCRICAO.test(s));

  function abrirAcademico() {
    setAcademico(true);
    window.setTimeout(() => irPara("academico"), 30);
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-32">
      <div className="sticky top-0 z-10 -mx-4 border-b-2 border-line bg-bg px-4 pt-2 pb-2">
        <div className="flex items-center gap-1">
          <button type="button" onClick={onBack} className={BOTAO_BARRA}>
            <ArrowLeft className="size-5" aria-hidden="true" />
            Voltar
          </button>
          <button
            type="button"
            onClick={onFav}
            className={BOTAO_BARRA + " ml-auto"}
            aria-pressed={favorita}
          >
            <Star
              className={"size-5 text-primary " + (favorita ? "fill-primary" : "")}
              aria-hidden="true"
            />
            {favorita ? "Guardada" : "Guardar"}
          </button>
          <button
            type="button"
            onClick={() => setFonte(proximaLetra(prefs.fonte))}
            className={BOTAO_BARRA}
            aria-label="Mudar tamanho da letra"
          >
            A{prefs.fonte === "lg" ? "" : "+"}
          </button>
        </div>
        <nav
          className="mt-1 flex justify-between gap-1 overflow-x-auto"
          aria-label="Partes da ficha"
        >
          <Atalho onClick={() => irPara("diagnostico")}>Diagnóstico</Atalho>
          <Atalho onClick={() => irPara("tratamento")}>Tratamento</Atalho>
          <Atalho onClick={() => irPara("pearls")}>Pearls</Atalho>
          <Atalho onClick={abrirAcademico}>Acadêmico</Atalho>
        </nav>
      </div>

      <p className="mt-4 text-sm font-bold text-primary">
        {rotulo(ficha.especialidade)} · {ficha.cid}
      </p>
      <h1 className="mt-1 font-display text-3xl leading-tight font-bold">{ficha.nome}</h1>
      {ficha.revisado ? (
        <p className="mt-2 inline-block rounded-full border-2 border-primary px-3 py-1 text-base font-bold">
          Revisado em {ficha.revisado.split("-").reverse().join("/")}
        </p>
      ) : null}

      <Bloco id="diagnostico" titulo="Diagnóstico">
        <p>{ficha.diagnostico}</p>
        {t?.diagnostico && diagnosticoPobre ? <p className="mt-3">{t.diagnostico}</p> : null}
        {diferencial.length > 0 ? (
          <>
            <h3 className="mt-4 text-lg font-bold">Diagnóstico diferencial</h3>
            <Atalhos fichas={diferencial} onAbrir={onAbrir} />
          </>
        ) : null}
      </Bloco>

      <section id="tratamento" className="scroll-mt-32">
        <h2 className="mt-7 font-display text-2xl font-bold">Tratamento</h2>
        {diverge ? (
          <div className="mt-3 rounded-card border-2 border-danger bg-surface p-4 text-base">
            <p className="font-bold text-danger">Confira antes de prescrever</p>
            <p className="mt-1 font-semibold">{diverge.texto}</p>
            <p className="mt-2 text-sm text-muted">Fonte: {diverge.fonte}</p>
          </div>
        ) : null}
        <div className="mt-3 flex flex-col gap-4">
          {ficha.receitas.map((r) => (
            <ReceitaView key={r.id} r={r} copiado={copiado === r.id} onCopy={() => onCopy(r)} />
          ))}
        </div>
      </section>

      <Pearls ficha={ficha} t={t} />

      <section id="academico" className="mt-6 scroll-mt-32">
        <button
          type="button"
          onClick={() => setAcademico((v) => !v)}
          aria-expanded={academico}
          className="flex min-h-14 w-full items-center justify-between rounded-card border-2 border-line bg-surface px-4 text-left font-display text-xl font-bold"
        >
          Descrição acadêmica
          <ChevronDown
            className={"size-6 transition-transform " + (academico ? "rotate-180" : "")}
            aria-hidden="true"
          />
        </button>
        {academico ? <Academico ficha={ficha} t={t} /> : null}
      </section>

      <footer className="mt-6 rounded-card border border-line bg-raised p-4 text-sm text-muted">
        <p className="font-bold text-fg">Fonte das doses</p>
        {ficha.fontes.map((f) => (
          <p key={f}>{f}</p>
        ))}
        {notas.length > 0 ? (
          <>
            <p className="mt-3 font-bold text-fg">O que o guia não informa</p>
            {notas.map((n) => (
              <p key={n}>{n}</p>
            ))}
          </>
        ) : null}
      </footer>
    </main>
  );
}

const BOTAO_BARRA =
  "inline-flex min-h-12 items-center gap-1 rounded-full px-2 text-base font-bold text-fg";

function Atalho({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-12 shrink-0 border-b-4 border-primary px-1 text-[0.72rem] font-bold sm:text-base"
    >
      {children}
    </button>
  );
}

function Bloco({ id, titulo, children }: { id?: string; titulo: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-5 scroll-mt-32 rounded-card border-2 border-line bg-surface p-4">
      <h2 className="font-display text-2xl font-bold">{titulo}</h2>
      <div className="mt-2 text-base font-medium">{children}</div>
    </section>
  );
}

/** Mostra a dose com o aviso NÃO CONFIRMADA em destaque, nunca escondido. */
function Linha({ texto }: { texto: string }) {
  const partes = texto.split(/(\(?NÃO CONFIRMADA\)?)/);
  if (partes.length === 1) return <>{texto}</>;
  return (
    <>
      {partes.map((p, i) =>
        /NÃO CONFIRMADA/.test(p) ? (
          <strong
            key={i}
            className="mx-1 inline-block rounded-md bg-warn px-2 text-sm font-extrabold text-ink"
          >
            NÃO CONFIRMADA
          </strong>
        ) : (
          p
        ),
      )}
    </>
  );
}

function ReceitaView({ r, copiado, onCopy }: { r: Receita; copiado: boolean; onCopy: () => void }) {
  return (
    <article className="rounded-card border-2 border-primary bg-surface p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-primary uppercase">{r.porta}</p>
          <h3 className="mt-1 text-lg leading-snug font-bold">{r.cenario}</h3>
        </div>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex min-h-12 shrink-0 items-center gap-1 rounded-full bg-primary px-4 text-base font-bold text-ink"
        >
          <Copy className="size-5" aria-hidden="true" />
          {copiado ? "Copiado" : "Copiar"}
        </button>
      </div>
      <ol className="mt-3 flex list-decimal flex-col gap-3 pl-6 text-base font-semibold marker:text-primary">
        {r.linhas.map((linha) => (
          <li key={linha}>
            <Linha texto={linha} />
          </li>
        ))}
      </ol>
      <dl className="mt-4 grid gap-3 border-t border-line pt-3 text-base">
        <Dado rotulo="Tempo" valor={r.duracao} />
        <Dado rotulo="Quantidade" valor={r.quantidade} />
        <Dado rotulo="Rim, fígado e ajustes" valor={r.ajustes} />
        <Dado rotulo="Se não der" valor={r.alternativa} />
      </dl>
    </article>
  );
}

function Dado({ rotulo, valor }: { rotulo: string; valor: string }) {
  if (!valor.trim()) return null;
  return (
    <div>
      <dt className="text-sm font-bold text-muted">{rotulo}</dt>
      <dd>
        <Linha texto={valor} />
      </dd>
    </div>
  );
}

function Pearls({ ficha, t }: { ficha: Ficha; t?: Texto }) {
  const naoFazer = ficha.nao_fazer.filter((s) => !NOTA_DE_TRANSCRICAO.test(s));
  return (
    <section
      id="pearls"
      className="mt-7 scroll-mt-32 overflow-hidden rounded-card border-2 border-warn bg-surface"
    >
      <h2 className="bg-warn px-4 py-3 font-display text-2xl font-bold text-ink">
        Pearls and pitfalls
      </h2>
      <div className="grid gap-5 p-4 text-base font-medium">
        <Lista titulo="Fazer" cor="text-ok" sinal="✓" itens={t?.fazer ?? []} />
        <Lista
          titulo="Não fazer"
          cor="text-danger"
          sinal="✕"
          itens={[...naoFazer, ...(t?.nao_fazer ?? [])]}
        />
        <Lista
          titulo="Atenção"
          cor="text-warn"
          sinal="!"
          itens={[...ficha.alarmes, ...(t?.atencao ?? [])]}
        />
        <Lista titulo="Cautela" cor="text-warn" sinal="△" itens={t?.cautela ?? []} />
        <Lista titulo="Monitorar" cor="text-primary" sinal="◷" itens={t?.monitorar ?? []} />
        {t?.fazer ? null : (
          <p className="text-sm text-muted">
            Esta ficha ainda não tem o box completo com fonte lida. O que aparece aqui já estava
            nela.
          </p>
        )}
      </div>
    </section>
  );
}

function Lista({
  titulo,
  cor,
  sinal,
  itens,
}: {
  titulo: string;
  cor: string;
  sinal: string;
  itens: string[];
}) {
  if (itens.length === 0) return null;
  return (
    <div>
      <h3 className={"text-lg font-extrabold " + cor}>{titulo}</h3>
      <ul className="mt-1 flex flex-col gap-2">
        {itens.map((s) => (
          <li key={s} className="flex gap-2">
            <span className={"w-5 shrink-0 text-center font-extrabold " + cor} aria-hidden="true">
              {sinal}
            </span>
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Academico({ ficha, t }: { ficha: Ficha; t?: Texto }) {
  const quadro = ficha.sintomas.filter((s) => !/n[ãa]o (descreve|lista)|cap[íi]tulo|bizu/i.test(s));
  const partes: [string, string | undefined][] = [
    ["Definição", ficha.definicao ?? t?.definicao],
    ["Epidemiologia", ficha.epidemiologia ?? t?.epidemiologia],
    ["Fisiopatologia", ficha.fisiopatologia ?? t?.fisiopatologia],
    ["Sinais e sintomas", t?.quadro ?? (quadro.length ? quadro.join(" ") : undefined)],
    ["Diagnóstico", t?.diagnostico ?? ficha.diagnostico],
    ["Tratamento", t?.tratamento ?? ficha.foco],
    ["Complicações agudas", t?.complicacoes],
    ["Agudização do quadro crônico", t?.agudizacao],
    ["Evolução da doença", t?.evolucao],
  ];
  const faltam = partes
    .filter(([nome, v]) => !v && !(nome.startsWith("Agudização") && t?.evolucao))
    .map(([nome]) => nome.toLowerCase());
  return (
    <div className="mt-3 rounded-card border-2 border-line bg-surface p-4 text-base">
      {partes.map(([nome, valor]) =>
        valor ? (
          <div key={nome} className="mb-4">
            <h3 className="text-lg font-bold text-primary">{nome}</h3>
            <p>{valor}</p>
          </div>
        ) : null,
      )}
      {faltam.length > 0 ? (
        <p className="mb-4 rounded-lg border-2 border-warn p-3 font-semibold">
          Ainda sem texto com fonte lida: {faltam.join(", ")}.
        </p>
      ) : null}
      {ficha.definicao ? (
        <p className="mb-4 text-sm text-muted">
          Definição, epidemiologia e fisiopatologia vieram do seu Drive e não foram conferidas frase
          a frase.
        </p>
      ) : null}
      {t ? (
        <div className="text-sm">
          <p className="font-bold">Fontes lidas</p>
          <ul className="mt-1 flex flex-col gap-2">
            {t.fontes.map((f) => (
              <li key={f.url}>
                <a
                  href={f.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-primary underline"
                >
                  {f.titulo}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
