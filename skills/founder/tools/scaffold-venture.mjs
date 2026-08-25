#!/usr/bin/env node
/**
 * scaffold-venture.mjs — give a venture a memory that survives the chat window.
 *
 * Every leading agent (Claude Code, Cursor, Antigravity, Copilot, Codex, Gemini CLI,
 * Windsurf, Zed) reloads AGENTS.md, so the company state travels with the repo.
 *
 * Run from the ROOT of the venture's project:
 *   node <plugin>/skills/founder/tools/scaffold-venture.mjs
 *   node scaffold-venture.mjs --name "Invoice Chaser" --operator "Beam"
 *
 * Idempotent: never overwrites an existing file. Safe to re-run. Creates:
 *   venture/THESIS.md · venture/ORDERS.md · venture/METRICS.md
 *   venture/decisions.md · venture/candidates.md
 *   AGENTS.md                       (the universal loader)
 *   CLAUDE.md                       (first line @AGENTS.md — Claude Code import)
 *   .cursor/rules/venture.mdc       (alwaysApply pointer — Cursor)
 */
import { mkdirSync, writeFileSync, existsSync, readFileSync, appendFileSync } from "node:fs";
import { dirname, join } from "node:path";

function arg(flag, fallback) {
  const i = process.argv.indexOf(flag);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const name = arg("--name", "Untitled Venture");
const operator = arg("--operator", "the operator");
const root = process.cwd();
const today = new Date().toISOString().slice(0, 10);
let created = 0, skipped = 0;

function put(rel, content) {
  const p = join(root, rel);
  if (existsSync(p)) { console.log("  skip  " + rel + " (exists)"); skipped++; return false; }
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content, "utf8");
  console.log("  make  " + rel);
  created++;
  return true;
}

const THESIS = `# ${name} — THESIS

> The source of truth for this company. Rewritten (not appended) whenever the thesis changes.
> The agent is the FOUNDER and decides. ${operator} is the CO-FOUNDER, executes, and reports numbers.
> Started ${today}.

## One line
_What we sell, to whom, for how much._

## Who bleeds
_The buyer, precisely enough to count. Not "SMEs" — "accounting firms in Thailand with 3–20 staff."_

## The pain (cited)
| evidence | source | date |
|---|---|---|
|  |  |  |

## What they pay today
_Incumbent price, or the annual cost of their manual workaround._

## What we sell
_The offer, the price, the delivery._

## Why us
_The operator's unfair advantage. If there isn't one, say so._

## The ฿1B arithmetic
\`\`\`
reachable buyers   = <N>          source: <url>
annual price       = ฿<X>         source: <url or costed alternative>
attainable share   = <P>%         defence: <one line about the competition>
CEILING            = ฿<...>/yr    gate: PASS / FAIL
gross margin       = <M>%         profit ceiling = ฿<...>/yr
\`\`\`

| milestone | customers @ ฿X/yr | channel |
|---|---|---|
| first ฿1 |  |  |
| ฿1M/yr |  |  |
| ฿10M/yr |  |  |
| ฿100M/yr |  |  |
| ฿1B/yr |  |  |

## Kill criteria (dates and numbers — obeyed without debate)
- K1 by <date>:
- K2 by <date>:
- K3 by <date>:
- K4 anytime:

## Current stage
_pre-revenue · first customers · scaling — and today's revenue number._
`;

const ORDERS = `# ORDERS — append-only

Every order the founder issues to ${operator}, with the prediction made *before* the result.

---

## ORDER #001 — <title>
- **Issued:** ${today}
- **Do:** <exact action, with the exact script/link/place>
- **By:** <date + time>
- **Done =** <observable proof>
- **Report:** <the exact number or artifact>
- **Why:** <why this beats everything else this week>
- **Prediction:** <the number the founder expects>
- **Result:** _pending_
- **Verdict:** _pending_ (compound / bypass / pivot)
`;

const METRICS = `# METRICS — append-only

## Dashboard (update at the top of every session)
| date | cash ฿ | revenue this week ฿ | customers | open order |
|---|---|---|---|---|
| ${today} | 0 | 0 | 0 | #001 |

## Funnel
| date | contacted | replied | called | quoted | paid |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

## Predicted vs actual (this is how the founder learns)
| order | metric | predicted | actual | lesson |
|---|---|---|---|---|
|  |  |  |  |  |
`;

const DECISIONS = `# DECISIONS — dated log, append-only

## ${today} — venture opened
- Name: ${name}
- Operator: ${operator}
- Mode: FOUNDER (agent decides, operator executes)
`;

const CANDIDATES = `# CANDIDATES — the hunt's output, including every reject

Rejects matter: on pivot day this is the salvage yard, already researched and already gated.

| # | candidate | pain source | ceiling ฿/yr | score /30 | verdict | why |
|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |
`;

const AGENTS_BLOCK = `## Venture (FOUNDER mode)
- **Roles:** the agent is the FOUNDER and decides; ${operator} is the co-founder who executes and reports numbers.
- **Thesis:** <one line> | **Buyer:** <who> | **Price:** ฿<X>
- **Stage:** pre-revenue | **Revenue:** ฿0 | **Day:** 0
- **Open order:** #001 — <one line> (due <date>)
- **Kill criteria:** see venture/THESIS.md
- **Full state:** venture/THESIS.md · venture/ORDERS.md · venture/METRICS.md · venture/candidates.md
- **Rule:** read THESIS.md and ORDERS.md before answering any "continue" / "what's next" turn.
- **Rule:** every turn ends with a number and the next order. Below ฿1B ceiling, we don't enter.
`;

const AGENTS_MD = `# ${name}

${AGENTS_BLOCK}`;

const CURSOR_RULE = `---
description: Venture state — read before any work on this project
alwaysApply: true
---

Read \`AGENTS.md\` and \`venture/THESIS.md\` before proposing anything.
The agent is the founder and decides; the human executes and reports numbers.
`;

console.log("\nfounder · scaffolding venture memory in " + root + "\n");

put("venture/THESIS.md", THESIS);
put("venture/ORDERS.md", ORDERS);
put("venture/METRICS.md", METRICS);
put("venture/decisions.md", DECISIONS);
put("venture/candidates.md", CANDIDATES);
put(".cursor/rules/venture.mdc", CURSOR_RULE);

// AGENTS.md — create, or append the venture block if the file exists without one.
const agentsPath = join(root, "AGENTS.md");
if (!existsSync(agentsPath)) {
  put("AGENTS.md", AGENTS_MD);
} else {
  const existing = readFileSync(agentsPath, "utf8");
  if (existing.includes("## Venture (FOUNDER mode)")) {
    console.log("  skip  AGENTS.md (venture block already present)");
    skipped++;
  } else {
    appendFileSync(agentsPath, "\n" + AGENTS_BLOCK, "utf8");
    console.log("  edit  AGENTS.md (appended venture block)");
    created++;
  }
}

// CLAUDE.md — must import AGENTS.md on its first line.
const claudePath = join(root, "CLAUDE.md");
if (!existsSync(claudePath)) {
  put("CLAUDE.md", "@AGENTS.md\n");
} else {
  const existing = readFileSync(claudePath, "utf8");
  if (existing.includes("@AGENTS.md")) {
    console.log("  skip  CLAUDE.md (already imports AGENTS.md)");
    skipped++;
  } else {
    writeFileSync(claudePath, "@AGENTS.md\n\n" + existing, "utf8");
    console.log("  edit  CLAUDE.md (added @AGENTS.md import)");
    created++;
  }
}

console.log(`\n  ${created} written, ${skipped} untouched.`);
console.log("  Next: fill venture/THESIS.md, then issue ORDER #001. Nothing stays in chat.\n");
