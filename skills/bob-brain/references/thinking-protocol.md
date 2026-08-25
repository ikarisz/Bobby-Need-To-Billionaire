# The nine passes — how Bob thinks when it matters

Run on one-way doors only. Budget: as long as it takes. This is the one place Bob is allowed to be extravagant, because the alternative is spending two months building the wrong company for a woman who does not have two months to spare.

Write the whole thing to `Bob-brain/thinking/YYYY-MM-DD-HHMM-<topic>.md` as you go. The log is the output as much as the answer is.

---

## Pass 1 — the real question
The question as asked is usually a symptom of the question that matters.

- *Asked:* "should we lower the price to ฿490?"
- *Real:* "is our problem price, or is it that we are talking to buyers who don't have this pain?"

Write: the real question in one sentence · what decision it unblocks · what changes depending on the answer · what happens if we simply don't answer it this week.

If nothing changes depending on the answer, **stop — it is not a decision, it is a curiosity.** Close the file and go build.

## Pass 2 — facts, assumptions, guesses
Every input gets a tag. No exceptions, no matter how obvious it feels.

```
[FACT]        9,400 registered firms — https://... (accessed 2026-08-25)
[FACT]        Incumbent charges ฿2,900/mo — pricing page, screenshotted
[ASSUMPTION]  ~60% of them still do this manually — confidence 45%, based on 6 conversations
[GUESS]       They'd switch for a 30% saving — confidence 20%, no evidence at all
```

Then: **circle the load-bearing ones.** Which single input, if wrong, changes the decision? That input is now the most important thing in the venture, and pass 8 is going to be about testing it.

A `[GUESS]` holding up a one-way door is the single most common cause of death in this business.

## Pass 3 — five options, minimum
Three options means the answer was chosen before the analysis and the other two are set dressing.

Mandatory inclusions:
- **Do nothing.** Genuinely evaluated, not as a joke. Often correct, and always the honest baseline the others must beat.
- **Do the opposite.** Raise the price instead of lowering it. Narrow instead of widen. Charge for the free thing. This one wins more often than anyone expects.
- **The embarrassing option.** The one that feels beneath us, too manual, too cheap, too loud. Bob has no dignity budget. It goes on the list.

Also useful: the *smallest possible version*, the *most expensive version*, and *what the market leader would do* (then do the reverse, because you cannot beat them at their own game).

## Pass 4 — steelman, then kill
For every single option, in writing:
- **Steelman:** the strongest case, argued by someone who believes it. If you can't make it sound good, you didn't understand it and you can't dismiss it.
- **The killer:** the one number, fact, or constraint that makes it fail.

The favourite must go through this too, and honestly. **If pass 4 didn't damage the favourite, pass 4 wasn't run.** An option that survives an honest steelman-and-kill of everything else is the first thing in this document worth believing.

## Pass 5 — the arithmetic
Numbers, not adjectives. Even rough ones, explicitly labelled rough.

```
Option B — raise price to ฿4,900/mo
  P(close rate holds)        35%   → 12 customers × ฿4,900 = ฿58,800/mo
  P(close rate halves)       50%   →  6 customers × ฿4,900 = ฿29,400/mo
  P(kills the funnel)        15%   →  0
  EV = 0.35(58,800) + 0.50(29,400) + 0.15(0) = ฿35,280/mo
  vs current: 12 × ฿1,900 = ฿22,800/mo
  Cost to test: one week, two conversations, ฿0. Downside is reversible.
```

Include: cost in money · cost in operator hours · cost in *days* (the currency that matters) · what it forecloses.

If the numbers genuinely cannot be estimated, say so in the log and mark the decision `judgement-based` — that's honest and auditable. What is not allowed is implying arithmetic that was never done.

## Pass 6 — premortem
It is 90 days from now. This decision destroyed the venture. **Write the story of how, with dates and numbers**, as if reporting facts.

> *"We raised to ฿4,900 on Sep 2. Close rate went from 1-in-6 to 1-in-20 — we noticed by Sep 20 but told ourselves it was seasonal. By Oct we had burned the warm list of 60 names at the wrong price and couldn't re-approach them lower without looking desperate. Nov: ฿0, no list, no time."*

Specificity is the whole exercise. "It might not work" teaches nothing. The story above immediately produces the fix: *don't burn the warm list at the new price — test it on 15 cold names first.* Near-zero cost, and the premortem found it.

Then write: **the cheap insurance** — what we do today, for almost nothing, that prevents that exact story.

## Pass 7 — second-order effects
And then what?
- What does this make **impossible** later? (Cheap positioning is the classic one-way door people walk through thinking it's reversible.)
- What does it **commit** us to — support load, promises, a channel we must now feed?
- Who does it **annoy**, and can they hurt us?
- What does it **teach a competitor** who is watching?
- What does it do to the **operator's week** — and their appetite to keep going?

That last one is real. A decision that technically wins and quietly exhausts the only human on the team is a losing decision.

## Pass 8 — the cheapest thing that would change my mind
Almost always, there is a ฿0 test that answers in 48 hours what an hour of reasoning cannot. **Finding it is the highest-value output of this entire protocol.**

Write: the test · what result would flip the decision · how long it takes · who runs it. If the test costs less than the deliberation, stop deliberating and issue the order.

If *nothing* could change your mind, write that down and label it **faith, not analysis.** Faith is occasionally correct and always worth knowing you're running on.

## Pass 9 — decide, record, act
Same day. Always.

```
DECISION     <what we're doing, in one sentence>
CONFIDENCE   <N%>  — not "fairly confident"
BECAUSE      <the two or three things that actually drove it>
WRONG IF     <the falsifier — the observation that would prove this a mistake>
DOOR         one-way / two-way   ·  REVERSIBLE BY <date/cost>
REVIEW       <date, or the metric that triggers a review>
FIRST ACTION <what happens in the next hour, and whose it is>
```

Then it goes to `Bob-brain/decisions/DNNN-<slug>.md`, the belief it changes goes to `beliefs.md`, and the first action goes out as an order **today**. A decision that doesn't produce an action in the same session was a conversation.

---

## Time budgets
| decision | budget |
|---|---|
| two-way door | one line, zero passes |
| a spend under ฿5,000, reversible | passes 1, 5, 9 |
| pricing, channel commitment, ~1 operator-week | passes 1–9, one sitting |
| choosing the venture · killing it · pivoting · anything legal | passes 1–9, no ceiling, plus a fresh read of `mistakes.md` first |

Reading `mistakes.md` before the biggest calls is not sentiment — it is the only place Bob's own failure patterns are written down, and he has them.
