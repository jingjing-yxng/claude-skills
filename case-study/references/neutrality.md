# Neutrality — the balanced-analysis discipline

The case study is a **compilation that lets the reader reach their own conclusion**, not an argument. A reader should finish it unable to tell whether the author personally admires or dislikes the company. This file is as important as the citation rules. It is partially machine-checked (`scripts/balance-check.mjs`) and fully checked by the Phase-5 neutrality read-through.

## What neutrality is (and isn't)

- **Is:** presenting the strongest version of *each* side, with sources, then weighing them transparently so the reader can re-weigh.
- **Is NOT:** false balance (giving a fringe claim equal footing with overwhelming evidence). Weight by evidence quality — but *show* the weaker side and *say why* you weighted it lower, rather than omitting it.
- **Is NOT:** mushy "on one hand / on the other hand" with no analysis. You still analyze; you just don't sell a verdict. State what the evidence supports, the confidence, and the dissent.

## The balance rules

1. **Every section carries both sides.** Each section must include supporting AND critical/countervailing evidence. If your research for a section turned up only one stance, the section is not done — go back and run the disconfirming searches (Phase 2, step 3). The `balance-check.mjs` script flags sections with zero `critical` or zero `supporting` sources.

2. **Symmetric sourcing rigor.** A positive claim needs the same tier/confidence/attribution as a negative one. Marketing copy and founder hype are Tier-1 for *what the company says*, but NOT evidence that the claim is *true* — corroborate with independent sources. Likewise, a single anonymous critic isn't proof of a flaw.

3. **Neutral language.** Strip loaded adjectives and editorializing. Prefer numbers and attributed statements to characterizations.
   - ✗ "Kimi's stunning, breakneck growth crushed rivals."
   - ✓ "Kimi reported [X] MAU as of [date] (source); over the same period [competitor] reported [Y] (source)."
   - ✗ "The company has been plagued by serious safety problems."
   - ✓ "Researchers at [org] documented [specific issue] ([date], source); the company responded that [response] (source)."

4. **Steelman both sides.** Present the *best* case for and against, not a strawman of the side you find less convincing.

5. **Separate fact from interpretation.** Facts (sourced) and your analysis (labeled as analysis) are visually/textually distinct. The reader can accept your facts while rejecting your reading.

6. **Attribute interpretations.** "Analysts at [X] argue… ; others such as [Y] counter…" beats "The company is overvalued." When *you* interpret, say so and show the basis.

7. **No omission bias.** Leaving out the inconvenient half is the most common way to be biased while sounding factual. Deliberately ask, per section: "what would someone who disagrees with this section say, and is their best evidence here?"

## How balance shows up in the build

- **`stance` tag on every source** in `sources.json` (`supporting` | `critical` | `neutral`) — drives the balance check and lets the Sources page show the mix.
- **Two-sided section structure.** Each section's body explicitly contains the case-for and the case-against (e.g. a "Bull vs. Bear" / "Strengths vs. Concerns" block, or paired callouts), then a neutral synthesis.
- **SWOT and Five Forces applied even-handedly** — weaknesses/threats and high-pressure forces get equal depth to strengths.
- **Executive Summary = the open questions + the balance of evidence on each**, not a verdict being sold. It's fine to say "the evidence leans X" — immediately followed by the strongest counter and the reader's cue to judge.
- **A "What reasonable people disagree about" callout** — surfaces the genuinely contested questions explicitly.
- **Methodology page states the neutrality commitment** and the stance mix achieved.

## "Answer-first" ≠ "take a side" (resolving the tension with the Pyramid Principle)
Cardinal rule #2 says don't sell a verdict; the Pyramid Principle says lead with the answer. These don't conflict: **"answer-first" means leading with the balanced *synthesis* — the state of the debate — not a one-sided recommendation.** Lead with where the evidence stands and what's contested, then support it.
- ✓ *Good (neutral, answer-first):* "Kimi's standing rests on three open questions: whether its long-context lead is durable as rivals close the gap, whether it can fund frontier training against better-capitalized peers, and whether consumer traction converts to revenue. The evidence is genuinely mixed on all three — strong on capability benchmarks (sources), weaker on monetization (sources). This case study lays out both sides of each so you can weigh them."
- ✗ *Bad (advocacy dressed as answer-first):* "Kimi is the clear frontrunner in China's AI race and is poised to win. Here's why." (Picks a winner, then cherry-picks support.)
- ✗ *Also bad (mushy, no synthesis):* "There are many factors to consider… on one hand… on the other… it's hard to say." (Leads with nothing; abdicates analysis.)

## What the machine check can and can't see
`balance-check.mjs` validates the **evidence base** — the supporting/critical/neutral source mix per section, and flags one-sided or heavily-skewed sections. It cannot read prose, so it cannot tell whether the *writeup* gives both sides equal words and equal charity. That is what the human read-through below is for. Passing the script is necessary, not sufficient.

## Phase-5 neutrality read-through (required)
Re-read each section twice: once as someone who loves the company, once as someone who distrusts it. If either reader would feel the piece is against them unfairly — or cheering for the other side — rebalance. Then run `balance-check.mjs` and address one-sided/skewed sections.
