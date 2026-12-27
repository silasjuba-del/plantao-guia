import base from "./fichas-base.json";
import { lote10 } from "./lote10";
import { lote11 } from "./lote11";
import { lote19 } from "./lote19";
import { lote18 } from "./lote18";
import { lote17 } from "./lote17";
import { lote16 } from "./lote16";
import { lote15 } from "./lote15";
import { lote14 } from "./lote14";
import { lote13 } from "./lote13";
import { lote12 } from "./lote12";
import type { Ficha } from "./types";

export type { Ficha, Receita } from "./types";

export const fichas: Ficha[] = [...lote19, ...lote18, ...lote17, ...lote16, ...lote15, ...lote14, ...lote13, ...lote12, ...lote11, ...lote10, ...(base as Ficha[])];

export const LOTE_LABEL = "Lote 19";

export const ESPECIALIDADES: { id: string; label: string }[] = [
  { id: "cardiologia", label: "Cardiologia" },
  { id: "vascular", label: "Vascular" },
  { id: "pneumologia", label: "Pneumologia" },
  { id: "otorrino", label: "Otorrino" },
  { id: "infeccao", label: "Infectologia" },
  { id: "neurologia", label: "Neurologia" },
  { id: "gastroenterologia", label: "Gastroenterologia" },
  { id: "nefrologia", label: "Nefrologia" },
  { id: "endocrinologia", label: "Endocrinologia" },
  { id: "hematologia", label: "Hematologia" },
  { id: "ginecologia", label: "Ginecologia" },
  { id: "urologia", label: "Urologia" },
  { id: "ortopedia", label: "Ortopedia" },
  { id: "reumatologia", label: "Reumatologia" },
  { id: "psiquiatria", label: "Psiquiatria" },
  { id: "hidroeletrolitico", label: "Hidroeletrolítico" },
  { id: "oftalmologia", label: "Oftalmologia" },
  { id: "dermatologia", label: "Dermatologia" },
  { id: "alergia", label: "Alergia" },
  { id: "toxicologia", label: "Toxicologia" },
  { id: "emergencia", label: "Emergência" },
  { id: "obstetricia", label: "Obstetrícia" },
];

export function fichaById(id: string): Ficha | undefined {
  return fichas.find((f) => f.id === id);
}
