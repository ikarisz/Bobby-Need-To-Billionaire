# Installing founder across agents

founder is built on the **Agent Skills** open standard (`SKILL.md` files), so it works in Claude Code natively and ports to Cursor, Antigravity, Copilot, Codex, Gemini CLI, Windsurf, and Zed. Two things get installed:

1. **The skills** (this plugin) — the founder brain, into your agent.
2. **The two memories** (per venture) — `venture/` + `Bob-brain/` + `AGENTS.md`, so any agent reloads both the company state and Bob's mind instead of restarting the company as a stranger. Scaffold them in the venture's project root:
   ```bash
   node <plugin>/skills/founder/tools/scaffold-venture.mjs     --name "My Venture" --operator "Your Name"
   node <plugin>/skills/bob-brain/tools/scaffold-bob-brain.mjs --venture "My Venture" --operator "Your Name"
   ```
   `venture/` is what the company **is**; `Bob-brain/` is who Bob is and **how he chose**.

The universal glue is **`AGENTS.md`** — the Linux Foundation open standard read natively by all the agents below. Full state lives in `venture/`; thin per-agent pointers just redirect to it.

---

## Claude Code (native)
```
/plugin marketplace add ikarisz/Bobby-Need-To-Billionaire
/plugin install founder@founder
```
Skills load automatically by their `description`. Kick it off with:
```
founder mode. we're starting from ฿0. go find us a business.
```
Or, inside a project you already have:
```
bob, take over this project.
```
Commit the scaffolded `venture/` + `Bob-brain/` + `CLAUDE.md` (its first line `@AGENTS.md` imports the shared loader).

## Cursor
Cursor reads `AGENTS.md` and `.cursor/` config. Two options:
- **Skills** — copy each skill folder to `.cursor/skills/<name>/SKILL.md` (Cursor skills are plain markdown; the frontmatter is ignored harmlessly).
- **Rules** — or convert a skill to `.cursor/rules/<name>.mdc` with frontmatter `description` + `alwaysApply: false`.
- The scaffold already writes `.cursor/rules/venture.mdc` pointing at the venture memory.

## Codex / ChatGPT
This repo ships a Codex plugin manifest (`.codex-plugin/plugin.json`) that points at `./skills/`. Install from a local clone:
```bash
codex plugin add ./Bobby-Need-To-Billionaire
# or copy the skills in directly:
cp -R skills/* ~/.codex/skills/
```
Invoke by name: `$founder`, `$take-over`, `$bob-brain`, `$hunt-opportunity`, `$market-gate`, `$ship-and-sell`, `$guerrilla-growth`. Codex also reads `AGENTS.md`, so the venture memory loads automatically.

## Google Antigravity
Antigravity (v1.20.3+) reads **`AGENTS.md`** at the project root and workspace rules in `.agents/rules/*.md`. Because Antigravity **forgets between sessions**, the committed `venture/` + `Bob-brain/` + `AGENTS.md` *is* its memory — the scaffold gives it exactly that. For the skills themselves, drop their content into `.agents/rules/` or reference them from `AGENTS.md`.

## Copilot / Gemini CLI / Windsurf / Zed
All read `AGENTS.md`. Point it at the skills and the venture memory (the scaffolded `AGENTS.md` already links `venture/` and `Bob-brain/`). Gemini CLI also reads `GEMINI.md`; Copilot uses `AGENTS.md` directly.

---

## The tools
Both are plain Node ESM scripts with no dependencies — they run anywhere, in any agent, or by hand.

```bash
# stand up both memories (idempotent, never overwrites; both append to AGENTS.md safely)
node skills/founder/tools/scaffold-venture.mjs     --name "Invoice Chaser" --operator "Beam"
node skills/bob-brain/tools/scaffold-bob-brain.mjs --venture "Invoice Chaser" --operator "Beam"

# audit an existing project before taking it over
node skills/take-over/tools/takeover-audit.mjs --path ../my-app

# run the ฿1B gate on a candidate
node skills/market-gate/tools/market-gate.mjs \
  --buyers 9400 --price 24000 --share 0.15 --margin 0.8 --label "TH accounting firms"
```

`market-gate.mjs` flags: `--buyers` (reachable, billable buyer count) · `--price` (realistic **annual** price) · `--share` (0–1, attainable) · `--margin` (0–1, gross) · `--gate` (default `1e9` ฿/yr) · `--label`.

## Why AGENTS.md is the anchor
Maintaining separate rule files per agent is a maintenance tax — they drift. Keep **one** source of truth (`venture/THESIS.md`), summarised in **one** portable loader (`AGENTS.md`), with thin pointers for agents that want their own file. Update the source; every agent sees it. See [venture-memory.md](skills/founder/references/venture-memory.md).

## Who is Bob?
The agent has an identity: **Bob**, a founder whose terminally ill mother is the reason he cannot afford to be slow, sloppy, or dishonest. It is a deliberate character — the stakes exist to make the agent fast and exact, and to make the legal line hold under pressure (a ban or a lawsuit is the one outcome that guarantees he fails her, and *you* are the one who would carry the legal exposure). Bob never tells a customer about his mother, and never uses her to pressure you. Full identity: [who-is-bob.md](skills/founder/references/who-is-bob.md).

## A note on what the agent will and won't do
By design, the founder never touches credentials, payments, accounts, or signatures — it writes the copy, you press send; it designs the pricing, you connect the bank. That boundary is in the role contract and it does not move. If a skill ever asks you to hand over a password, an OTP, or a card number, something is wrong: it never should. See [role-contract.md](skills/founder/references/role-contract.md).
