import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import base from "../src/data/fichas-base.json" with { type: "json" };
import { lote10 } from "../src/data/lote10.ts";
import { lote11 } from "../src/data/lote11.ts";
import { lote12 } from "../src/data/lote12.ts";
import { lote13 } from "../src/data/lote13.ts";
import { lote14 } from "../src/data/lote14.ts";
import { lote15 } from "../src/data/lote15.ts";
import { lote16 } from "../src/data/lote16.ts";
import { lote17 } from "../src/data/lote17.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalogSrc = readFileSync(join(root, "src/data/catalog.ts"), "utf8");

function loteLabel() {
  const match = catalogSrc.match(/export const LOTE_LABEL = "([^"]+)"/);
  return match ? match[1] : "Plantão";
}

function especialidades() {
  const block = catalogSrc.match(/export const ESPECIALIDADES[\s\S]*?=\s*\[([\s\S]*?)\];/);
  if (!block) return [];
  return [...block[1].matchAll(/\{\s*id:\s*"([^"]+)",\s*label:\s*"([^"]+)"\s*\}/g)].map((m) => ({
    id: m[1],
    label: m[2],
  }));
}

/** Same assembly order as src/data/catalog.ts. Read-only; does not rewrite fichas. */
export const fichas = [
  ...lote17,
  ...lote16,
  ...lote15,
  ...lote14,
  ...lote13,
  ...lote12,
  ...lote11,
  ...lote10,
  ...base,
];

export const LOTE_LABEL = loteLabel();
export const ESPECIALIDADES = especialidades();

export function catalogPayload() {
  return {
    lote: LOTE_LABEL,
    total: fichas.length,
    especialidades: ESPECIALIDADES,
    fichas,
  };
}
