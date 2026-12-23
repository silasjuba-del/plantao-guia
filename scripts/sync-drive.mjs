#!/usr/bin/env node
import fs from "node:fs";

const file = "drive/biblioteca.json";
const data = JSON.parse(fs.readFileSync(file, "utf8"));
const papeis = new Set(["plantao", "clinica", "cardio", "nefro"]);
let erro = false;

for (const fonte of data.fontes) {
  if (!fonte.file_id || !fonte.papel || !fonte.ultima_parada || !fonte.modificado) {
    console.error("Fonte incompleta: " + (fonte.id || fonte.nome));
    erro = true;
  }
  if (!papeis.has(fonte.papel)) {
    console.error("Papel fora da lista: " + fonte.papel);
    erro = true;
  }
  console.log(
    [
      fonte.papel,
      fonte.nome,
      fonte.file_id,
      fonte.modificado,
      fonte.ultima_parada,
    ].join(" | "),
  );
}

if (erro) process.exit(1);
console.log("Drive e repo alinhados no metadado. Não baixe o PDF para o git.");
console.log(data.regra);
