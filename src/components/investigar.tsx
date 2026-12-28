import { AlertTriangle, Check, Minus, X } from "lucide-react";
import type { Ficha } from "@/data/catalog";
import { ROTULO } from "@/motor/ler";
import type { Hipotese, Resultado } from "@/motor/motor";

const FORCA = { bem: "Bate bem", parte: "Bate em parte", fraco: "Só um achado" } as const;
const nome = (id: string) => ROTULO.get(id) ?? id;

type Marcar = (id: string, valor: boolean | null) => void;
type Abrir = (id: string, parte?: "diagnostico" | "tratamento") => void;

export function Hipoteses({
  r,
  total,
  porNome,
  onMarcar,
  onAbrir,
}: {
  r: Resultado;
  total: number;
  porNome: Ficha[];
  onMarcar: Marcar;
  onAbrir: Abrir;
}) {
  const { leitura } = r;
  const temAlgo = leitura.tem.length + leitura.naoTem.length > 0;
  return (
    <div className="mt-4 flex flex-col gap-5" aria-live="polite">
      {porNome.length > 0 ? (
        <section>
          <h2 className={TITULO}>Ficha com esse nome</h2>
          <ul className="mt-2 flex flex-col gap-2">
            {porNome.slice(0, 5).map((f) => (
              <li key={f.id}>
                <button type="button" onClick={() => onAbrir(f.id)} className={CARTAO}>
                  <span className="text-xl font-bold">{f.nome}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {temAlgo ? (
        <section>
          <h2 className={TITULO}>O que entendi</h2>
          <p className="text-sm text-muted">Toque para trocar entre tem e não tem.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {leitura.tem.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onMarcar(id, false)}
                className="inline-flex min-h-11 items-center gap-1 rounded-full border-2 border-ok px-3 text-left text-sm font-bold"
              >
                <Check className="size-4 shrink-0 text-ok" aria-hidden="true" />
                {nome(id)}
              </button>
            ))}
            {leitura.naoTem.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onMarcar(id, true)}
                className="inline-flex min-h-11 items-center gap-1 rounded-full border-2 border-line px-3 text-left text-sm font-bold text-muted"
              >
                <Minus className="size-4 shrink-0" aria-hidden="true" />
                Sem {nome(id).toLowerCase()}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {leitura.naoLidas.length > 0 ? (
        <p className="text-sm text-muted">
          Não usei: <strong className="text-fg">{leitura.naoLidas.join(", ")}</strong>. Se for
          importante, escreva de outro jeito.
        </p>
      ) : null}

      {r.semFicha.map((d) => (
        <section key={d.nome} className="rounded-card border-2 border-danger bg-surface p-4">
          <h2 className="flex items-center gap-2 text-xl font-bold text-danger">
            <AlertTriangle className="size-6 shrink-0" aria-hidden="true" />
            Pense em {d.nome.charAt(0).toLowerCase() + d.nome.slice(1)}
          </h2>
          <p className="mt-1 text-base font-semibold">{d.conduta}</p>
          <p className="mt-2 text-sm text-muted">
            O app ainda não tem esta ficha. Fonte:{" "}
            <a className="underline" href={d.fonte.url} target="_blank" rel="noreferrer">
              {d.fonte.titulo}
            </a>
          </p>
        </section>
      ))}

      {r.situacao === "nada-bate" ? (
        <p className={AVISO}>
          Nenhuma ficha bate bem com este quadro. Acrescente achados ou pense fora das {total}{" "}
          fichas do app.
        </p>
      ) : null}
      {r.situacao === "um-achado" ? (
        <p className={AVISO}>
          Com tão pouco, não há hipótese. Isto é o que você precisa afastar primeiro.
        </p>
      ) : null}
      {r.situacao === "vazio" && !temAlgo && porNome.length === 0 && r.semFicha.length === 0 ? (
        <p className={AVISO}>
          Não reconheci achado nem doença. Tente queixa, sinal vital, tempo e antecedente.
        </p>
      ) : null}

      <Grupo titulo="Não deixar passar" perigo hs={r.perigosas} onAbrir={onAbrir} />

      {r.perguntas.length > 0 && r.situacao !== "vazio" ? (
        <section className="rounded-card border-2 border-primary bg-surface p-4">
          <h2 className="text-xl font-bold">Pergunte agora</h2>
          <ul className="mt-2 flex flex-col gap-2">
            {r.perguntas.map((id) => (
              <li key={id} className="flex items-center justify-between gap-2">
                <span className="text-base font-semibold">{nome(id)}</span>
                <span className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    aria-label={`Tem: ${nome(id)}`}
                    onClick={() => onMarcar(id, true)}
                    className="min-h-12 min-w-14 rounded-full border-2 border-ok px-3 text-base font-bold"
                  >
                    Tem
                  </button>
                  <button
                    type="button"
                    aria-label={`Não tem: ${nome(id)}`}
                    onClick={() => onMarcar(id, false)}
                    className="min-h-12 min-w-14 rounded-full border-2 border-line px-3 text-base font-bold"
                  >
                    Não
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <Grupo titulo="Outras hipóteses" hs={r.outras} onAbrir={onAbrir} />

      {r.diferencial.length > 0 ? (
        <section>
          <h2 className={TITULO}>Também no diferencial</h2>
          <Atalhos fichas={r.diferencial} onAbrir={onAbrir} />
        </section>
      ) : null}

      {r.perigosas.length + r.outras.length > 0 ? (
        <p className="text-sm text-muted">
          O motor só conhece as {total} fichas do app. A ordem mostra o que bate, não é
          probabilidade. Quem decide é o médico.
        </p>
      ) : null}
    </div>
  );
}

const TITULO = "text-xl font-bold";
const AVISO = "rounded-card border-2 border-warn bg-surface p-4 text-base font-bold";
const CARTAO =
  "block min-h-14 w-full rounded-card border-2 border-line bg-surface px-4 py-3 text-left hover:border-primary";

function Grupo({
  titulo,
  hs,
  perigo = false,
  onAbrir,
}: {
  titulo: string;
  hs: Hipotese[];
  perigo?: boolean;
  onAbrir: Abrir;
}) {
  if (hs.length === 0) return null;
  return (
    <section>
      <h2 className={"text-2xl font-extrabold " + (perigo ? "text-danger" : "")}>{titulo}</h2>
      <ul className="mt-2 flex flex-col gap-3">
        {hs.map((h) => (
          <li
            key={h.ficha.id}
            className={
              "rounded-card border-2 bg-surface p-4 " + (perigo ? "border-danger" : "border-line")
            }
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-xl leading-tight font-bold">{h.ficha.nome}</h3>
              <span
                className={
                  "shrink-0 rounded-full px-2 py-1 text-xs font-extrabold " +
                  (h.forca === "bem" ? "bg-ok text-ink" : "border-2 border-line text-fg")
                }
              >
                {FORCA[h.forca]}
              </span>
            </div>
            <Porque
              Icone={Check}
              cor="text-ok"
              rotulo="Bateu"
              itens={h.bateu.slice(0, 5).map(nome)}
            />
            <Porque Icone={X} cor="text-danger" rotulo="Contra" itens={h.contra.slice(0, 3)} />
            <Porque
              Icone={Minus}
              cor="text-muted"
              rotulo="Falta ver"
              itens={h.falta.slice(0, 3).map(nome)}
            />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onAbrir(h.ficha.id, "tratamento")}
                className="min-h-12 rounded-full bg-primary px-2 text-base font-bold text-ink"
              >
                Tratamento
              </button>
              <button
                type="button"
                onClick={() => onAbrir(h.ficha.id, "diagnostico")}
                className="min-h-12 rounded-full border-2 border-primary px-2 text-base font-bold"
              >
                Diagnóstico
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Porque({
  Icone,
  cor,
  rotulo,
  itens,
}: {
  Icone: typeof Check;
  cor: string;
  rotulo: string;
  itens: string[];
}) {
  if (itens.length === 0) return null;
  return (
    <p className="mt-2 flex gap-2 text-base">
      <Icone className={"mt-1 size-5 shrink-0 " + cor} aria-hidden="true" />
      <span>
        <strong>{rotulo}:</strong> {itens.join(" · ")}
      </span>
    </p>
  );
}

export function Atalhos({ fichas, onAbrir }: { fichas: Ficha[]; onAbrir: (id: string) => void }) {
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {fichas.map((f) => (
        <button
          key={f.id}
          type="button"
          onClick={() => onAbrir(f.id)}
          className="min-h-12 rounded-full border-2 border-line bg-surface px-4 text-left text-base font-bold hover:border-primary"
        >
          {f.nome}
        </button>
      ))}
    </div>
  );
}
