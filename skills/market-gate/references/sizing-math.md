# Sizing math — bottom-up, cited, and hostile to your own idea

## The only formula that counts
```
reachable buyers  ×  realistic annual price  ×  attainable share  =  CEILING (฿/yr)
```
Every term must be sourced or explicitly labelled as an assumption. Three sourced numbers beat a beautiful model built on air.

## Where to find a real buyer count
| buyer type | count it with |
|---|---|
| registered businesses | government business registry, DBD (TH), Companies House, tax registration counts |
| a profession | professional association membership, licence registries, LinkedIn filter counts |
| online sellers | marketplace seller counts, Shopify/WooCommerce install stats, BuiltWith |
| app/tool users | the incumbent's public customer count, app-store install estimates, plugin install counts |
| a role at companies | job-posting volume × typical headcount per company |
| consumers | census bracket × penetration of the prerequisite behaviour (owns a car, has a pet, runs a shop) |

Prefer counts you can verify twice from different sources. If two sources disagree by more than 2×, use the lower one and say so.

## Setting the price honestly
- **Anchor on the incumbent.** Their price is what the market has already agreed to pay.
- **Or price the pain.** Hours burnt per month × loaded hourly cost = the annual cost of the status quo. You may credibly charge 10–30% of it.
- **B2B beats B2C by an order of magnitude per customer.** 500 businesses at ฿30k/yr equals 150,000 consumers at ฿100/yr — and the 500 are far easier to find.
- **Annual, not monthly, in the arithmetic.** Ceilings are annual figures; mixing the two inflates the answer by 12×, the most common self-deception in this whole exercise.

## Attainable share — the number people lie to themselves about
| market shape | defensible share |
|---|---|
| one dominant vendor, long contracts, high switching cost | 1–3% |
| several mid vendors, no lock-in | 5–10% |
| fragmented, mostly manual/spreadsheets, no default | 15–30% |
| a brand-new segment you'd define, and you're first with distribution | 30–50% (rare, and prove the distribution) |

The share you may claim is a function of **distribution**, not product quality. Better products lose to better distribution every day of the week.

## The four legitimate ways to widen a ceiling (one pass only)
1. **Geography** — the same buyer in more countries. Cleanest multiplier; check whether the pain and the regulation actually travel.
2. **Adjacent buyer** — a neighbouring segment with the same pain and the same channel. Only counts if the channel really is the same.
3. **Second product to the same buyer** — expand revenue per customer instead of customer count. Requires the first product to be loved, so it is a phase-two multiplier, not a day-one one.
4. **Up-market tier** — a larger version of the same buyer at 10–50× the price. Changes the sales motion; be honest about whether the operator can run it.

Not legitimate: redefining the buyer so vaguely that the count balloons. If the widened definition wouldn't recognise itself in your pitch, it's not a market — it's a rationalisation.

## Margin, the second gate
| model | expected gross margin | what eats it |
|---|---|---|
| software / digital product | 70–90% | inference/API cost, payment fees, support |
| marketplace / take-rate | 60–85% | fraud, chargebacks, subsidised supply |
| productised service | 30–60% | your own hours, contractor cost |
| agency / bespoke | 20–40% | rework, scope creep |
| physical / logistics | 10–30% | COGS, shipping, returns, storage |

`ceiling × margin` is the profit ceiling. Compare *that* to the ambition, not the revenue line. An AI product with token costs at 40% of revenue is a hardware business wearing a SaaS costume — price it accordingly or restructure it.

## A worked example (the format to copy)
```
BUYER      Thai accounting firms, 3–20 staff
COUNT      ~11,800 registered firms (DBD registry, 2025) — cross-checked vs
           ~9,400 association members. Using 9,400 (lower).
PRICE      ฿2,900/mo incumbent (pricing page, cited) → conservative ฿24,000/yr
SHARE      Fragmented, incumbent 2.9★, most firms still manual → 15%
CEILING    9,400 × 24,000 × 0.15 = ฿33.8M/yr   ✗ FAILS THE GATE (3% of ฿1B)

WIDEN      +SEA (TH/VN/ID/PH ≈ 6× firms) and +bookkeeping freelancers (≈ 40k)
           (9,400 × 6 + 40,000) × 24,000 × 0.15 = ฿347M/yr   ✗ STILL FAILS

VERDICT    KILLED at the gate. Logged to venture/candidates.md.
           Salvage: the buyer research and the 12k-member group access transfer to
           any candidate selling into the same firms at a higher price point.
```
That verdict took twenty minutes and saved a year. That is what this skill is for.
