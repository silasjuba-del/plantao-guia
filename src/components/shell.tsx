import { Link } from "@tanstack/react-router";
import { BookMarked, Droplets, Globe, HeartPulse, Library, Settings2, Stethoscope, X } from "lucide-react";
import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { usePrefs } from "@/lib/prefs";

const item =
  "flex min-h-14 flex-col items-center justify-center gap-0.5 px-0.5 text-[11px] leading-tight font-semibold text-muted";
const itemAtivo =
  "flex min-h-14 flex-col items-center justify-center gap-0.5 px-0.5 text-[11px] leading-tight font-semibold text-primary";

export function Shell({ children }: { children: ReactNode }) {
  const [ajustes, setAjustes] = useState(false);
  const abertoEm = useRef(0);

  function abrir() {
    abertoEm.current = Date.now();
    setAjustes(true);
  }

  function fechar() {
    if (Date.now() - abertoEm.current < 400) return;
    setAjustes(false);
  }

  return (
    <>
      {children}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line/80 bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto grid w-full max-w-3xl grid-cols-7">
          <Link to="/" activeOptions={{ exact: true }} className={item} activeProps={{ className: itemAtivo }}>
            <Stethoscope className="size-5" aria-hidden="true" />
            Plantão
          </Link>
          <Link to="/clinica" className={item} activeProps={{ className: itemAtivo }} search={{}}>
            <Library className="size-5" aria-hidden="true" />
            Clínica
          </Link>
          <Link to="/cardio" className={item} activeProps={{ className: itemAtivo }} search={{}}>
            <HeartPulse className="size-5" aria-hidden="true" />
            Cardio
          </Link>
          <Link to="/nefro" className={item} activeProps={{ className: itemAtivo }} search={{}}>
            <Droplets className="size-5" aria-hidden="true" />
            Nefro
          </Link>
          <Link to="/bulario" className={item} activeProps={{ className: itemAtivo }}>
            <BookMarked className="size-5" aria-hidden="true" />
            Bulário
          </Link>
          <Link to="/pesquisa" className={item} activeProps={{ className: itemAtivo }}>
            <Globe className="size-5" aria-hidden="true" />
            Web
          </Link>
          <button type="button" className={item} onClick={abrir}>
            <Settings2 className="size-5" aria-hidden="true" />
            Ajustes
          </button>
        </div>
      </nav>
      {ajustes ? <Painel onClose={fechar} /> : null}
    </>
  );
}

function Painel({ onClose }: { onClose: () => void }) {
  const { prefs, setTema, setFonte } = usePrefs();

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-fg/40 sm:items-center">
      <button type="button" className="absolute inset-0" aria-label="Fechar ajustes" onClick={onClose} />
      <div className="relative m-3 w-full max-w-md rounded-card border border-line bg-surface p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">Ajustes</h2>
          <button type="button" className="inline-flex min-h-11 min-w-11 items-center justify-center" onClick={onClose} aria-label="Fechar">
            <X className="size-5" />
          </button>
        </div>

        <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-muted uppercase">Tamanho da fonte</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          <Opcao ativo={prefs.fonte === "sm"} onClick={() => setFonte("sm")}>
            Pequena
          </Opcao>
          <Opcao ativo={prefs.fonte === "md"} onClick={() => setFonte("md")}>
            Média
          </Opcao>
          <Opcao ativo={prefs.fonte === "lg"} onClick={() => setFonte("lg")}>
            Grande
          </Opcao>
        </div>

        <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-muted uppercase">Tema</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Opcao ativo={prefs.tema === "escuro"} onClick={() => setTema("escuro")}>
            Escuro
          </Opcao>
          <Opcao ativo={prefs.tema === "claro"} onClick={() => setTema("claro")}>
            Claro
          </Opcao>
        </div>
      </div>
    </div>
  );
}

function Opcao({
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
        "min-h-11 rounded-full border text-sm font-semibold " +
        (ativo ? "border-primary bg-primary text-ink" : "border-line bg-bg text-fg")
      }
    >
      {children}
    </button>
  );
}
