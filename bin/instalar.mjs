#!/usr/bin/env node
// Instala o kit de sites na pasta onde o comando roda (escopo do projeto):
//   skills  -> ./.claude/skills/<nome>/
//   agentes -> ./.claude/agents/<nome>.md   (os quatro ajudantes do Impeccable)
// Regras: skill igual à do kit é pulada; skill diferente é trocada inteira, e a cópia
// anterior vai para ./.claude/kit-sites-backup/<data>/ antes. Nenhum outro arquivo da
// pasta é lido, alterado ou apagado. Só usa o Node, sem dependências.
import { createHash } from "node:crypto";
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const versao = JSON.parse(readFileSync(join(raiz, "package.json"), "utf8")).version;
const pasta = process.cwd();
const IGNORAR = new Set([".DS_Store", "Thumbs.db", "desktop.ini"]);

// Rodar na pasta pessoal instalaria as skills para todos os projetos e misturaria com outras.
if (pasta === homedir()) {
  console.error("\nVocê está na sua pasta pessoal, não na pasta do site.");
  console.error("Entre na pasta do projeto e rode de novo. Exemplo:\n");
  console.error("   cd ~/Desktop/meu-site");
  console.error("   npx -y github:AosJunior/kit-sites\n");
  process.exit(1);
}

function arquivos(dir) {
  const lista = [];
  (function andar(d) {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      if (IGNORAR.has(e.name)) continue;
      const p = join(d, e.name);
      if (e.isDirectory()) andar(p);
      else lista.push(p);
    }
  })(dir);
  return lista.sort();
}

// Impressão digital do conteúdo: caminhos + bytes. Igual = mesma versão, sem mexer.
function digital(caminho) {
  const h = createHash("sha256");
  const lista = statSync(caminho).isDirectory() ? arquivos(caminho) : [caminho];
  for (const f of lista) {
    h.update(relative(caminho, f) + "\0");
    h.update(readFileSync(f));
    h.update("\0");
  }
  return h.digest("hex");
}

let backup = null;
function guardar(alvo, tipo) {
  if (!backup) {
    const agora = new Date();
    const d = (n) => String(n).padStart(2, "0");
    const carimbo = `${agora.getFullYear()}${d(agora.getMonth() + 1)}${d(agora.getDate())}-${d(agora.getHours())}${d(agora.getMinutes())}${d(agora.getSeconds())}`;
    backup = join(pasta, ".claude", "kit-sites-backup", carimbo);
  }
  const destino = join(backup, tipo);
  mkdirSync(destino, { recursive: true });
  renameSync(alvo, join(destino, alvo.split(/[\\/]/).pop()));
}

function instalar(origem, alvo, tipo) {
  if (!existsSync(alvo)) {
    cpSync(origem, alvo, { recursive: true });
    return "nova";
  }
  if (digital(origem) === digital(alvo)) return "igual";
  guardar(alvo, tipo);
  cpSync(origem, alvo, { recursive: true });
  return "atualizada";
}

const resultado = { nova: [], igual: [], atualizada: [] };

const skillsOrigem = join(raiz, "skills");
const skillsDestino = join(pasta, ".claude", "skills");
mkdirSync(skillsDestino, { recursive: true });
const skills = readdirSync(skillsOrigem, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();
for (const nome of skills) {
  resultado[instalar(join(skillsOrigem, nome), join(skillsDestino, nome), "skills")].push(`/${nome}`);
}

// O motor do Impeccable é um script de terminal: garante que continue executável.
const motor = join(skillsDestino, "impeccable", "scripts", "impeccable");
if (existsSync(motor) && process.platform !== "win32") chmodSync(motor, 0o755);

const agentesOrigem = join(raiz, "agents");
const agentesDestino = join(pasta, ".claude", "agents");
mkdirSync(agentesDestino, { recursive: true });
for (const nome of readdirSync(agentesOrigem).filter((n) => n.endsWith(".md")).sort()) {
  resultado[instalar(join(agentesOrigem, nome), join(agentesDestino, nome), "agents")].push(`ajudante ${nome.replace(/\.md$/, "")}`);
}

console.log(`\nKit de sites ${versao}, instalado em:`);
console.log(`   ${join(pasta, ".claude")}`);
if (resultado.nova.length) {
  console.log(`\nInstalado agora (${resultado.nova.length}):`);
  for (const n of resultado.nova) console.log(`   ${n}`);
}
if (resultado.atualizada.length) {
  console.log(`\nAtualizado para a versão nova (${resultado.atualizada.length}):`);
  for (const n of resultado.atualizada) console.log(`   ${n}`);
  console.log(`\nA versão anterior dessas pastas foi guardada em:`);
  console.log(`   ${backup}`);
  console.log("Se você tinha mudado algo dentro delas, está lá.");
}
if (resultado.igual.length) {
  console.log(`\nJá estava em dia, nada mudou (${resultado.igual.length}).`);
}
console.log("\nSeus arquivos do site não foram tocados.");
console.log("Para atualizar o kit no futuro, rode este mesmo comando nesta pasta.\n");
console.log("Próximo passo: Abra o Claude Code nesta pasta e digite /criar-site\n");
