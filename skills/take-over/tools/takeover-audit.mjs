#!/usr/bin/env node
/**
 * takeover-audit.mjs — the mechanical half of a takeover audit.
 *
 * Reads an existing project and reports what actually exists, what stands between
 * it and legally taking money, and where the effort went. The repo is the honest
 * version of the story; this prints it.
 *
 *   node takeover-audit.mjs            # audit the current directory
 *   node takeover-audit.mjs --path ../my-app --json
 *
 * Flags: --path <dir>  --json  --max-files <n>
 *
 * No dependencies. Reads only; writes nothing.
 */
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, extname, relative, resolve, basename } from "node:path";
import { execFileSync } from "node:child_process";

function arg(flag, fallback) {
  const i = process.argv.indexOf(flag);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}
const root = resolve(arg("--path", process.cwd()));
const asJson = process.argv.includes("--json");
const MAX_FILES = Number(arg("--max-files", 4000));

const SKIP_DIRS = new Set([
  "node_modules", ".git", "dist", "build", ".next", "out", "vendor", "target",
  ".venv", "venv", "__pycache__", ".cache", "coverage", ".turbo", ".svelte-kit",
  "Pods", ".gradle", "bin", "obj", ".terraform", "Bob-brain", "venture",
]);
const CODE_EXT = new Set([
  ".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".py", ".go", ".rs", ".rb",
  ".php", ".java", ".kt", ".swift", ".cs", ".vue", ".svelte", ".astro", ".sql",
  ".css", ".scss", ".html",
]);

// ── walk ──────────────────────────────────────────────────────────────────────
const files = [];
let truncated = false;
(function walk(dir) {
  if (truncated) return;
  let entries;
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (truncated) return;
    if (e.name.startsWith(".") && e.name !== ".github") continue;
    if (SKIP_DIRS.has(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else {
      files.push(p);
      if (files.length >= MAX_FILES) { truncated = true; return; }
    }
  }
})(root);

const rel = (p) => relative(root, p).replace(/\\/g, "/");
const has = (re) => files.some((f) => re.test(rel(f)));
const sizeOf = (p) => { try { return statSync(p).size; } catch { return 0; } };

// ── code volume ───────────────────────────────────────────────────────────────
let loc = 0, codeFiles = 0;
const byExt = {};
for (const f of files) {
  const ext = extname(f).toLowerCase();
  if (!CODE_EXT.has(ext)) continue;
  if (sizeOf(f) > 512 * 1024) continue;
  let lines = 0;
  try { lines = readFileSync(f, "utf8").split("\n").length; } catch { continue; }
  loc += lines; codeFiles++;
  byExt[ext] = (byExt[ext] || 0) + lines;
}

// ── manifests ─────────────────────────────────────────────────────────────────
let manifest = null, deps = {}, projectName = basename(root);
const pkgPath = join(root, "package.json");
if (existsSync(pkgPath)) {
  try {
    const j = JSON.parse(readFileSync(pkgPath, "utf8"));
    manifest = "package.json";
    projectName = j.name || projectName;
    deps = { ...(j.dependencies || {}), ...(j.devDependencies || {}) };
  } catch { /* a malformed package.json is itself a finding, but not fatal here */ }
}
const otherManifests = ["requirements.txt", "pyproject.toml", "go.mod", "Cargo.toml", "Gemfile", "composer.json"]
  .filter((m) => existsSync(join(root, m)));

// ── signal detection ──────────────────────────────────────────────────────────
// Signals come from CODE, never from prose. A README that name-drops Stripe is not
// a payment integration — the most common way an automated audit lies to a founder.
const sample = files.filter((f) => CODE_EXT.has(extname(f).toLowerCase()) && sizeOf(f) < 256 * 1024).slice(0, 800);
const IMPORT_RE = /from\s+['"]([^'"\n]+)['"]|require\(\s*['"]([^'"\n]+)['"]\s*\)|^\s*import\s+([A-Za-z0-9_.]+)|^\s*from\s+([A-Za-z0-9_.]+)\s+import/gm;
const ENV_RE = /\b([A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+)\b/g;

// Comments are prose too — a TODO saying "add Stripe one day" is not an integration.
const stripComments = (s) => s
  .replace(/\/\*[\s\S]*?\*\//g, " ")
  .replace(/(^|[^:])\/\/.*$/gm, "$1")
  .replace(/^\s*#.*$/gm, "");

let blob = "";                 // lowercased source, for TODO counting only
const imports = new Set();     // modules actually imported
const envs = new Set();        // uppercase config tokens naming a real vendor
for (const f of sample) {
  let src;
  try { src = readFileSync(f, "utf8"); } catch { continue; }
  blob += src.toLowerCase();
  const code = stripComments(src);
  for (const m of code.matchAll(IMPORT_RE)) {
    const mod = m[1] || m[2] || m[3] || m[4];
    if (mod) imports.add(mod.toLowerCase());
  }
  for (const m of code.matchAll(ENV_RE)) envs.add(m[1].toLowerCase());
}
let manifestBlob = "";         // non-JS manifests are declarations → code-level evidence
for (const m of otherManifests) {
  try { manifestBlob += readFileSync(join(root, m), "utf8").toLowerCase(); } catch { /* skip */ }
}

const declared = [
  Object.keys(deps).join(" ").toLowerCase(),
  [...imports].join(" "),
  [...envs].join(" "),
  manifestBlob,
].join(" ");
const signal = (words) => words.some((w) => declared.includes(w));

const detect = {
  framework: [
    ["Next.js", ["next"]], ["React", ["react"]], ["Vue", ["vue"]], ["Svelte", ["svelte"]],
    ["Astro", ["astro"]], ["Django", ["django"]], ["FastAPI", ["fastapi"]], ["Flask", ["flask"]],
    ["Rails", ["rails"]], ["Laravel", ["laravel"]], ["Express", ["express"]], ["Hono", ["hono"]],
  ],
  payments: [
    ["Stripe", ["stripe"]], ["Paddle", ["paddle"]], ["LemonSqueezy", ["lemonsqueezy", "lemon-squeezy"]],
    ["Omise", ["omise"]], ["PromptPay", ["promptpay"]], ["PayPal", ["paypal"]],
    ["2C2P", ["2c2p"]], ["RevenueCat", ["revenuecat"]],
  ],
  auth: [
    ["NextAuth", ["next-auth", "authjs"]], ["Clerk", ["clerk"]], ["Supabase Auth", ["supabase"]],
    ["Firebase Auth", ["firebase"]], ["Auth0", ["auth0"]], ["Lucia", ["lucia"]], ["Passport", ["passport"]],
  ],
  database: [
    ["Prisma", ["prisma"]], ["Drizzle", ["drizzle"]], ["Mongoose/MongoDB", ["mongoose", "mongodb"]],
    ["Supabase", ["supabase"]], ["SQLite", ["sqlite", "better-sqlite3"]], ["Postgres", ["postgres", "node-postgres"]],
    ["Cloudflare D1", ["@cloudflare/d1", "wrangler"]],
  ],
  analytics: [
    ["PostHog", ["posthog"]], ["Plausible", ["plausible"]], ["Google Analytics", ["gtag", "google-analytics", "ga4"]],
    ["Umami", ["umami"]], ["Vercel Analytics", ["@vercel/analytics"]], ["Mixpanel", ["mixpanel"]],
  ],
  email: [["Resend", ["resend"]], ["SendGrid", ["sendgrid"]], ["Nodemailer", ["nodemailer"]], ["Postmark", ["postmark"]]],
  ai: [["OpenAI", ["openai"]], ["Anthropic", ["anthropic"]], ["Gemini", ["generativeai", "@google/genai"]], ["Ollama", ["ollama"]]],
};
const found = {};
for (const [k, list] of Object.entries(detect)) {
  found[k] = list.filter(([, words]) => signal(words)).map(([name]) => name);
}

const deploy = [
  ["Vercel", "vercel.json"], ["Netlify", "netlify.toml"], ["Docker", "Dockerfile"],
  ["Fly.io", "fly.toml"], ["Cloudflare", "wrangler.toml"], ["Cloudflare", "wrangler.jsonc"],
  ["Railway", "railway.json"], ["Render", "render.yaml"],
].filter(([, f]) => existsSync(join(root, f))).map(([n]) => n);

const hasTests = has(/(^|\/)(tests?|__tests__|spec)\//i) || has(/\.(test|spec)\.[a-z]+$/i);
const hasCI = has(/^\.github\/workflows\//);
const readmePath = ["README.md", "readme.md", "README.MD"].map((n) => join(root, n)).find((p) => existsSync(p));
const readmeLines = readmePath ? readFileSync(readmePath, "utf8").split("\n").length : 0;
const hasLicense = ["LICENSE", "LICENSE.md", "LICENCE"].some((n) => existsSync(join(root, n)));
const hasPricingPage = has(/(pricing|checkout|subscribe|upgrade|billing)/i);
const hasLanding = has(/(landing|marketing|\(marketing\))/i) || has(/^(index|page)\.(html|tsx|jsx|vue|svelte|astro)$/i);
const hasTerms = has(/(terms|privacy|refund)/i);
const todos = (blob.match(/todo|fixme|hack:/g) || []).length;

// ── git ───────────────────────────────────────────────────────────────────────
let git = null;
const g = (args) => execFileSync("git", ["-C", root, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
try {
  const commits = Number(g(["rev-list", "--count", "HEAD"]));
  const first = g(["log", "--reverse", "--format=%as", "--max-count=1"]);
  const last = g(["log", "-1", "--format=%as"]);
  const authors = g(["shortlog", "-sn", "--all", "--no-merges"]).split("\n").filter(Boolean).length;
  const spanDays = Math.max(1, Math.round((Date.parse(last) - Date.parse(first)) / 86400000));
  const idleDays = Math.max(0, Math.round((Date.now() - Date.parse(last)) / 86400000));
  const touched = g(["log", "-200", "--name-only", "--format="]).split("\n").filter(Boolean);
  const energy = {};
  for (const f of touched) {
    const top = f.includes("/") ? f.split("/")[0] : f;
    energy[top] = (energy[top] || 0) + 1;
  }
  const total = Object.values(energy).reduce((a, b) => a + b, 0) || 1;
  git = {
    commits, first, last, authors, spanDays, idleDays,
    energy: Object.entries(energy).sort((a, b) => b[1] - a[1]).slice(0, 6)
      .map(([k, v]) => [k, Math.round((v / total) * 100)]),
  };
} catch { /* not a git repo, or git unavailable — the absence is itself a finding */ }

// ── the money question ────────────────────────────────────────────────────────
const canTakeMoney = found.payments.length > 0;
const blockers = [];
if (!canTakeMoney) blockers.push("no payment integration — money physically cannot arrive");
if (!hasPricingPage) blockers.push("no pricing/checkout surface — nobody can see a price");
if (!hasLanding) blockers.push("no landing page — nothing to send a stranger to");
if (found.analytics.length === 0) blockers.push("no analytics — you cannot tell which step is broken");
if (canTakeMoney && !hasTerms) blockers.push("taking money with no terms/refund policy — processor risk");
if (found.ai.length > 0) blockers.push("AI cost per transaction — price at ≥4× measured cost or the margin is fiction");
const daysToSellable = (canTakeMoney ? 0 : 2) + (hasPricingPage ? 0 : 1) + (hasLanding ? 0 : 1) + (found.analytics.length ? 0 : 1);

const result = {
  project: projectName, path: root, manifest, otherManifests,
  loc, codeFiles, filesScanned: files.length, truncated,
  byExt: Object.entries(byExt).sort((a, b) => b[1] - a[1]).slice(0, 6),
  ...found, deploy, hasTests, hasCI, readme: Boolean(readmePath), readmeLines, hasLicense,
  hasPricingPage, hasLanding, hasTerms, todos, git, canTakeMoney, blockers, daysToSellable,
};

if (asJson) { console.log(JSON.stringify(result, null, 2)); process.exit(0); }

// ── report ────────────────────────────────────────────────────────────────────
const B = (s) => `\x1b[1m${s}\x1b[0m`;
const dim = (s) => `\x1b[2m${s}\x1b[0m`;
const red = (s) => `\x1b[31m${s}\x1b[0m`;
const grn = (s) => `\x1b[32m${s}\x1b[0m`;
const yel = (s) => `\x1b[33m${s}\x1b[0m`;
const list = (a) => (a.length ? a.join(", ") : dim("none found"));
const row = (k, v) => console.log("  " + k.padEnd(16) + v);

console.log("\n  " + B("TAKEOVER AUDIT") + "  ·  " + projectName);
console.log("  " + dim(root));
console.log("  " + dim("─".repeat(64)));

console.log("\n  " + B("WHAT EXISTS"));
row("code", `${loc.toLocaleString("en-US")} lines across ${codeFiles} files` +
  (truncated ? yel("  (scan truncated — pass --max-files)") : ""));
if (result.byExt.length) row("", dim(result.byExt.map(([e, n]) => `${e} ${n.toLocaleString("en-US")}`).join(" · ")));
row("framework", list(found.framework));
row("database", list(found.database));
row("auth", list(found.auth));
row("deploy", list(deploy));
row("tests", hasTests ? grn("yes") : dim("none"));
row("CI", hasCI ? grn("yes") : dim("none"));
row("readme", readmePath ? `${readmeLines} lines` : red("none — nobody can tell what this is"));
row("license", hasLicense ? grn("yes") : dim("none"));
if (todos) row("todo/fixme", `${todos} in the sampled source`);

if (git) {
  console.log("\n  " + B("HISTORY") + dim("   — the most honest document in the repo"));
  row("commits", `${git.commits} by ${git.authors} author${git.authors > 1 ? "s" : ""}`);
  row("alive", `${git.first} → ${git.last}  (${git.spanDays} days)`);
  row("idle", git.idleDays > 60 ? red(`${git.idleDays} days since the last commit`)
    : git.idleDays > 21 ? yel(`${git.idleDays} days`) : grn(`${git.idleDays} days`));
  row("energy", git.energy.map(([k, p]) => `${k} ${p}%`).join(" · "));
  console.log("  " + dim("".padEnd(16) + "where the last 200 commits went. does the money live there?"));
}

console.log("\n  " + B("CAN IT TAKE MONEY TODAY?"));
row("payments", found.payments.length ? grn(list(found.payments)) : red("NO — this is the finding"));
row("pricing page", hasPricingPage ? grn("yes") : red("no"));
row("landing", hasLanding ? grn("yes") : red("no"));
row("analytics", found.analytics.length ? grn(list(found.analytics)) : red("no — flying blind"));
row("email", list(found.email));
row("terms/refund", hasTerms ? grn("yes") : dim("none"));
if (found.ai.length) row("AI vendor", yel(list(found.ai)) + dim("  — measure cost per transaction before pricing"));

console.log("\n  " + B("BLOCKERS BEFORE THE FIRST BAHT"));
if (!blockers.length) console.log("  " + grn("none mechanical — the blocker is distribution, pain, price, or ceiling."));
else blockers.forEach((b, i) => console.log("  " + red(String(i + 1) + ".") + " " + b));
console.log("\n  " + "≈ " + B(daysToSellable + " day" + (daysToSellable === 1 ? "" : "s")) +
  " of work between here and a stranger being able to pay.");

console.log("\n  " + dim("─".repeat(64)));
console.log("  " + B("BOB READS THIS NEXT") + dim("  (a scanner cannot see any of it)"));
console.log("  · has money ever moved? how much, when, from whom, did it repeat?");
console.log("  · who cries if this is switched off tonight?");
console.log("  · which ONE of: no distribution · no pain · no price · no ceiling?");
console.log("  · what is the asset here worth more than the project itself?");
console.log("  " + dim("then: teardown → two-tier gate (฿1B entry, $1B path) → verdict → three doors\n"));
