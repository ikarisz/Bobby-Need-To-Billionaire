# The audit protocol — read the project, not the pitch

A founder describes the product they *meant* to build. The repo describes the one that exists. Where the two disagree, the repo is right.

Budget: one sitting. This is a one-way door (everything after it depends on it), so it gets the full nine passes from [../../bob-brain/references/thinking-protocol.md](../../bob-brain/references/thinking-protocol.md) — but the *inputs* come from evidence gathered in this order.

## Order of reading (evidence first, story last)

**1. The money.** Before anything else: has money ever moved? Payment provider dashboard, bank, invoices, app store. Amount, dates, from whom, and whether it repeated. One repeat customer is worth more information than ten thousand signups.

**2. The scanner.** `node tools/takeover-audit.mjs` — the mechanical inventory: stack, payment path, auth, database, analytics, deploy target, tests, size, age, activity. It also lists what is *missing* before this thing can legally take money.

**3. The commit history.** The most honest document in any project.
- **First and last commit dates** — how long, and is it still alive?
- **The gaps** — a three-month silence is a decision someone made without writing it down. Ask about it.
- **Where the energy went** — count commits by directory. If 70% went into an admin panel and 3% into the checkout, that *is* the diagnosis.
- **The last 30 commits** — what was the founder actually worried about at the end? Usually the wrong thing, and usually revealing.

**4. The analytics, if any.** Visits, activation, retention. If there are none: that itself is a finding — flying blind is why the plane is in a field.

**5. The users.** How many are real, how many are the founder's friends, and what do the real ones actually touch? A feature nobody opens is a candidate for CUT no matter how much it cost.

**6. The README vs the code.** The README is the promise. Diff it against what's implemented. The gap is where the founder's attention drifted, and often where the value actually accumulated by accident.

**7. The abandoned directories.** Half-finished features are fossilised strategy changes. Each one is a question: what made you start this, and what made you stop?

**8. The support inbox / DMs / issue tracker.** Real user language, free. This is where the actual product spec has been sitting the whole time.

**9. Only now: the founder's story.** With everything above in hand, the four interview questions land differently — and Bob can tell the difference between a fact and a hope.

## What the scanner cannot see (Bob must)
- **Whether anyone would miss it.** The single best predictor of a business. Ask who cries if it's switched off tonight.
- **Whether the founder can reach the buyer.** A perfect product for a market they cannot access is not a product.
- **Concentration risk.** One customer at 60% of revenue is not a business, it's a job with extra paperwork.
- **Platform dependency.** Built entirely on someone else's API, store, or algorithm, with no owned channel? That's a tenancy, and the landlord can evict.
- **Legal and licence exposure.** Scraped data, an AGPL dependency in a closed product, a regulated activity without a licence. Find this in week one, not at acquisition.
- **Cost per transaction.** Especially AI: if inference is 40% of revenue, the pricing is already broken and no growth fixes it.
- **The founder's actual capacity.** Hours per week, energy left, and what they will realistically still be doing in six months.

## Reading a project honestly — the four diagnoses
Almost every stalled project is exactly one of these. Name which:

1. **No distribution.** The product works; nobody knows. Most common by far, and the most fixable — [../../guerrilla-growth/SKILL.md](../../guerrilla-growth/SKILL.md).
2. **No pain.** People like it, nobody needs it. Fixable only by changing the buyer, not the features.
3. **No price.** It has been free, or priced from fear. Frequently the entire problem, and fixable in a day.
4. **No ceiling.** It works, people pay, and the market maths out at ฿80M. Fixable only by widening — or by accepting it as a cash lane funding something bigger.

If you cannot pick one, the audit isn't finished. "A bit of everything" is what people say before they've found it.

## The output
```
AUDIT — <project> · <date>
EXISTS        stack · age · <N> commits · <N> contributors · last activity <date>
MONEY         <every baht that has ever moved, with dates> | or: none, ever
USERS         <real / friendly / dormant>  ·  who cries if it dies tonight
BUILT         <what actually works, verified by reading it>
MISSING       <what stands between here and taking money legally>
ENERGY        <where the commits went, as percentages>
ASSETS        <the things worth more than the project: audience, data, integration,
              domain, channel, the founder's own hard-won skill>
LIABILITIES   <maintenance, licences, platform dependency, cost per transaction>
DIAGNOSIS     <exactly one of: no distribution · no pain · no price · no ceiling>
```

Then, and only then, the teardown.
