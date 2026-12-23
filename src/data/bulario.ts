import { fichas } from "./catalog";

export type UsoBula = {
  fichaId: string;
  fichaNome: string;
  cenario: string;
  trechos: string[];
};

export type Bula = {
  id: string;
  nome: string;
  usos: UsoBula[];
};

function semAcento(s: string) {
  return s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function rotuloFarmaco(nome: string) {
  return nome
    .replaceAll("_", " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((parte) => (parte.length <= 3 ? parte.toUpperCase() : parte))
    .join(" ");
}
function menciona(texto: string, farmaco: string) {
  return semAcento(texto).includes(semAcento(farmaco));
}

export function montarBulario(): Bula[] {
  const mapa = new Map<string, Bula>();

  for (const ficha of fichas) {
    for (const receita of ficha.receitas) {
      for (const farmaco of receita.farmacos) {
        const nome = farmaco.trim();
        if (!nome) continue;
        const id = semAcento(nome);
        const trechos = [...receita.linhas, receita.ajustes, receita.alternativa].filter((t) =>
          menciona(t, nome),
        );
        let bula = mapa.get(id);
        if (!bula) {
          bula = { id, nome: rotuloFarmaco(nome), usos: [] };
          mapa.set(id, bula);
        }
        bula.usos.push({
          fichaId: ficha.id,
          fichaNome: ficha.nome,
          cenario: receita.cenario,
          trechos: trechos.length > 0 ? trechos : receita.linhas.slice(0, 2),
        });
      }
    }
  }

  return [...mapa.values()].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
}

export const bulario = montarBulario();
