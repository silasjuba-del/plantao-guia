#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const dataDir = "src/data";
const outFile = "agents/indice-busca.json";

function stringsOf(block) {
  return [...block.matchAll(/"([^"]+)"/g)].map((match) => match[1]);
}

function fichasDoLote(file, lote) {
  const text = fs.readFileSync(path.join(dataDir, file), "utf8");
  const parts = text.split(/\n  \{\n    id: "/).slice(1);
  return parts.map((part) => {
    const id = part.slice(0, part.indexOf('"'));
    const nome = part.match(/\n    nome: "([^"]+)"/)?.[1] ?? "";
    const cid = part.match(/\n    cid: "([^"]+)"/)?.[1] ?? "";
    const especialidade = part.match(/\n    especialidade: "([^"]+)"/)?.[1] ?? "";
    const novo = /\n    novo: true,/.test(part.slice(0, 80));
    const sinonimos = stringsOf(part.match(/sinonimos: \[([\s\S]*?)\]/)?.[1] ?? "");
    const farmacos = [
      ...new Set(
        [...part.matchAll(/farmacos: \[([\s\S]*?)\]/g)].flatMap((match) => stringsOf(match[1])),
      ),
    ];
    const doses = [...part.matchAll(/\n        quantidade: "([^"]+)"/g)].map((match) => match[1]);
    return {
      secao: "plantao",
      lote,
      arquivo: "src/data/" + file,
      id,
      nome,
      cid,
      especialidade,
      novo,
      sinonimos,
      farmacos,
      doses,
    };
  });
}

function blocosTs(file, secao, extra) {
  const text = fs.readFileSync(path.join(dataDir, file), "utf8");
  const parts = text.split(/\n  \{\n    id: "/).slice(1);
  return parts.map((part) => ({
    secao,
    lote: null,
    arquivo: "src/data/" + file,
    id: part.slice(0, part.indexOf('"')),
    nome: part.match(/\n    nome: "([^"]+)"/)?.[1] ?? "",
    cid: part.match(/\n    cid: "([^"]*)"/)?.[1] ?? "",
    especialidade: secao,
    novo: false,
    sinonimos: [],
    farmacos: [],
    aviso: extra,
  }));
}

const lotes = [
  ["lote19.ts", "Lote 19"],
  ["lote18.ts", "Lote 18"],
  ["lote17.ts", "Lote 17"],
  ["lote16.ts", "Lote 16"],
  ["lote15.ts", "Lote 15"],
  ["lote14.ts", "Lote 14"],
  ["lote13.ts", "Lote 13"],
  ["lote12.ts", "Lote 12"],
  ["lote11.ts", "Lote 11"],
  ["lote10.ts", "Lote 10"],
];

const plantao = lotes.flatMap(([file, lote]) => fichasDoLote(file, lote));
const base = JSON.parse(fs.readFileSync(path.join(dataDir, "fichas-base.json"), "utf8")).map(
  (ficha) => ({
    secao: "plantao-base",
    lote: "base",
    arquivo: "src/data/fichas-base.json",
    id: ficha.id,
    nome: ficha.nome,
    cid: ficha.cid,
    especialidade: ficha.especialidade,
    novo: false,
    sinonimos: ficha.sinonimos ?? [],
    farmacos: [...new Set((ficha.receitas ?? []).flatMap((receita) => receita.farmacos ?? []))],
    doses: (ficha.receitas ?? []).map((receita) => receita.quantidade).filter(Boolean),
    aviso: "Não é transcrição do guia. Sepse e celulite antigas ficam. Não reescrever.",
  }),
);
const clinica = blocosTs("clinica.ts", "clinica", "Não é o guia. Não levar dose para o plantão.");
const cardio = blocosTs("cardio.ts", "cardio", "Sem miligrama fechado. Não levar dose para o plantão.");
const nefro = JSON.parse(fs.readFileSync(path.join(dataDir, "nefro.json"), "utf8")).map((ficha) => ({
  secao: "nefro",
  lote: null,
  arquivo: "src/data/nefro.json",
  id: ficha.id,
  nome: ficha.nome,
  cid: ficha.cid10 ?? "",
  especialidade: "nefrologia",
  novo: false,
  sinonimos: [],
  farmacos: [],
  aviso: "Receita não ratificada.",
}));

const itens = [...plantao, ...base, ...clinica, ...cardio, ...nefro];
const termo = process.argv[2] === "buscar" ? (process.argv[3] ?? "").trim().toLowerCase() : "";

if (termo) {
  const achou = itens.filter((item) =>
    [item.id, item.nome, item.cid, item.secao, item.lote, ...(item.sinonimos ?? []), ...(item.farmacos ?? []), ...(item.doses ?? [])]
      .join(" ")
      .toLowerCase()
      .includes(termo),
  );
  for (const item of achou) {
    console.log(
      [item.secao, item.lote ?? "-", item.id, item.nome, item.arquivo, item.aviso ?? ""].join(" | "),
    );
  }
  console.log(achou.length + " achados para " + termo);
  process.exit(0);
}

const indice = {
  gerado_em: new Date().toISOString(),
  fichas_plantao: plantao.length + base.length,
  contagem: {
    plantao_lotes: plantao.length,
    plantao_base: base.length,
    clinica: clinica.length,
    cardio: cardio.length,
    nefro: nefro.length,
  },
  itens,
};

fs.writeFileSync(outFile, JSON.stringify(indice, null, 2) + "\n");
console.log(
  "Índice em " +
    outFile +
    " — plantão " +
    indice.fichas_plantao +
    " (lotes " +
    plantao.length +
    " + base " +
    base.length +
    ")",
);
