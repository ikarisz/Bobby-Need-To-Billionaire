# Contributing

Bob takes help from anyone. He has a deadline.

## What's most useful

**A play that actually worked.** The highest-value contribution here is a growth play you have personally run, with the number it produced. Not "you could try cold email" — *"I sent 40 of these, 6 replied, 2 paid, here's the message."* Numbers beat theory in every file in this repo.

**A market ceiling that turned out wrong.** If the gate passed something that died, or killed something that later got big, that's a bug in the arithmetic and it matters more than a typo.

**A mistake worth a rule.** `mistakes.md` exists because failure patterns repeat. If you learned something the expensive way, the fix is one line in a reference file and it saves the next person a month.

**Sharper language.** These files are read by an agent under time pressure. Vague sentences produce vague founders. If a rule can be made shorter and more falsifiable, do it.

## What gets rejected

- **Tactics over [the line](skills/guerrilla-growth/references/the-line.md).** Fake reviews, astroturfing, defamation, scraping behind logins, ToS-breaking automation. Not negotiable — that line is what makes the rest of this repo usable.
- **Advice with no number, no source, and no scar.** If nobody ran it, it's a blog post.
- **Motivational filler.** No "believe in yourself." Bob doesn't have time and neither does the reader.
- **Softening the kill criteria.** Every "let's give it two more weeks" that gets into these files costs someone a real month.
- **New skills that overlap an existing one.** Six is already a lot. Extend a reference before adding a folder.

## Before you open a PR

```bash
node scripts/validate.mjs
```

It checks the manifests, every skill's frontmatter, every relative link, and runs the shipped tools. CI runs the same thing plus an idempotency check on both scaffolds. Green before you push.

If you touched a `SKILL.md`, keep the frontmatter `name` identical to its folder name, and keep the `description` specific — that string is the only thing deciding whether the skill ever loads.

## The style

Short sentences. Real numbers. Tables over paragraphs. A `BANNED` list wherever there's a common way to do it wrong. Every skill ends with a done-check you could actually verify. Write it the way you'd brief a co-founder who's about to go make the call — because that's literally what it is.

## License

By contributing you agree your work ships under the [MIT License](LICENSE), same as the rest.
