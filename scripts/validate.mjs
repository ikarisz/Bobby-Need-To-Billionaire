#!/usr/bin/env node
/**
 * validate.mjs — Bob measures things before he claims them.
 *
 * Checks the whole plugin:
 *   · every manifest is valid JSON and agrees on the version
 *   · every SKILL.md has frontmatter whose `name` matches its folder
 *   · every description is present and under the 1024-char budget
 *   · every relative markdown link resolves to a real file
 *   · every shipped tool actually runs
 *
 *   node scripts/validate.mjs
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, basename, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const ok = (m) => console.log("  \x1b[32m✓\x1b[0m " + m);
const fail = (m) => { problems.push(m); console.log("  \x1b[31m✗\x1b[0m " + m); };

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  if (e.name === "node_modules" || e.name === ".git") return [];
  const p = join(d, e.name);
  return e.isDirectory() ? walk(p) : [p];
});

console.log("\n\x1b[1mfounder · validate\x1b[0m\n");

// 1 — manifests
const versions = new Set();
for (const rel of [".claude-plugin/plugin.json", ".claude-plugin/marketplace.json", ".codex-plugin/plugin.json"]) {
  try {
    const j = JSON.parse(readFileSync(join(root, rel), "utf8"));
    const v = j.version ?? j.metadata?.version;
    if (!v) fail(rel + " has no version");
    else { versions.add(v); ok(rel + "  v" + v); }
  } catch (e) { fail(rel + " — " + e.message); }
}
if (versions.size > 1) fail("manifests disagree on version: " + [...versions].join(", "));

// 2 — skills
const files = walk(root);
const skills = files.filter((f) => basename(f) === "SKILL.md");
if (skills.length === 0) fail("no SKILL.md files found");
for (const f of skills) {
  const rel = relative(root, f).replace(/\\/g, "/");
  const text = readFileSync(f, "utf8");
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) { fail(rel + " — no frontmatter"); continue; }
  const name = (fm[1].match(/^name:\s*(.+)$/m) || [])[1]?.trim();
  const desc = (fm[1].match(/^description:\s*([\s\S]+?)(?=\r?\n\w+:|$)/m) || [])[1]?.trim() ?? "";
  const dir = basename(dirname(f));
  if (name !== dir) fail(rel + ` — frontmatter name "${name}" ≠ folder "${dir}"`);
  else if (!desc) fail(rel + " — empty description (the skill will never trigger)");
  else if (desc.length > 1024) fail(rel + ` — description ${desc.length} chars, over the 1024 budget`);
  else ok(dir.padEnd(18) + " description " + desc.length + " chars");
}

// 3 — relative links
let links = 0, broken = 0;
for (const f of files.filter((f) => f.endsWith(".md"))) {
  for (const m of readFileSync(f, "utf8").matchAll(/\]\(((?!https?:|mailto:)[^)#\s]+?)\)/g)) {
    links++;
    if (!existsSync(resolve(dirname(f), m[1]))) {
      broken++;
      fail("broken link in " + relative(root, f).replace(/\\/g, "/") + " → " + m[1]);
    }
  }
}
if (!broken) ok(links + " relative links resolve");

// 4 — the tools actually run
const runs = [
  ["skills/market-gate/tools/market-gate.mjs", ["--buyers", "900000", "--price", "30000", "--share", "0.05"], "PASS"],
  ["skills/market-gate/tools/market-gate.mjs", ["--buyers", "9400", "--price", "24000", "--share", "0.15"], "FAIL"],
];
for (const [tool, args, expect] of runs) {
  try {
    const out = execFileSync(process.execPath, [join(root, tool), ...args], { encoding: "utf8" });
    if (out.includes(expect)) ok(basename(tool) + " " + args.join(" ") + " → " + expect);
    else fail(basename(tool) + " did not report " + expect);
  } catch (e) { fail(basename(tool) + " crashed — " + e.message); }
}
try {
  const out = execFileSync(process.execPath, [join(root, "skills/take-over/tools/takeover-audit.mjs"), "--path", root, "--json"], { encoding: "utf8" });
  const j = JSON.parse(out);
  // this repo is documentation: a scanner that "finds" a payment stack here is lying
  if (j.payments.length || j.framework.length) fail("takeover-audit.mjs false-positives on a docs-only repo: " + JSON.stringify({ payments: j.payments, framework: j.framework }));
  else ok("takeover-audit.mjs --json  clean on a docs-only repo (no prose false positives)");
} catch (e) { fail("takeover-audit.mjs — " + e.message); }

for (const tool of ["skills/founder/tools/scaffold-venture.mjs", "skills/bob-brain/tools/scaffold-bob-brain.mjs"]) {
  try {
    execFileSync(process.execPath, ["--check", join(root, tool)], { encoding: "utf8" });
    ok(basename(tool) + " parses");
  } catch (e) { fail(basename(tool) + " — " + e.message); }
}

console.log("");
if (problems.length) {
  console.log(`\x1b[31m  ${problems.length} problem${problems.length > 1 ? "s" : ""}. Fix them before claiming it works.\x1b[0m\n`);
  process.exit(1);
}
console.log("\x1b[32m  All checks pass. Measured, not imagined.\x1b[0m\n");
