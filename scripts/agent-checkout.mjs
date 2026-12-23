#!/usr/bin/env node
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const file = path.join(root, "agents/checkout.json");

function read() {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function write(data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
}

function arg(name) {
  const i = process.argv.indexOf(name);
  if (i === -1 || !process.argv[i + 1]) {
    console.error("Falta " + name);
    process.exit(1);
  }
  return process.argv[i + 1];
}

function worktrees() {
  const out = execSync("git worktree list --porcelain", { encoding: "utf8" });
  return out
    .split("\n")
    .filter((line) => line.startsWith("worktree "))
    .map((line) => line.slice("worktree ".length));
}

const cmd = process.argv[2];

if (!cmd || cmd === "status") {
  const data = read();
  console.log(
    JSON.stringify(
      {
        status: data.status,
        worktree: data.worktree,
        agente: data.agente,
        branch: data.branch,
        parou_em: data.parou_em,
      },
      null,
      2,
    ),
  );
  process.exit(0);
}

if (cmd === "instalar") {
  const hook = path.join(root, ".git/hooks/pre-commit");
  fs.mkdirSync(path.dirname(hook), { recursive: true });
  fs.copyFileSync(path.join(root, "agents/hooks/pre-commit"), hook);
  fs.chmodSync(hook, 0o755);
  console.log("Hook instalado em .git/hooks/pre-commit");
  process.exit(0);
}

if (cmd === "declarar") {
  const agente = arg("--agente");
  const worktree = arg("--worktree");
  const data = read();
  const ativos = worktrees();
  if (ativos.length > 1) {
    console.error("Recusado. Há mais de um worktree git. Rode limpar. " + ativos.join(" | "));
    process.exit(1);
  }
  if (data.status === "aberto") {
    if (data.worktree === worktree && data.agente === agente) {
      console.log("Já está neste worktree. Permaneça nele.");
      process.exit(0);
    }
    console.error(
      "Recusado. Worktree aberto: " + data.worktree + " por " + data.agente + ". Não abra outro.",
    );
    process.exit(1);
  }
  data.status = "aberto";
  data.worktree = worktree;
  data.agente = agente;
  data.branch = execSync("git branch --show-current", { encoding: "utf8" }).trim();
  data.desde = new Date().toISOString();
  write(data);
  console.log("Declarado. Fique só em " + worktree + ".");
  process.exit(0);
}

if (cmd === "parar") {
  const nota = arg("--nota");
  const data = read();
  if (data.status !== "aberto") {
    console.error("Nada aberto para parar.");
    process.exit(1);
  }
  data.parou_em = {
    ...data.parou_em,
    nota,
    em: new Date().toISOString(),
    agente: data.agente,
    worktree: data.worktree,
  };
  write(data);
  console.log("Parada registrada. O worktree continua seu até o limpar.");
  process.exit(0);
}

if (cmd === "limpar") {
  const data = read();
  if (data.status !== "aberto") {
    console.error("Nada aberto para limpar.");
    process.exit(1);
  }
  const ativos = worktrees();
  const principal = ativos[0];
  for (const extra of ativos.slice(1)) {
    execSync("git worktree remove --force " + JSON.stringify(extra), { stdio: "inherit" });
  }
  data.historico.push({
    agente: data.agente,
    worktree: data.worktree,
    branch: data.branch,
    desde: data.desde,
    ate: new Date().toISOString(),
    parou_em: data.parou_em,
  });
  data.status = "livre";
  data.worktree = null;
  data.agente = null;
  data.branch = null;
  data.desde = null;
  write(data);
  console.log("Livre. Worktree único: " + principal);
  process.exit(0);
}

if (cmd === "verificar") {
  const ativos = worktrees();
  if (ativos.length > 1) {
    console.error("Commit recusado: mais de um worktree. " + ativos.join(" | "));
    process.exit(1);
  }
  const data = read();
  if (data.status === "aberto" && data.worktree && data.agente) process.exit(0);
  if (data.status === "livre") {
    const staged = execSync("git diff --cached --name-only", { encoding: "utf8" })
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    if (staged.length === 1 && staged[0] === "agents/checkout.json") process.exit(0);
    console.error(
      "Commit recusado. Declare um worktree: node scripts/agent-checkout.mjs declarar --agente SEU --worktree principal",
    );
    process.exit(1);
  }
  console.error("checkout.json sem status reconhecido.");
  process.exit(1);
}

console.error("Comando: status | instalar | declarar | parar | limpar | verificar");
process.exit(1);
