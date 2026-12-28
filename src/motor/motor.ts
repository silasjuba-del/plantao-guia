// Do quadro descrito às hipóteses. Só reconhece doença que tem ficha no app.
// Não calcula probabilidade: ordena pelo que bate, pelo que falta e pelo que fala contra.
import type { Ficha } from "../data/types.ts";
import { ACHADOS } from "./achados.ts";
import { GERAL, ROTULO, ler, limpar, type Leitura } from "./ler.ts";
import semFicha from "./sem-ficha.json" with { type: "json" };
import brutos from "./perfis.json" with { type: "json" };

type Perfil = {
  grave: boolean;
  achados: Record<string, number>;
  contra: string[];
  diferenciais: string[];
};

export type Hipotese = {
  ficha: Ficha;
  grave: boolean;
  forca: "bem" | "parte" | "fraco";
  bateu: string[];
  contra: string[];
  falta: string[];
  nota: number;
};

export type SemFicha = {
  nome: string;
  exige: string[];
  conduta: string;
  fonte: { titulo: string; url: string };
};

export type Resultado = {
  leitura: Leitura;
  /** Doenças graves que o quadro não permite esquecer. Vêm primeiro. */
  perigosas: Hipotese[];
  outras: Hipotese[];
  /** Diferenciais da 1ª hipótese, da fonte lida, que a lista ainda não mostrou. */
  diferencial: Ficha[];
  /** O que mais separa uma hipótese da outra. */
  perguntas: string[];
  /** Graves que o quadro lembra e que ainda não têm ficha no app. */
  semFicha: SemFicha[];
  situacao: "vazio" | "um-achado" | "nada-bate" | "ok";
};

const PERFIS = brutos as unknown as Record<string, Perfil>;

/** Fichas repetidas no catálogo: o motor mostra só a mais completa. */
export const REPETIDAS: Record<string, string> = {
  hipercalemia: "hipercalemia-guia",
  hipocalemia: "hipocalemia-guia",
  hiponatremia: "hiponatremia-guia",
  celulite: "celulite-guia",
  sepse: "sepse-guia",
};

const IGNORAR = new Set(["descontaminacao", "derivacao", "dialise", "mgus", "iltb"]);

const CONTEXTO = new Set(
  "ant_has ant_dm insulina_su ant_ic ant_dac ant_fa ant_asma ant_dpoc ant_drc ant_cirrose ant_cancer imunossupressao corticoide tireoide_previa epilepsia_previa tabagismo aine anticoagulante anticoncepcional diuretico poupador_k serotoninergico antibiotico_recente heparina idoso crianca mulher homem curso_cronico recorrente inicio_subito calculo_biliar calculo_renal infeccao_recente alcool desnutricao evento_estressor cateter cirurgia_recente cirurgia_abdominal_previa imobilizacao trombose_previa area_mata area_malaria surto_dengue enchente".split(
    " ",
  ),
);
const PESSOA = new Set(["idoso", "crianca", "mulher", "homem"]);

/** Exige um destes no quadro. Sem menção, a doença desce; se o quadro nega, sai. */
const SO_EM: Record<string, string[]> = {
  eclampsia: ["gestante", "puerpera", "pre_eclampsia"],
  hpp: ["puerpera", "sangramento_pos_parto"],
  "cad-pediatria": ["crianca"],
  "reacoes-transfusionais-agudas": ["transfusao"],
  neutropenia: ["neutropenia", "qt_recente"],
  hit: ["heparina"],
  ferida: ["ferida_operatoria", "cirurgia_recente"],
  mordedura: ["mordida_animal"],
  "acidente-botropico": ["picada_cobra"],
  "acidente-crotalico": ["picada_cobra"],
  "acidente-elapidico": ["picada_cobra"],
  "acidente-laquetico": ["picada_cobra"],
  "doenca-falciforme": ["falciforme"],
  "abstinencia-alcool": ["alcool", "parou_beber"],
  "intox-cocaina": ["cocaina", "midriase"],
  "intox-benzodiazepinico": ["benzodiazepinico", "ingestao_remedio"],
  "intox-paracetamol": ["paracetamol", "ingestao_remedio"],
};
const INFARTO = new Set(["iam", "sca-sem-supra"]);
const ATIPICO = ["idoso", "ant_dm", "mulher"];
/** Equivalentes isquêmicos no idoso e no diabético, como escritos na ficha do infarto. */
const EQUIVALENTE = ["dispneia", "sincope", "dor_epigastrica", "sudorese", "ma_perfusao"];
/** Sozinhos, ou só entre si, não sustentam hipótese nenhuma. */
const INESPECIFICOS = new Set([
  "fadiga",
  "mialgia",
  "tontura",
  "cefaleia",
  "febre",
  "nausea_vomito",
  "inapetencia",
  "dor_abdominal",
  "edema_generico",
  "palidez",
]);

/** Mais frequentes no pronto-socorro: desempate a favor do comum. Julgamento clínico, não estatística. */
const FREQUENTES = new Set(
  "iam sca-sem-supra tvp icad fa asma dpoc pac influenza-covid avc sepse-guia hda apendicite colecistite pancreatite ureterolitiase pielonefrite cistite cad-ehh hipoglicemia dengue anafilaxia enxaqueca celulite-guia faringo diarreia crise_has politrauma pnx disseccao abdome-obstrutivo meningite estado-de-mal".split(
    " ",
  ),
);

/** Raras, ou síndrome que é consequência de outra ficha: não passam à frente da causa comum. */
const RARAS = new Set(
  "sindrome-desconforto-respiratorio-agudo insuficiencia-respiratoria-aguda ptt shu-mat trombose-venosa-cerebral crise-tireotoxica miocardite-aguda civd sindrome-serotoninergica policitemia-vera mielofibrose-primaria leucemia-mieloide-cronica leucemia-linfocitica-cronica sindrome-mielodisplasica trombocitemia-essencial feocromocitoma sindrome-ativacao-macrofagica acidose-metabolica hemoptise".split(
    " ",
  ),
);

const SO_HOMEM = new Set([
  "prostatite-aguda-cronica",
  "hpb",
  "orquiepididimite",
  "hipogonadismo-masculino",
]);
const SO_MULHER = new Set([
  "eclampsia",
  "hpp",
  "sop",
  "candidiase-vaginal",
  "vaginose-bacteriana",
  "vaginose-citolitica",
  "tricomoniase",
  "sangramento-uterino",
  "fistula",
]);

const SO_ADULTO = new Set(
  "dpoc dpoc-estavel iam sca-sem-supra dac hpb osteoartrite doenca-parkinson doenca-alzheimer mieloma-multiplo arterite-celulas-gigantes polimialgia-reumatica demencia-vascular-outras-demencias doenca-arterial-periferica icfep".split(
    " ",
  ),
);

function linhagem(id: string): string[] {
  const out: string[] = [];
  let g = GERAL.get(id) ?? null;
  while (g) {
    out.push(g);
    g = GERAL.get(g) ?? null;
  }
  return out;
}

/** Perfil com fonte quando existe; senão, sai dos sintomas escritos na própria ficha. */
function perfilDe(f: Ficha): Perfil | null {
  if (PERFIS[f.id]) return PERFIS[f.id];
  const quadro = f.sintomas
    .filter((s) => !/n[ãa]o (descreve|lista)|cap[íi]tulo|bizu/i.test(s))
    .join(". ");
  const lido = ler(quadro);
  const achados = Object.fromEntries(lido.tem.map((id) => [id, 2]));
  if (lido.tem.length < 1) return null;
  return { grave: false, achados, contra: lido.naoTem, diferenciais: [] };
}

export function criarMotor(fichas: Ficha[]) {
  const base = fichas
    .filter((f) => !REPETIDAS[f.id] && !IGNORAR.has(f.id))
    .flatMap((ficha) => {
      const perfil = perfilDe(ficha);
      return perfil ? [{ ficha, perfil }] : [];
    });

  const quantas = new Map<string, number>();
  for (const { perfil } of base) {
    const ids = new Set(Object.keys(perfil.achados).flatMap((id) => [id, ...linhagem(id)]));
    ids.forEach((id) => quantas.set(id, (quantas.get(id) ?? 0) + 1));
  }
  // Perfil lido da própria ficha não traz peso: sinal que quase só ela tem vale como marcante.
  for (const { ficha, perfil } of base) {
    if (PERFIS[ficha.id]) continue;
    for (const id of Object.keys(perfil.achados)) {
      if (id === "hiv" || ((quantas.get(id) ?? 0) <= 3 && !CONTEXTO.has(id)))
        perfil.achados[id] = 3;
    }
  }
  const raro = (id: string) => {
    const v = Math.log(1 + base.length / (1 + (quantas.get(id) ?? 0)));
    return v * (PESSOA.has(id) ? 0.2 : CONTEXTO.has(id) ? 0.55 : 1);
  };

  function pesoEm(perfil: Perfil, id: string): number {
    if (perfil.achados[id]) return perfil.achados[id];
    for (const g of linhagem(id)) if (perfil.achados[g]) return perfil.achados[g] * 0.7;
    let maior = 0;
    for (const [k, w] of Object.entries(perfil.achados)) {
      if (linhagem(k).includes(id)) maior = Math.max(maior, w);
    }
    return maior * 0.65;
  }

  function avaliar({ ficha, perfil }: (typeof base)[number], l: Leitura): Hipotese | null {
    const tem = new Set(l.tem);
    if (tem.has("homem") && SO_MULHER.has(ficha.id)) return null;
    if (tem.has("mulher") && SO_HOMEM.has(ficha.id)) return null;
    if (tem.has("crianca") && SO_ADULTO.has(ficha.id)) return null;
    const exige = SO_EM[ficha.id];
    const cumpre = !exige || exige.some((x) => tem.has(x));
    if (exige && !cumpre && exige.every((x) => l.naoTem.includes(x))) return null;

    // O achado geral não soma de novo quando o específico já está no quadro.
    const implicados = new Set(l.tem.flatMap(linhagem));
    const proprios = l.tem.filter((id) => !implicados.has(id));

    let soma = 0;
    let explicado = 0;
    let total = 0;
    let marcante = false;
    let clinicos = 0;
    const bateu: { id: string; v: number }[] = [];
    for (const id of proprios) {
      const r = raro(id);
      const w = pesoEm(perfil, id);
      if (!CONTEXTO.has(id)) total += r;
      if (w <= 0) continue;
      soma += (w / 3) * r;
      if (!CONTEXTO.has(id)) {
        explicado += r * Math.min(1, w / 2);
        clinicos++;
      }
      if (w >= 3) marcante = true;
      if (!PESSOA.has(id)) bateu.push({ id, v: w * r });
    }
    if (bateu.length === 0) return null;

    const contra: string[] = [];
    let desconto = 0;
    for (const id of l.naoTem) {
      const w = Math.max(
        perfil.achados[id] ?? 0,
        ...Object.entries(perfil.achados).map(([k, v]) => (linhagem(k).includes(id) ? v : 0)),
      );
      if (id === "dor_toracica" && INFARTO.has(ficha.id) && ATIPICO.some((x) => tem.has(x))) {
        continue; // infarto sem dor no idoso, no diabético e na mulher: a ausência não afasta
      }
      if (w >= 2) {
        desconto += (w / 3) * raro(id) * (w >= 3 ? 0.9 : 0.45);
        contra.push("sem " + (ROTULO.get(id) ?? id).toLowerCase());
      }
    }
    for (const id of perfil.contra) {
      if (tem.has(id)) {
        desconto += raro(id) * 0.8;
        contra.push((ROTULO.get(id) ?? id).toLowerCase());
      }
    }

    const cobertura = total > 0 ? explicado / total : 0;
    const esperado = Object.entries(perfil.achados).filter(([id, w]) => w >= 3 && !PESSOA.has(id));
    const presentes = esperado.filter(([id]) => tem.has(id)).length;
    const completo = esperado.length ? presentes / esperado.length : 0.3;
    const urgente = ficha.receitas.some((r) => /PS|EMERG|HOSPITAL/i.test(r.porta));

    let nota = soma * (0.45 + 0.55 * cobertura) * (0.75 + 0.25 * completo) - desconto;
    if (!cumpre) nota *= 0.35;
    if (PERFIS[ficha.id]) nota *= 1.1;
    if (urgente) nota *= 1.1;
    if (FREQUENTES.has(ficha.id)) nota *= 1.15;
    if (RARAS.has(ficha.id)) nota *= 0.82;
    const semDor =
      INFARTO.has(ficha.id) &&
      (tem.has("idoso") || tem.has("ant_dm")) &&
      EQUIVALENTE.some((x) => tem.has(x));
    if (semDor) nota = Math.max(nota * 1.5, 2);
    if (nota < 0.5) return null;

    const achados = bateu.length;
    const forca =
      cumpre &&
      cobertura >= 0.6 &&
      achados >= 2 &&
      (marcante || clinicos >= 3) &&
      desconto < soma * 0.35
        ? "bem"
        : clinicos >= 1 &&
            ((cobertura >= 0.35 && achados >= 2) || (marcante && cobertura >= 0.25) || semDor)
          ? "parte"
          : "fraco";

    const falta = Object.entries(perfil.achados)
      .filter(
        ([id, w]) =>
          w >= 2 &&
          !PESSOA.has(id) &&
          !tem.has(id) &&
          !l.naoTem.includes(id) &&
          !implicados.has(id),
      )
      .sort((a, b) => b[1] * raro(b[0]) - a[1] * raro(a[0]))
      .slice(0, 4)
      .map(([id]) => id);

    return {
      ficha,
      grave: perfil.grave,
      forca,
      bateu: bateu.sort((a, b) => b.v - a.v).map((x) => x.id),
      contra,
      falta,
      nota,
    };
  }

  function perguntar(hs: Hipotese[], l: Leitura): string[] {
    const topo = hs.slice(0, 7);
    if (topo.length < 2) return [];
    const soma = topo.reduce((s, h) => s + h.nota, 0);
    const valor = new Map<string, number>();
    const ditos = new Set([...l.tem, ...l.naoTem, ...l.tem.flatMap(linhagem)]);
    for (const h of topo) {
      const perfil = base.find((b) => b.ficha.id === h.ficha.id)!.perfil;
      for (const [id, w] of Object.entries(perfil.achados)) {
        if (w < 2 || PESSOA.has(id) || ditos.has(id)) continue;
        if (linhagem(id).some((g) => l.naoTem.includes(g))) continue;
        valor.set(id, (valor.get(id) ?? 0) + (h.nota / soma) * (w / 3));
      }
    }
    return [...valor]
      .map(([id, p]) => [id, Math.min(p, 1) * (1 - Math.min(p, 1))] as const)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([id]) => id);
  }

  /** `marcados`: o que o médico tocou na tela (tem / não tem). Vale mais que o texto. */
  return function investigar(texto: string, marcados: Record<string, boolean> = {}): Resultado {
    const lido = ler(texto);
    const sim = Object.keys(marcados).filter((id) => marcados[id]);
    const nao = Object.keys(marcados).filter((id) => !marcados[id]);
    const leitura: Leitura = {
      ...lido,
      tem: [...new Set([...lido.tem.filter((id) => !nao.includes(id)), ...sim])],
      naoTem: [...new Set([...lido.naoTem.filter((id) => !sim.includes(id)), ...nao])],
    };
    const todos = new Set([...leitura.tem, ...leitura.tem.flatMap(linhagem)]);
    const lembrar = (semFicha as SemFicha[]).filter((d) =>
      d.exige.every((e) => e.split("|").some((id) => todos.has(id))),
    );
    const clinicos = leitura.tem.filter((id) => !CONTEXTO.has(id));
    if (clinicos.length === 0) {
      return {
        leitura,
        semFicha: lembrar,
        perigosas: [],
        outras: [],
        diferencial: [],
        perguntas: [],
        situacao: "vazio",
      };
    }
    const hs = base.flatMap((b) => avaliar(b, leitura) ?? []).sort((a, b) => b.nota - a.nota);

    const implicados = new Set(clinicos.flatMap(linhagem));
    const proprios = clinicos.filter((id) => !implicados.has(id));
    const vago =
      (proprios.length === 1 && hs.every((h) => h.forca !== "bem")) ||
      (proprios.length === 2 &&
        leitura.tem.length <= 3 &&
        proprios.every((id) => INESPECIFICOS.has(id)));
    if (vago) {
      const doAlvo = hs.filter((h) => {
        const perfil = base.find((b) => b.ficha === h.ficha)!.perfil;
        return proprios.every((id) => pesoEm(perfil, id) >= 1.3);
      });
      return {
        leitura,
        semFicha: lembrar,
        perigosas: doAlvo.filter((h) => h.grave).slice(0, 8),
        outras: doAlvo.filter((h) => !h.grave).slice(0, 4),
        diferencial: [],
        perguntas: perguntar(doAlvo, leitura),
        situacao: "um-achado",
      };
    }

    const melhor = hs[0]?.nota ?? 0;
    const uteis = hs.filter((h) => h.forca !== "fraco" && h.nota >= Math.min(melhor * 0.3, 2));
    if (uteis.length === 0) {
      return {
        leitura,
        semFicha: lembrar,
        perigosas: [],
        outras: [],
        diferencial: [],
        perguntas: perguntar(hs, leitura),
        situacao: "nada-bate",
      };
    }
    const perigosas = uteis.filter((h) => h.grave).slice(0, 5);
    const outras = uteis.filter((h) => !h.grave && h.nota >= melhor * 0.4).slice(0, 5);
    const vistas = new Set([...perigosas, ...outras].map((h) => h.ficha.id));
    return {
      leitura,
      semFicha: lembrar,
      perigosas,
      outras,
      diferencial: diferenciais(fichas, uteis[0].ficha.id).filter((f) => !vistas.has(f.id)),
      perguntas: perguntar(uteis, leitura),
      situacao: "ok",
    };
  };
}

/** Diferenciais escritos com fonte para a ficha. */
export function diferenciais(fichas: Ficha[], id: string): Ficha[] {
  const p = PERFIS[id] ?? PERFIS[REPETIDAS[id] ?? ""];
  return (p?.diferenciais ?? []).flatMap((d) => fichas.find((f) => f.id === d) ?? []);
}

/** Busca por nome, CID ou remédio, sem depender de acento. */
export function buscarNome(fichas: Ficha[], texto: string): Ficha[] {
  const termos = limpar(texto)
    .split(/[^a-z0-9.]+/)
    .filter((t) => t.length >= 2);
  if (termos.length === 0 || termos.length > 5) return [];
  const pontos = fichas.flatMap((f) => {
    const nome = limpar([f.nome, ...f.sinonimos].join(" "));
    const resto = limpar([f.cid, ...f.receitas.flatMap((r) => r.farmacos)].join(" "));
    const inicio = (campo: string, t: string) =>
      new RegExp(`(^|[^a-z0-9])${t.replace(/\./g, "\\.")}`).test(campo);
    if (termos.every((t) => inicio(nome, t)))
      return [{ f, p: limpar(f.nome).startsWith(termos[0]) ? 0 : 1 }];
    if (termos.every((t) => inicio(nome + " " + resto, t))) return [{ f, p: 2 }];
    return [];
  });
  return pontos.sort((a, b) => a.p - b.p).map((x) => x.f);
}

export const TODOS_ACHADOS = ACHADOS.map(([id, rotulo]) => ({ id, rotulo }));
