import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Tema = "escuro" | "claro";
export type Fonte = "sm" | "md" | "lg";

type Prefs = { tema: Tema; fonte: Fonte };

const KEY = "plantao-prefs";
const PADRAO: Prefs = { tema: "escuro", fonte: "md" };

function gravar(prefs: Prefs) {
  document.documentElement.dataset.tema = prefs.tema;
  document.documentElement.dataset.fonte = prefs.fonte;
  localStorage.setItem(KEY, JSON.stringify(prefs));
}

function ler(): Prefs {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return PADRAO;
    const data = JSON.parse(raw) as Partial<Prefs>;
    const tema = data.tema === "claro" ? "claro" : "escuro";
    const fonte = data.fonte === "sm" || data.fonte === "lg" ? data.fonte : "md";
    return { tema, fonte };
  } catch {
    return PADRAO;
  }
}

const Ctx = createContext<{
  prefs: Prefs;
  setTema: (tema: Tema) => void;
  setFonte: (fonte: Fonte) => void;
} | null>(null);

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(PADRAO);

  useEffect(() => {
    const salvas = ler();
    setPrefs(salvas);
    gravar(salvas);
  }, []);

  function setTema(tema: Tema) {
    const next = { ...prefs, tema };
    setPrefs(next);
    gravar(next);
  }

  function setFonte(fonte: Fonte) {
    const next = { ...prefs, fonte };
    setPrefs(next);
    gravar(next);
  }

  return <Ctx.Provider value={{ prefs, setTema, setFonte }}>{children}</Ctx.Provider>;
}

export function usePrefs() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("usePrefs fora do provider");
  return ctx;
}
