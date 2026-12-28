import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { ESPECIALIDADES, fichas, type Ficha, type Receita } from "@/data/catalog";
import { FichaView, proximaLetra, rotulo } from "@/components/ficha-view";
import { Hipoteses } from "@/components/investigar";
import { usePrefs } from "@/lib/prefs";
import { buscarNome, criarMotor } from "@/motor/motor";

const FAV_KEY = "plantao-favs";
const investigar = criarMotor(fichas);

/** Queixas de porta: um toque começa a frase. */
const QUEIXAS = [
  "dor no peito",
  "falta de ar",
  "dor na barriga",
  "febre",
  "dor de cabeça",
  "convulsão",
  "rebaixado",
  "trauma",
];

function loadFavs(): string[] {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function Plantao({
  aberta,
  onAbrir,
  onFechar,
}: {
  aberta: string | null;
  onAbrir: (id: string) => void;
  onFechar: () => void;
}) {
  const [q, setQ] = useState("");
  const [marcados, setMarcados] = useState<Record<string, boolean>>({});
  const [especialidade, setEspecialidade] = useState("");
  const [quantas, setQuantas] = useState(30);
  const [favs, setFavs] = useState<string[]>([]);
  const [copiado, setCopiado] = useState<string | null>(null);
  const { prefs, setFonte } = usePrefs();
  const rolagem = useRef(0);
  const alvo = useRef<string | null>(null);

  useEffect(() => {
    setFavs(loadFavs());
  }, []);

  // Abre a ficha na parte pedida e, ao voltar, devolve a lista onde estava.
  useEffect(() => {
    if (aberta) {
      const parte = alvo.current && document.getElementById(alvo.current);
      if (parte) parte.scrollIntoView();
      else window.scrollTo(0, 0);
    } else window.scrollTo(0, rolagem.current);
    alvo.current = null;
  }, [aberta]);

  const texto = useDeferredValue(q);
  const resultado = useMemo(() => investigar(texto, marcados), [texto, marcados]);
  const porNome = useMemo(() => buscarNome(fichas, texto), [texto]);
  const descrevendo = texto.trim().length >= 3 || Object.keys(marcados).length > 0;

  const lista = useMemo(
    () => fichas.filter((f) => !especialidade || f.especialidade === especialidade),
    [especialidade],
  );
  const guardadas = fichas.filter((f) => favs.includes(f.id));

  function toggleFav(id: string) {
    setFavs((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem(FAV_KEY, JSON.stringify(next));
      return next;
    });
  }

  function abrir(id: string, parte?: string) {
    rolagem.current = window.scrollY;
    alvo.current = parte ?? null;
    onAbrir(id);
  }

  function limpar() {
    setQ("");
    setMarcados({});
    window.scrollTo(0, 0);
  }

  async function copiar(fichaAlvo: Ficha, receita: Receita) {
    const linhas = [
      fichaAlvo.nome,
      receita.cenario,
      ...receita.linhas,
      receita.duracao ? "Tempo: " + receita.duracao : "",
      receita.quantidade ? "Quantidade: " + receita.quantidade : "",
      receita.ajustes ? "Ajuste: " + receita.ajustes : "",
      receita.alternativa ? "Se não der: " + receita.alternativa : "",
      ...fichaAlvo.alarmes.map((item) => "Atenção: " + item),
      ...fichaAlvo.nao_fazer.map((item) => "Não fazer: " + item),
    ];
    try {
      await navigator.clipboard.writeText(linhas.filter(Boolean).join("\n"));
      setCopiado(receita.id);
      window.setTimeout(() => setCopiado(null), 1600);
    } catch {
      setCopiado(null);
    }
  }

  const ficha = fichas.find((f) => f.id === aberta) ?? null;
  if (ficha) {
    return (
      <FichaView
        key={ficha.id}
        ficha={ficha}
        favorita={favs.includes(ficha.id)}
        copiado={copiado}
        onAbrir={onAbrir}
        onBack={onFechar}
        onFav={() => toggleFav(ficha.id)}
        onCopy={(receita) => copiar(ficha, receita)}
      />
    );
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 pt-4 pb-32">
      <header className="flex items-center justify-between gap-3">
        <h1 className="font-display text-3xl leading-tight font-bold">Ala Vermelha</h1>
        <button
          type="button"
          onClick={() => setFonte(proximaLetra(prefs.fonte))}
          aria-label="Mudar tamanho da letra"
          className="min-h-12 min-w-14 rounded-full border-2 border-line px-3 text-base font-bold"
        >
          A{prefs.fonte === "lg" ? "" : "+"}
        </button>
      </header>

      <label className="mt-3 block">
        <span className="text-lg font-bold">Descreva o paciente ou digite a doença</span>
        <textarea
          value={q}
          onChange={(e) => setQ(e.target.value)}
          rows={3}
          placeholder="Homem 62, dor no peito há 1 hora, suado, sem febre, PA 90x60"
          className="mt-2 block w-full resize-y rounded-card border-2 border-primary bg-surface p-4 text-lg font-semibold text-fg outline-none placeholder:font-normal placeholder:text-muted focus:border-fg"
        />
      </label>

      {descrevendo ? (
        <>
          <button
            type="button"
            onClick={limpar}
            className="mt-3 inline-flex min-h-12 items-center gap-1 rounded-full border-2 border-line px-4 text-base font-bold"
          >
            <X className="size-5" aria-hidden="true" />
            Novo paciente
          </button>
          <Hipoteses
            r={resultado}
            total={fichas.length}
            porNome={porNome}
            onMarcar={(id, valor) => setMarcados((m) => ({ ...m, [id]: valor === true }))}
            onAbrir={abrir}
          />
        </>
      ) : (
        <>
          <div className="mt-3 flex flex-wrap gap-2">
            {QUEIXAS.map((queixa) => (
              <button
                key={queixa}
                type="button"
                onClick={() => setQ(queixa + ", ")}
                className="min-h-12 rounded-full border-2 border-line bg-surface px-4 text-base font-bold hover:border-primary"
              >
                {queixa.charAt(0).toUpperCase() + queixa.slice(1)}
              </button>
            ))}
          </div>

          {guardadas.length > 0 ? (
            <section className="mt-6">
              <h2 className="text-xl font-bold">Guardadas</h2>
              <ul className="mt-2 flex flex-col gap-2">
                {guardadas.map((f) => (
                  <Item key={f.id} f={f} onAbrir={abrir} />
                ))}
              </ul>
            </section>
          ) : null}

          <section className="mt-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">{lista.length} fichas</h2>
              <select
                aria-label="Especialidade"
                value={especialidade}
                onChange={(e) => {
                  setEspecialidade(e.target.value);
                  setQuantas(30);
                }}
                className="min-h-12 max-w-[60%] rounded-full border-2 border-line bg-surface px-3 text-base font-bold text-fg"
              >
                <option value="">Todas as áreas</option>
                {ESPECIALIDADES.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.label}
                  </option>
                ))}
              </select>
            </div>
            <ul className="mt-3 flex flex-col gap-2">
              {lista.slice(0, quantas).map((f) => (
                <Item key={f.id} f={f} onAbrir={abrir} />
              ))}
            </ul>
            {lista.length > quantas ? (
              <button
                type="button"
                onClick={() => setQuantas((n) => n + 60)}
                className="mt-3 min-h-12 w-full rounded-full border-2 border-primary text-base font-bold"
              >
                Mostrar mais
              </button>
            ) : null}
          </section>
        </>
      )}
    </main>
  );
}

function Item({ f, onAbrir }: { f: Ficha; onAbrir: (id: string) => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onAbrir(f.id)}
        className="flex w-full flex-col rounded-card border-2 border-line bg-surface px-4 py-3 text-left hover:border-primary"
      >
        <span className="text-sm font-bold text-muted">{rotulo(f.especialidade)}</span>
        <span className="text-lg leading-snug font-bold">{f.nome}</span>
      </button>
    </li>
  );
}
