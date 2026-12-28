import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import test from "node:test";
import { fileURLToPath } from "node:url";

// O catálogo importa sem extensão; o Node puro precisa dela.
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith(".") && ctx.parentURL) {
      const url = new URL(spec + ".ts", ctx.parentURL);
      if (existsSync(fileURLToPath(url))) return next(url.href, ctx);
    }
    return next(spec, ctx);
  },
  load(url, ctx, next) {
    if (url.endsWith(".json")) {
      const dados = readFileSync(fileURLToPath(url), "utf8");
      return { format: "module", shortCircuit: true, source: `export default ${dados}` };
    }
    return next(url, ctx);
  },
});

const { fichas } = await import("../data/catalog.ts");
const { criarMotor, buscarNome, TODOS_ACHADOS } = await import("./motor.ts");
const { ler } = await import("./ler.ts");
const ler_json = (nome: string) => JSON.parse(readFileSync(new URL(nome, import.meta.url), "utf8"));
const perfis = ler_json("./perfis.json");
const textos = ler_json("./textos.json");
const semFicha = ler_json("./sem-ficha.json");
const casos: { prova: number; q: string; e: string[] }[] = ler_json("./casos.json");

const investigar = criarMotor(fichas);
const ids = new Set(fichas.map((f) => f.id));
const achados = new Set(TODOS_ACHADOS.map((a) => a.id));
const nomes = (q: string) => {
  const r = investigar(q);
  return [...r.perigosas, ...r.outras].sort((a, b) => b.nota - a.nota).map((h) => h.ficha.id);
};

test("todo id de ficha e de achado usado pelo motor existe", () => {
  assert.equal(achados.size, TODOS_ACHADOS.length, "achado repetido");
  for (const [id, p] of Object.entries<any>(perfis)) {
    assert.ok(ids.has(id), id);
    for (const a of [...Object.keys(p.achados), ...p.contra])
      assert.ok(achados.has(a), `${id}: ${a}`);
    for (const d of p.diferenciais) assert.ok(ids.has(d), `${id}: ${d}`);
  }
  for (const id of Object.keys(textos)) assert.ok(ids.has(id), id);
  for (const d of semFicha)
    for (const e of d.exige) for (const a of e.split("|")) assert.ok(achados.has(a), a);
});

test("texto com fonte: toda doença cita endereço aberto e nenhum texto traz dose", () => {
  for (const [id, t] of Object.entries<any>(textos)) {
    assert.ok(t.fontes.length > 0, id);
    for (const f of t.fontes) assert.match(f.url, /^https:\/\//, id);
    const corpo = JSON.stringify({ ...t, fontes: [] });
    assert.doesNotMatch(corpo, /\d\s?mg\/kg|\d\s?mg (?:EV|IV|VO|IM)/i, id);
  }
});

test("lê negação, erro de digitação, sinal vital e lado", () => {
  const a = ler("nega febre, tosse ou dispneia. Refere dor lombar");
  assert.deepEqual(a.naoTem.sort(), ["dispneia", "febre", "tosse"]);
  assert.ok(ler("dispineia ha 2 dias").tem.includes("dispneia"));
  assert.ok(ler("DOR NO PEITO E SEM FEBRE").naoTem.includes("febre"));
  assert.ok(ler("não consegue respirar").tem.includes("dispneia"));
  assert.ok(ler("PA 80x40, FC 130, sat 85%").tem.includes("hipotensao"));
  assert.ok(ler("PA 120x80").naoTem.includes("hipotensao"));
  assert.ok(ler("gestante 34 semanas PA 170x110").tem.includes("hipertensao_grave"));
  assert.ok(ler("braço E fraco").tem.includes("deficit_focal"));
  const b = ler("nega dor no peito, suada, ecg com supra de V1 a V4");
  assert.ok(
    b.naoTem.includes("dor_toracica") && b.tem.includes("supra_st") && b.tem.includes("sudorese"),
  );
});

test("acento e maiúscula não mudam a busca por nome", () => {
  assert.equal(buscarNome(fichas, "convulsao").length > 0 || nomes("convulsao").length > 0, true);
  assert.deepEqual(
    buscarNome(fichas, "SEPSE").map((f) => f.id),
    buscarNome(fichas, "sepse").map((f) => f.id),
  );
  assert.equal(buscarNome(fichas, "apendicite")[0].id, "apendicite");
});

test("não inventa hipótese quando não há quadro", () => {
  for (const q of [
    "",
    "asdf qwer",
    "unha encravada há 1 semana",
    "nega febre, nega dor, nega dispneia",
  ]) {
    assert.equal(investigar(q).situacao, "vazio", q);
  }
  assert.equal(investigar("dor no peito").situacao, "um-achado");
  assert.equal(investigar("mal estar desde ontem").situacao, "um-achado");
});

test("infarto sem dor no idoso e no diabético não some", () => {
  const n = nomes(
    "mulher 78 anos diabética, falta de ar, suor frio, epigastralgia, sem dor no peito",
  );
  assert.ok(
    n.slice(0, 2).some((x) => ["iam", "sca-sem-supra"].includes(x)),
    n.join(),
  );
});

test("lembra da doença grave que não tem ficha", () => {
  const sf = (q: string) =>
    investigar(q)
      .semFicha.map((d) => d.nome)
      .join();
  assert.match(sf("dor súbita no testículo, vomitou, 14 anos"), /Torção/);
  assert.match(sf("escorpião picou a mão da criança, vomitando"), /escorpião/);
  assert.equal(sf("dor de garganta e febre"), "");
});

test("eclâmpsia não aparece em homem, nem próstata em mulher", () => {
  assert.ok(!nomes("homem 30 anos convulsão, PA 190x120, cefaleia").includes("eclampsia"));
  assert.ok(!nomes("mulher febre, disúria, dor perineal").includes("prostatite-aguda-cronica"));
});

test("casos de plantão: 1ª hipótese e 3 primeiras não pioram", () => {
  let certo1 = 0;
  let certo3 = 0;
  const com = casos.filter((c) => c.e.length > 0);
  for (const c of com) {
    const pos = nomes(c.q).findIndex((id) => c.e.includes(id));
    if (pos === 0) certo1++;
    if (pos >= 0 && pos < 3) certo3++;
  }
  console.log(`casos ${com.length} · em 1º ${certo1} · entre os 3 ${certo3}`);
  assert.ok(certo1 / com.length >= 0.92, `1º: ${certo1}/${com.length}`);
  assert.ok(certo3 / com.length >= 0.97, `3: ${certo3}/${com.length}`);
});
