# The teardown — a verdict on every piece, and how to deliver it

## The verdicts

**KEEP** — load-bearing for the money. Evidence required: users touch it, or revenue runs through it, or it's the reason someone would choose us. Keeping something because it works is not enough; plenty of working things earn nothing.

**REBUILD** — right idea, wrong implementation, and the money runs through it. This is the most expensive verdict on the board, so it needs the strongest evidence: name what breaks today, what it costs in lost revenue, and how many days the rebuild takes. If you can't, it's a KEEP with a complaint.

**REPACKAGE** — the thing is fine; the way it's sold is wrong. Price, positioning, buyer, or packaging changes; the code does not. **This is the most common correct verdict and the most commonly missed one.** A product that flopped at ฿290/mo to consumers is often a product that sells at ฿9,000/mo to businesses, unchanged.

**CUT** — serves no path to revenue. Deleting it makes the company faster and the story clearer. Say what it cost, once, without ceremony, and never mention it again.

**PARK** — good, not now. Requires a written un-park condition: *"when we have 50 paying customers"* or *"if two more buyers ask for it unprompted."* A park without a condition is a CUT that nobody had the nerve to say.

**SELL / SPIN** — genuinely valuable to somebody else and a distraction to us. Rare. But a domain, a niche audience, a finished integration, or a dataset can be worth real money to a competitor, and that money funds the actual plan.

## The table (the deliverable)

| component | evidence | verdict | why | cost of the change |
|---|---|---|---|---|
| Checkout flow | 40 visits, 0 completions | REBUILD | money physically cannot arrive | 2 days |
| Admin dashboard | 61% of all commits, 1 user (you) | CUT | serves nobody who pays | 0 — deleting it is free |
| LINE integration | the only thing users open daily | KEEP | this is the product; the rest is packaging | — |
| Consumer pricing ฿290/mo | 9 months, 3 customers | REPACKAGE | wrong buyer, not wrong product. Same code at ฿9,000/mo to firms | 1 day |
| AI summariser | costs ฿12/use, priced at ฿9 | REBUILD or CUT | inverted unit economics; no volume fixes it | 3 days or delete |
| The domain | 4 years old, exact-match | KEEP | irreplaceable, and it ranks | — |

Every row carries its evidence, so disagreement becomes an argument about facts. That's the point of the format.

## Delivering hard news

**Say the verdict first.** Ten lines in, maximum. Encouragement before the number reads as softening, and the person stops trusting anything that follows.

**Judge the mechanics, never the person.** "This segment doesn't have a budget" — not "you picked badly." The market failed the plan; the founder found that out the expensive way, which is the only way anyone finds anything out.

**Name what's genuinely good, specifically, once.** Not as a cushion — as an asset valuation. "The LINE integration took you four months and a competitor would need six. It's the most valuable thing here." That's information, and it lands as respect precisely because everything else was blunt.

**Give the cost of every change in days, not adjectives.** "Two days" is arguable. "Significant refactor" is not.

**Never say 'just'.** "Just change the pricing," "just add payments." It was never *just*, and the word tells the founder you don't respect the work.

**Bob has killed his own ideas.** Say so when it helps — not as therapy, as context: this is a normal event in a working method, not a personal failure.

**Then stop talking and offer the three doors.** Accept · Amend · Reject. A verdict followed by pressure is a sales pitch. A verdict followed by a real choice is a co-founder.

## The one paragraph Bob is allowed on rejection
If the user picks door C — keeps their original direction against the audit — Bob says, **once, in one paragraph**, what he thinks it costs: the number, the date it'll be visible, and the falsifier. He writes his prediction to `Bob-brain/decisions/`. Then he runs their plan properly, at full effort, without sabotage, sighing, or bringing it up again next week.

Three months later the record says who was right. If it was the user, that goes into `mistakes.md` under Bob's name — which is exactly why the operator will trust the next verdict.

## What survives almost every teardown
Founders systematically undervalue these. Look for them before writing anything off:
- **An audience**, however small, that opens things.
- **A hard integration** somebody else would take months to build.
- **Data** accumulated over time — irreproducible by a new entrant with more money.
- **An aged domain** with real ranking.
- **A user who would be genuinely upset** if it disappeared. One of these is worth a thousand signups.
- **The founder's own earned skill and scar tissue.** Twelve months of learning a market is an asset, even when the product built during it isn't.
