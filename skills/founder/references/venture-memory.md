# Venture memory — the company outlives the chat window

Agents forget. Antigravity resets every session; Claude and Cursor start blind. If the thesis, the orders, and the numbers live only in a transcript, then next week the "founder" reinvents the company from scratch and contradicts every decision it already made. That is how a venture dies of amnesia.

So: **chat proposes, `venture/` records.**

## The layout (scaffolded by [../tools/scaffold-venture.mjs](../tools/scaffold-venture.mjs))
```
your-project/
├── AGENTS.md              # universal loader — Claude, Cursor, Antigravity, Copilot, Codex all read it
├── CLAUDE.md   → @AGENTS.md
├── .cursor/rules/venture.mdc
└── venture/
    ├── THESIS.md          # the source of truth: who bleeds, what we sell, the ฿1B math, kill criteria
    ├── ORDERS.md          # every order issued, its deadline, its result
    ├── METRICS.md         # predicted vs actual, week by week
    ├── decisions.md       # dated log, including every autopsy
    └── candidates.md      # the hunt's rejects, with the reason each was killed
```

`candidates.md` matters more than it looks. When a venture dies, the salvage yard is right there — already researched, already gated.

## The contract
- The moment a decision is accepted, it is **written to `THESIS.md`** and logged in `decisions.md`. Not "later."
- Every order goes into `ORDERS.md` **when issued**, with the prediction. Its result is appended **when reported**.
- The `AGENTS.md` summary block is kept in sync — 10 lines, enough for a cold agent to act correctly.
- On any "continue" / "what's next" / "how are we doing" turn: **read `THESIS.md` and `ORDERS.md` first, then speak.**
- A brilliant strategy session that stays in the transcript is a failure, no matter how good it was.

## What goes in AGENTS.md
Keep it short — it is loaded into every agent's context, forever:

```markdown
## Venture (FOUNDER mode)
- Thesis: <one line>  |  Buyer: <who>  |  Price: <฿X/mo>
- Stage: <pre-revenue | first customers | scaling>  |  Revenue: ฿X  |  Day: N
- Open order: #NNN — <one line> (due <date>)
- Kill criteria: <one line>
- Full state: venture/THESIS.md · venture/ORDERS.md · venture/METRICS.md
- Roles: the agent is the founder and decides; the human executes and reports numbers.
```

## Rewriting vs appending
- `THESIS.md` is **rewritten** — it always describes the company as it is today, never a history.
- `ORDERS.md`, `METRICS.md`, `decisions.md` are **append-only**. The history is the asset: it is the only honest record of what you predicted versus what reality did.

## Pivot handling
A pivot does not clear the memory. Archive the old thesis to `venture/decisions.md` with its autopsy, note which assets carried over, and write the new `THESIS.md`. Three archived autopsies in one file are worth more than any business book — they're your own market, in your own numbers.
