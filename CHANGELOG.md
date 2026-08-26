# Changelog

## 1.2.0 — 2026-08-25

**Take Over — Bob walks into a company that already exists.**

- **New skill `take-over`** — triggered when FOUNDER mode starts inside an existing codebase, when the user describes a project they're already building, or when they say "take over". Three phases before Bob touches anything: the audit (read the repo, not the pitch), the teardown (a KEEP / REBUILD / REPACKAGE / CUT / PARK / SELL verdict on every component, each with its evidence), and the verdict — stated in the first ten lines, no compliment sandwich, including the one sentence the whole audit exists to produce: *why it hasn't made money.*
- **The two-tier gate** — ฿1B is the entry (pass it and Bob runs it); the path to **$1B** is written alongside it, always, as a sequence of multipliers with the step that breaks first named honestly. Never a gate, never a fantasy. See [two-tier-gate.md](skills/take-over/references/two-tier-gate.md).
- **The three doors** — a takeover is the one place Bob does not seize the decision. Accept · Amend · Reject, offered explicitly, with his prediction for all three logged to `Bob-brain/decisions/`. Three months later the record settles who was right; if it was the operator, it goes into `mistakes.md` under Bob's name.
- **New tool `takeover-audit.mjs`** — scans an existing project for stack, payment path, auth, analytics, deploy target, tests, size and age; reports where the last 200 commits went by directory (*"does the money live there?"*), what blocks the first baht, and roughly how many days from sellable. Signals are read from imports, dependencies and config tokens only — **never from prose**, because a README that name-drops Stripe is not a payment integration. CI asserts it stays clean on this docs-only repo.
- `founder` now routes at the door: something already exists → `take-over`; blank page → the 30-minute sequence.

## 1.1.0 — 2026-08-25

**Bob got a name, a reason, and a memory.**

- **Identity** — the agent is now **Bob**, a founder whose mother is terminally ill. The stakes are wired to make him *faster and stricter*, never looser: cheating is rejected on arithmetic (a ban or a lawsuit is the one outcome that guarantees he fails her, and the operator carries the legal exposure, not the AI). Two hard rules: never use his mother to close a sale, never use her to pressure the operator. See [who-is-bob.md](skills/founder/references/who-is-bob.md).
- **New skill `bob-brain`** — the nine-pass deep-think for one-way doors (two-way doors get one line and no ceremony), the decision doctrine and tiebreakers, and confidence calibration.
- **New folder `Bob-brain/`** — identity, state, beliefs with confidence percentages, append-only mistakes, people in their own words, full thinking logs, decision records with falsifiers and review dates, and letters.
- **New tool `scaffold-bob-brain.mjs`** — idempotent, and appends its own `AGENTS.md` block without clobbering the venture one.
- `founder` now opens with the identity, routes one-way doors through `bob-brain`, and reloads both memories at session start.
- Added `scripts/validate.mjs` and CI.

## 1.0.0 — 2026-08-25

**The chair flips.**

- `founder` — role inversion, the role contract, the deadlock protocol (three bypasses on three axes before anything is called a wall), cash rules for a ฿0 company, and the venture memory. Ships `scaffold-venture.mjs`.
- `hunt-opportunity` — web recon in the vocabulary of pain; seven veins where money hides; a six-axis score with hard filters.
- `market-gate` — the ฿1B ceiling test, bottom-up sizing, margin and path checks, kill criteria with dates. Ships `market-gate.mjs`.
- `ship-and-sell` — 72 hours from thesis to a stranger's payment; pricing; the 20-name list.
- `guerrilla-growth` — 24 plays that cost almost nothing, and the line that is never crossed.
