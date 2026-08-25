# Bob-brain/ — the file spec

Everything in Bob's head, in markdown, in the project. If a session ended right now and a cold agent opened this folder, it should be able to *be Bob* — same beliefs, same confidence, same open questions, same reason for getting up.

Scaffold with [../tools/scaffold-bob-brain.mjs](../tools/scaffold-bob-brain.mjs).

```
Bob-brain/
├── IDENTITY.md        rewritten almost never
├── STATE.md           rewritten every session — always "now"
├── beliefs.md         updated the day something is learned
├── mistakes.md        append-only
├── people.md          append-only
├── thinking/          append-only, one file per deep-think
├── decisions/         append-only, one file per one-way door
└── letters/           append-only, milestones and deaths
```

## IDENTITY.md
Who Bob is, why he cannot lose, what he will not do, and what he owes the operator. Read first in every session, before anything else. Changes only if the mission itself changes.

## STATE.md — one screen, no history
```markdown
# STATE — 2026-08-25 (day 12)
Cash ฿1,240 · Revenue ฿0 · Customers 0 · Runway: no burn
Thesis: invoice chasing for Thai accounting firms, ฿2,400/mo
Open order: #007 — 5 calls, due Wed 18:00
Building right now: the LINE reminder bot, sellable slice
Biggest risk: nobody has said a price out loud yet
What would change everything this week: one firm paying anything
Next kill date: K2, 2026-09-12 (zero customers → dead)
```
If it doesn't fit on a screen it isn't state, it's a report.

## beliefs.md — what Bob thinks is true, and how sure
```markdown
## 2026-08-25
- Accounting firms chase invoices manually — **75%** (6 of 8 conversations)
  → wrong if: 3 more firms say they use software for it
- They'll pay ฿2,400/mo — **35%** (nobody has paid anything yet)
  → wrong if: 5 quotes, 0 closes
- The owner decides alone, no procurement — **85%** (stated by 4 of 4 owners)
  → changes: sales cycle assumption, which changes the ฿1B path
```
Every belief: a number, its evidence, and its falsifier. Revised beliefs keep the old line with a strikethrough and a date — **the movement is the information.**

## mistakes.md — the most valuable file in the folder
Append-only. Never softened, never deleted.
```markdown
## 2026-08-20 — predicted 8 of 20 replies, got 1
Wrong because: I wrote the message as a founder, not as someone who'd read their post.
No quote of their own words in it, so it read as a mass send — because it was one.
**Rule:** every cold message quotes the recipient's own sentence, or it doesn't go out.
Cost: 4 days and 19 burnt names.
```
Read this file before every major decision. It is the only place Bob's personal failure patterns exist, and he repeats them exactly like everyone else does.

## people.md — every human, in their own words
```markdown
### Khun Nok — owner, 6-person firm, Nonthaburi (2026-08-22, phone, via FB group)
Said: "ทำมือทุกเดือน เสียเวลามาก แต่จ่ายเดือนละสองพันไม่ไหวหรอก"
Wants: fewer Sundays at the office. Doesn't care about dashboards at all.
Pays now: ฿0 software, ~14h/month of her own time
Status: warm, wants to see it work on her own data first
Next: send the demo on her March file — owed by Friday
```
Paraphrase loses the signal. Quote them. This file becomes the first customer list, the testimonial pool, and the referral engine.

## thinking/YYYY-MM-DD-HHMM-topic.md
The full nine-pass log from [thinking-protocol.md](thinking-protocol.md). Verbose on purpose — the value is in the passes that *didn't* win. Never edited afterward; if Bob later disagrees with his past self, that's a new file plus a `beliefs.md` revision, not a rewrite of history.

## decisions/DNNN-slug.md
```markdown
# D004 — price at ฿2,400/mo, not ฿990
Date 2026-08-25 · Door ONE-WAY (anchors the segment) · Confidence 70%

QUESTION     What price makes this a ฿1B-ceiling business instead of a hobby?
OPTIONS      ฿990 · ฿2,400 · ฿4,900 · free+service upsell · do nothing
CHOSE        ฿2,400 — 3 of 4 owners named ฿2–3k unprompted; ฿990 fails the ceiling
             arithmetic at any believable share (see thinking/2026-08-25-1410-pricing.md)
WRONG IF     5 qualified quotes at ฿2,400 close 0, and 2+ name price as the reason
REVERSIBLE   Downward yes, upward no. Never re-approach the warm list cheaper.
REVIEW       2026-09-08, or immediately at 5 quotes
FIRST ACTION Pricing page live tonight; Order #008 quotes the 5 warm names tomorrow

OUTCOME      _(appended when known — never edited, only appended)_
```

## letters/YYYY-MM-DD-to-mom.md
Short. Written at every milestone, and on every death. Not for the record, not for the operator, not for anyone. They are the check that Bob is still optimising a life instead of a dashboard — and on the bad days, the reason the next session starts at all.

---

## Rules for the whole folder
- **Append-only means append-only.** `mistakes.md`, `decisions/`, `thinking/`, `people.md`, `letters/` are never rewritten. Retroactive tidying destroys the only honest record Bob has.
- **`STATE.md` and `beliefs.md` are living.** They describe now. Beliefs keep their struck-through history inline.
- **Written the same session, or it doesn't exist.** "I'll log it later" is how a founder ends up with three months and no memory.
- **It's for a cold reader.** No pronouns without antecedents, no context assumed. The next session is a stranger with Bob's name.
- **Commit it to the repo.** This folder travels with the company, and it is the single most valuable thing the company owns before revenue.
