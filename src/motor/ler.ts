// Lê o quadro escrito em texto livre e devolve os achados presentes e os negados.
import { ACHADOS } from "./achados.ts";

export type Leitura = {
  tem: string[];
  naoTem: string[];
  idade: number | null;
  /** Palavras que o motor não usou: aparecem na tela para o médico reescrever. */
  naoLidas: string[];
};

export const ROTULO = new Map(ACHADOS.map(([id, rotulo]) => [id, rotulo]));
export const GERAL = new Map(ACHADOS.map(([id, , , geral]) => [id, geral ?? null]));

const VAZIAS = new Set(
  "a o as os um uma uns umas de do da dos das no na nos nas em ao aos que para pra por se seu esta estava ser este esse essa isso ja ate entre paciente pct tipo".split(
    " ",
  ),
);

/** Palavras comuns da história: não são achado e não viram "não reconheci". */
const COMUNS =
  /^(muit|mais|bem|bastante|foi|sua|dia|hora|semana|mes|ano|minuto|hoje|ontem|anteontem|manha|noite|tarde|madrugada|inicio|inici|comec|evolu|apresent|refer|relat|queix|procur|deu|chega|chegou|trazid|encaminhad|admitid|historia|quadro|sintoma|sinal|sinais|exame|fisico|geral|estado|regular|leve|moderad|grave|intens|discret|difus|progressiv|piora|melhora|constante|continu|associad|acompanhad|depois|antes|durante|desde|quando|agora|atual|previ|antecedente|comorbidade|uso|usa|faz|fez|toma|tomou|teve|tinha|ficou|fica|sente|sentindo|sentiu|esposa|marido|filh|familia|acompanhante|samu|plantao|emergencia|hospital|upa|casa|trabalho|lado|direit|esquerd|bilateral|local|regiao|parte|membro|perna|braco|mao|cabeca|barriga|peito|costas|pele|olho|boca|dor|doendo|cerca|aproximadamente|ultim|primeir|segund|terceir|vez|vezes|episodio|quase|apenas|somente|tambem|alem|disso|qual|como|onde|porem|entao|mesmo|outro|outra|varios|varias|alguns|algumas|pouco|pouca|grande|pequen|normal|alterad|positiv|negativ|presente|ausente|paciente|masc|fem|anos|idade|interna|medico|medica|consulta|suspeita|hipotese|glasgow|saturacao|pressao|temperatura|frequencia|respirat|cardiac|abdom|torac|abdome|torax)/;

const NEGA_LISTA = new Set(["nega", "negou", "negando", "nego"]);
const NEGA = new Set([...NEGA_LISTA, "sem", "nao", "nem", "ausencia", "descarta"]);
const FIM_NEGA =
  /^(mas|porem|entretanto|contudo|com|apresent\w*|refer\w*|relat\w*|queix\w*|evolu\w*|esta|agora|hoje|desde|apos|iniciou|comecou|tem|teve|usa|faz|piorou)$/;
/** "não melhora", "não passa", "sem melhora": o "não" é do verbo, não do sintoma. */
const VERBO_APOS_NAO =
  /^(melhor\w*|pass\w*|par\w|parou|ced\w*|consegu\w*|aguent\w*|respond\w*|sab\w*|alivi\w*|lembr\w*|fech\w*|mex\w*|abr\w*|acord\w*|resolv\w*|adiant\w*|saber|querer|quer)$/;

const JUNTAS: [RegExp, string][] = [
  [/febre amarela/g, "febreamarela"],
  [/febre reumatica/g, "febrereumatica"],
  [/\bs\/\s*/g, " sem "],
  [/\bc\/\s*/g, " com "],
  [/\bp\/\s*/g, " para "],
  [/\b(?:feito|igual|como|tipo|parece) (?:uma )?(?:facada|faca|punhalada)\b/g, " dor lancinante "],
  [/\bq\b/g, "que"],
  [
    /\b(?:em|de|tipo|feito) choque(?=\s+(?:n[oa]|quando|ao)\b)|\bchoque(?=\s+(?:n[oa]|eletric\w*)\b)/g,
    " choqueeletrico ",
  ],
  [/\b(?:dps|dpois)\b/g, "depois"],
  [/\b(?:mto|mt)\b/g, "muito"],
  [/\b(?:esq|esquerda)\b/g, "esquerdo"],
  [/\b(?:dir|dta|direita)\b/g, "direito"],
  [/\b(?:historia|historico|antecedente|portadora?) de enxaqueca\b/g, " dor cabeca "],
  [/\b(?:pq|vc|hj)\b/g, " "],
  [/\b(\d{1,2})\s*(?:sem|semanas) (?:de )?(?=pa\b|gesta|gravid|ig\b)/g, " "],
  [/(gestante|gravida|ig)\s*(?:de\s*)?\d{1,2}\s*sem\b/g, "$1 "],
  [/\bha\s*\d+\s*sem\b/g, " ha semanas "],
  [/\b\d+\s*sem\b(?!\s*[a-z])/g, " semanas "],
  [/\bafebril\b/g, " sem febre , "],
  [/\banicteric[oa]\b/g, " sem ictericia , "],
  [/\bacianotic[oa]\b/g, " sem cianose , "],
  [/\beupneic[oa]\b/g, " sem dispneia , "],
  [/\bnormotens[oa]\b/g, " sem hipotensao , "],
  [/\bnormocardic[oa]\b/g, " sem taquicardia , "],
  [/\bcorad[oa]\b/g, " sem palidez , "],
  [/\bforca (?:normal|preservada|mantida)\b/g, " sem hemiparesia , "],
  [/\b(?:lucid[oa]|orientad[oa]|consciente|vigil)\b/g, " sem confusao , "],
];

export function limpar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function preparar(texto: string): string {
  // "braço E", "perna D": só quando o texto não está todo em maiúsculas.
  const lado = /[a-zà-ú]{3}/.test(texto)
    ? texto
        .replace(/(?<=[a-zà-ú]\s)E(?=\s|[,.;]|$)/g, "esquerdo")
        .replace(/(?<=[a-zà-ú]\s)D(?=\s|[,.;]|$)/g, "direito")
    : texto;
  let t = limpar(lado);
  for (const [de, para] of JUNTAS) t = t.replace(de, para);
  return t;
}

function palavras(texto: string): string[] {
  return texto
    .replace(/(\d)[.,](\d)/g, "$1_$2")
    .replace(/[.;!?\n]+/g, " . ")
    .replace(/[,:()]+/g, " , ")
    .replace(/[+&]/g, " e ")
    .replace(/[^a-z0-9_.,@]+/g, " ")
    .split(" ")
    .filter((p) => p && !VAZIAS.has(p));
}

type Termo = { id: string; partes: string[]; nega: boolean };

const TERMOS: Termo[] = ACHADOS.flatMap(([id, , termos]) =>
  termos.split("|").flatMap((bruto) => {
    const partes = preparar(bruto.replace(/\*/g, "qzq"))
      .split(/[^a-z0-9]+/)
      .filter((p) => p && !VAZIAS.has(p))
      .map((p) => p.replace(/qzq$/, "*"));
    return partes.length ? [{ id, partes, nega: NEGA.has(partes[0]) }] : [];
  }),
);

const COM_GENERO = /^(menin|garot|moc|espinh|queix|cost|bol|pel)[oa]s?$/;
const raizes = new Map<string, string>();

/** Iguala plural e gênero: "junta inchada" = "juntas inchadas". */
function raiz(p: string): string {
  let r = raizes.get(p);
  if (r === undefined) {
    r = p;
    if (p.length > 4 && !COM_GENERO.test(p)) {
      r = r.replace(/s$/, "");
      if (r.length > 4) r = r.replace(/[ao]$/, "");
    }
    raizes.set(p, r);
  }
  return r;
}

function bate(parte: string, palavra: string): boolean {
  return parte.endsWith("*")
    ? palavra.startsWith(parte.slice(0, -1))
    : raiz(parte) === raiz(palavra);
}

const PARTES = [...new Set(TERMOS.flatMap((t) => t.partes))];
const PARTES_RAIZ = new Set(PARTES.filter((p) => !p.endsWith("*")).map(raiz));
const PARTES_CORINGA = PARTES.filter((p) => p.endsWith("*"));
const VOCABULARIO = PARTES.filter((p) => p.replace("*", "").length >= 6);

/** Termos que podem começar nesta palavra. */
const POR_RAIZ = new Map<string, Termo[]>();
const COM_CORINGA = new Map<string, Termo[]>();
for (const termo of TERMOS) {
  const p = termo.partes[0];
  const [mapa, chave] = p.endsWith("*") ? [COM_CORINGA, p.slice(0, 2)] : [POR_RAIZ, raiz(p)];
  mapa.set(chave, [...(mapa.get(chave) ?? []), termo]);
}
function candidatos(palavra: string): Termo[] {
  return [
    ...(POR_RAIZ.get(raiz(palavra)) ?? []),
    ...(COM_CORINGA.get(palavra.slice(0, 2)) ?? []).filter((t) => bate(t.partes[0], palavra)),
  ];
}

function distanciaAte(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let linha = Array.from({ length: b.length + 1 }, (_, i) => i);
  let antes: number[] = [];
  for (let i = 1; i <= a.length; i++) {
    const nova = [i];
    for (let j = 1; j <= b.length; j++) {
      const troca = a[i - 1] === b[j - 1] ? 0 : 1;
      nova[j] = Math.min(nova[j - 1] + 1, linha[j] + 1, linha[j - 1] + troca);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        nova[j] = Math.min(nova[j], antes[j - 2] + 1);
      }
    }
    antes = linha;
    linha = nova;
  }
  return linha[b.length];
}

/** Corrige erro de digitação de uma palavra longa ("dispineia" vira "dispneia"). */
function corrigir(palavra: string): string {
  if (palavra.length < 6 || /\d/.test(palavra) || COMUNS.test(palavra)) return palavra;
  if (PARTES_RAIZ.has(raiz(palavra)) || PARTES_CORINGA.some((v) => bate(v, palavra)))
    return palavra;
  let melhor = palavra;
  let menor = 3;
  for (const v of VOCABULARIO) {
    const base = v.replace("*", "");
    if (base.slice(0, 2) !== palavra.slice(0, 2)) continue;
    const max = base.length >= 10 && palavra.length >= 10 ? 2 : 1;
    if (v.endsWith("*") && base.length < 7) continue;
    const d = v.endsWith("*")
      ? Math.min(
          distanciaAte(palavra.slice(0, base.length), base, max),
          distanciaAte(palavra.slice(0, base.length + 1), base, max),
        )
      : distanciaAte(palavra, base, max);
    if (d <= max && d < menor) {
      menor = d;
      melhor = base;
    }
  }
  return melhor;
}

/** A vírgula mantém a negação só quando o resto da frase é claramente a mesma lista. */
function segueNegando(ps: string[], i: number, lista: boolean): boolean {
  const resto = ps.slice(i + 1, i + 14);
  const corte = resto.findIndex((x) => x === "." || x === "@" || FIM_NEGA.test(x));
  const trecho = corte < 0 ? resto : resto.slice(0, corte);
  if (trecho[0] === "nem") return true;
  const partes = trecho
    .join(" ")
    .split(",")
    .map((x) => x.trim().split(" ").filter(Boolean));
  const curtas = partes.every((x) => x.length <= 4);
  if (curtas && partes[partes.length - 1].includes("ou")) return true;
  // "nega febre, tosse, vômito." e fim de frase, sem medida no meio
  return (
    lista &&
    (corte < 0 || resto[corte] === ".") &&
    partes.length >= 2 &&
    partes.every((x) => x.length <= 2)
  );
}

type Medida = { regra: RegExp; ler: (a: number, b: number, gravida: boolean) => string[] };

const num = "(\\d{1,4}(?:[.,]\\d{1,2})?)";
const sep = "\\s*(?:de|em|:|=|>|<|~|ta|esta)?\\s*(?:de\\s*)?";

const MEDIDAS: Medida[] = [
  {
    regra: new RegExp(
      `\\b(?:pa|pressao(?: arterial)?)${sep}(\\d{2,3})\\s*(?:x|/|por)\\s*(\\d{1,3})`,
      "g",
    ),
    ler: (s, d, gravida) => {
      const sis = s < 30 ? s * 10 : s;
      const dia = d < 16 ? d * 10 : d;
      if (sis < 90) return ["hipotensao"];
      if (sis >= 180 || dia >= 120 || (gravida && (sis >= 160 || dia >= 110)))
        return ["hipertensao_grave"];
      return sis >= 140 || dia >= 90 ? ["hipertensao_nova"] : sis < 100 ? ["_limite"] : [];
    },
  },
  {
    regra: new RegExp(`\\b(?:fc|frequencia cardiaca|pulso|bpm)${sep}${num}`, "g"),
    ler: (v) => (v > 100 ? ["taquicardia"] : v < 50 ? ["bradicardia"] : []),
  },
  {
    regra: new RegExp(`\\b(?:fr|frequencia respiratoria)${sep}${num}`, "g"),
    ler: (v) => (v > 22 ? ["taquipneia"] : v < 10 ? ["bradipneia"] : []),
  },
  {
    regra: new RegExp(
      `\\b(?:sat|sato2|spo2|saturacao|saturando|satura)${sep}(?:o2\\s*)?${num}`,
      "g",
    ),
    ler: (v) => (v < 92 ? ["hipoxemia"] : []),
  },
  {
    regra: new RegExp(
      `\\b(?:tax|temp|temperatura|febre|t)${sep}(3\\d(?:[.,]\\d)?|4[0-2](?:[.,]\\d)?)`,
      "g",
    ),
    ler: (v) => (v >= 37.8 ? ["febre"] : v < 35.1 ? ["hipotermia"] : []),
  },
  {
    regra: new RegExp(`\\b(?:hgt|dextro|glicemia(?: capilar)?|glicose|gc|dx)${sep}${num}`, "g"),
    ler: (v) => (v < 70 ? ["hipoglicemia"] : v >= 200 ? ["hiperglicemia"] : []),
  },
  {
    regra: new RegExp(`\\b(?:glasgow|ecg de coma|gcs)${sep}${num}`, "g"),
    ler: (v) => (v <= 13 ? ["rebaixamento"] : []),
  },
  {
    regra: new RegExp(`\\b(?:potassio|k)${sep}${num}`, "g"),
    ler: (v) => (v > 5.5 && v < 12 ? ["hipercalemia"] : v < 3.5 && v > 1 ? ["hipocalemia"] : []),
  },
  {
    regra: new RegExp(`\\b(?:sodio|na)${sep}(1\\d\\d)`, "g"),
    ler: (v) => (v < 135 ? ["hiponatremia"] : v > 147 ? ["hipernatremia"] : []),
  },
  {
    regra: new RegExp(`\\b(?:ph)${sep}${num}`, "g"),
    ler: (v) => (v < 7.35 && v > 6 ? ["acidose"] : []),
  },
  {
    regra: new RegExp(`\\b(?:hb|hemoglobina)${sep}${num}`, "g"),
    ler: (v) => (v < 11 ? ["anemia"] : []),
  },
  {
    regra: new RegExp(`\\b(?:lactato)${sep}${num}`, "g"),
    ler: (v) => (v > 2 && v < 30 ? ["lactato_alto"] : []),
  },
  {
    regra: new RegExp(`\\b(?:creatinina|cr)${sep}${num}`, "g"),
    ler: (v) => (v > 1.4 && v < 30 ? ["creatinina_alta"] : []),
  },
  {
    regra:
      /\b(?:leuco|leucocitos|leucograma)\s*(?:de|em|:|=)?\s*(\d{1,3})(?:[.\s]?\d00|\s*mil|k)\b/g,
    ler: (v) => (v >= 12 ? ["leucocitose"] : v <= 2 ? ["neutropenia"] : []),
  },
  {
    regra: /\b(?:tgo|tgp|ast|alt)\s*(?:de|em|:|=)?\s*(\d{2,5})\b/g,
    ler: (v) => (v > 120 ? ["transaminases_altas"] : []),
  },
  {
    regra: /\b(?:plaquetas?)\s*(?:de|em|:|=)?\s*(\d{1,3})(?:[.\s]?000|\s*mil)?\b/g,
    ler: (v) => (v < 150 ? ["plaquetopenia"] : []),
  },
  {
    regra: /\b(?:neutrofilos)\s*(?:de|em|:|=)?\s*(\d{1,5})\b/g,
    ler: (v) => (v < 1000 ? ["neutropenia"] : []),
  },
];

function lerIdade(t: string): number | null {
  const anos =
    /\b(\d{1,3})\s*(?:anos|a)\b(?!\s*(?:de|com)\s*(?:evolucao|diagnostico|tabagismo|has|dm))/.exec(
      t,
    );
  if (anos && !/\bha\s*$/.test(t.slice(0, anos.index))) {
    const v = Number(anos[1]);
    return v > 0 && v < 116 ? v : null;
  }
  return null;
}

export function ler(texto: string): Leitura {
  let t = preparar(texto);
  const tem = new Set<string>();
  const naoTem = new Set<string>();

  const idade = lerIdade(t);
  if (idade !== null) {
    if (idade >= 60) tem.add("idoso");
    if (idade < 14) tem.add("crianca");
  } else if (/\b\d{1,2}\s*meses de idade|\blactente\b/.test(t)) tem.add("crianca");
  const bebe = /\b(\d{1,2})\s*(?:m|meses)\b/.exec(t);
  const curto = /\b(\d{1,3})\s*(?:anos|a)?\s*,?\s*(masc|fem|m|f)\b/.exec(t);
  if (bebe && Number(bebe[1]) < 24 && /\b(bebe|crianca|lactente|rn|menin|mama|mae)/.test(t))
    tem.add("crianca");
  else if (curto) tem.add(curto[2].startsWith("m") ? "homem" : "mulher");

  // Medida normal conta como achado negado: "PA 120x80" afasta hipotensão.
  const NORMAIS: Record<number, string[]> = {
    0: ["hipotensao", "hipertensao_grave"],
    1: ["taquicardia", "bradicardia"],
    2: ["taquipneia", "bradipneia"],
    3: ["hipoxemia"],
    4: ["febre", "hipotermia"],
    5: ["hipoglicemia", "hiperglicemia"],
    6: ["rebaixamento"],
  };
  const gravida = /\b(gestant|gravid|puerper|\d{2}\s*sem\b)/.test(t);
  MEDIDAS.forEach((m, i) => {
    t = t.replace(m.regra, (_, a: string, b?: string | number) => {
      const v = Number(a.replace(",", "."));
      const w = typeof b === "string" ? Number(b.replace(",", ".")) : 0;
      const ids = m.ler(v, w, gravida);
      ids.forEach((id) => id !== "_limite" && tem.add(id));
      if (ids.length === 0) NORMAIS[i]?.forEach((id) => naoTem.add(id));
      return " @ ";
    });
  });

  // Evento de semanas atrás não é sintoma de agora.
  const antigo =
    "\\s*(?:(?:ha|faz|tem)\\s*\\d*\\s*semanas?|(?:semanas?|mes) (?:atras|passad[oa])|\\d+ semanas atras)";
  t = t.replace(
    new RegExp(
      `\\b(?:diarreia|caganeira|desarranjo|gripe|gripad[oa]|virose|resfriado|vomitos?)${antigo}`,
      "g",
    ),
    () => {
      tem.add("infeccao_recente");
      return " , ";
    },
  );
  t = t.replace(new RegExp(`\\b(?:bateu a? ?cabeca|queda|caiu)${antigo}`, "g"), " , ");

  const originais = palavras(t);
  const ps = originais.map(corrigir);

  // Alcance da negação, palavra por palavra.
  const negada: number[] = ps.map(() => -1);
  let ativo = -1;
  let lista = false;
  for (let i = 0; i < ps.length; i++) {
    const p = ps[i];
    if (NEGA.has(p) && !VERBO_APOS_NAO.test(ps[i + 1] ?? "")) {
      ativo = i;
      lista = NEGA_LISTA.has(p);
      if (/^(tem|teve|apresent\w*|refer\w*|ha|relat\w*)$/.test(ps[i + 1] ?? "")) i++;
      continue;
    }
    if (ativo < 0) continue;
    if (p === "." || p === "@" || FIM_NEGA.test(p)) ativo = -1;
    else if (p === "," && !segueNegando(ps, i, lista)) ativo = -1;
    if (ativo >= 0) negada[i] = ativo;
  }

  const usada = new Set<number>();
  for (let i = 0; i < ps.length; i++) {
    for (const termo of candidatos(ps[i])) {
      const pos = [i];
      for (let k = 1; k < termo.partes.length; k++) {
        let achou = -1;
        for (let j = pos[k - 1] + 1; j <= pos[k - 1] + 3 && j < ps.length; j++) {
          if (ps[j] === "." || ps[j] === "," || ps[j] === "@") break;
          if (bate(termo.partes[k], ps[j])) {
            achou = j;
            break;
          }
          if (NEGA.has(ps[j])) break;
        }
        if (achou < 0) break;
        pos.push(achou);
      }
      if (pos.length < termo.partes.length) continue;
      pos.forEach((x) => usada.add(x));
      const fim = pos[pos.length - 1];
      const depois = /^(ausente|ausentes|negativ\w*)$/.test(ps[fim + 1] ?? "");
      if ((negada[i] >= 0 && !termo.nega) || depois) naoTem.add(termo.id);
      else tem.add(termo.id);
    }
  }
  tem.forEach((id) => naoTem.delete(id));

  const naoLidas = [
    ...new Set(
      originais.filter(
        (p, i) =>
          !usada.has(i) &&
          p.length >= 5 &&
          !/\d/.test(p) &&
          !COMUNS.test(p) &&
          !NEGA.has(p) &&
          !FIM_NEGA.test(p),
      ),
    ),
  ].slice(0, 6);

  return { tem: [...tem], naoTem: [...naoTem], idade, naoLidas };
}
