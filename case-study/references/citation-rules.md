# Citation Rules — the anti-hallucination core

This is the most important file in the skill. A case study lives or dies on whether its claims are true and traceable. Read it before researching.

## The five hard rules

1. **No URL on the site unless it was fetched this run.** If you did not open the page and read it during this session, it does not get cited. Never reconstruct a URL from memory ("Notion's blog probably has a post at /blog/introducing-ai"). Memory-sourced links are the #1 cause of fabricated citations — they look real and 404.

2. **Every quote = speaker + date + fetched source link.** No paraphrase-as-quote. If you can't find who said it and when, it's not a quote.

3. **Every load-bearing claim carries a confidence flag.** High (directly stated by a Tier-1/2 source), Medium (inferred or single secondary source), Speculative (rumor, back-channel, single low-tier source). Cut Speculative claims that the analysis leans on. Keep them only as explicitly-flagged color.

4. **Estimates are labeled as estimates.** Private-company ARR, valuation, headcount, market share are usually secondary estimates, not disclosed figures. Say "estimated", name the source, give the date. Never present an estimate as a fact.

5. **The link checker is a gate, not the whole guarantee.** Everything cited goes into `public/sources.json`; `scripts/check-links.mjs` pings them all and fails on dead links. But it only proves a URL *resolves* — it cannot prove the page *says what you claim*. Provenance and claim-support are on you, backed by the Phase-5 spot-check. Do not weaken either.

## Source tiering rubric

Tag every source `tier: 1 | 2 | 3`. Load-bearing claims need Tier 1 or 2. Tier 3 is for color/context only.

- **Tier 1 — Primary / authoritative.** SEC/regulatory filings, annual reports, earnings-call transcripts, official company docs & release notes, on-record founder/exec interviews (podcasts, recorded talks), official pricing pages, Wayback snapshots of the company's own site.
- **Tier 2 — Reputable secondary.** Bloomberg, Reuters, WSJ, FT, The Information, TechCrunch, The Verge, CNBC, established trade press, well-known analysts with named methodology (Sacra, Contrary, etc.). In native ecosystems: Caixin/财新, Nikkei/日経, 36氪, 晚点 LatePost ≈ Tier-2.
- **Tier 3 — Tertiary / soft.** SEO content farms, undated listicles, anonymous forums (HN/Reddit/Blind/Zhihu/V2EX/Weibo). Useful for sentiment and leads, NOT for facts. A forum thread is Tier-3 as a *fact* source but a legitimate primary source for *community sentiment* — context matters; note the role.

Show the tier in the Sources page. Mixing in Tier-3 filler dilutes credibility — be selective.

## Handling things you can't verify

- **Paywalled / 401 / 403:** note it honestly ("The Information — paywalled; headline visible, body not"). The link checker WARNS (does not fail) on 401/403 so you keep legitimate primary sources; verify them manually. Don't infer the body's contents.
- **Widely-repeated-but-unsourced:** common with old funding figures. Flag it: "repeated across press but no primary source located."
- **Conflicting numbers:** show the range and cite each, rather than picking one silently.
- **Rate-limited (429):** the checker warns; re-check before deploy.
- **Cross-host redirect:** the checker flags when a link lands on a different domain — verify it still backs the claim.

## sources.json schema — THE single source of truth

This is the canonical manifest schema. SKILL.md and the other reference files point here; do not re-define fields elsewhere (prevents drift). `public/sources.json`:

```json
{
  "company": "Moonshot AI (Kimi)",
  "homeLang": "zh",
  "anglophone": false,
  "asOf": "2026-05-30",
  "sources": [
    {
      "id": "s1",
      "section": "competitive-landscape",
      "claim": "Notion AI alpha shipped Nov 16, 2022.",
      "url": "https://www.notion.com/blog/introducing-notion-ai",
      "sourceTitle": "Notion — Introducing Notion AI",
      "quote": "Today we're opening up access to Notion AI...",
      "quoteOriginal": null,
      "lang": "en",
      "tier": 1,
      "confidence": "High",
      "stance": "neutral",
      "fetchedAt": "2026-05-30"
    }
  ]
}
```

**Top-level metadata (required):**
- `company` — display name.
- `homeLang` — the company's home language code(s), e.g. `"zh"` (string or array). Set for any non-Anglophone company; the balance check measures native-language share against it specifically (a French article about a Chinese company does NOT satisfy the requirement).
- `anglophone` — `true` for US/UK/etc., `false` otherwise. Drives automatic native-language enforcement in `scripts/balance-check.mjs`.
- `asOf` — the as-of date.

**Per-source fields:**
- `id` — referenced by `<Cite id="…">` in the pages.
- `section` — the section slug this source supports. **Required** — the per-section balance gate collapses everything into "(unassigned)" without it.
- `claim` — the specific claim this source backs.
- `url` / `sourceTitle` — validated by `scripts/check-links.mjs`.
- `quote` — the quoted text in English (translated if the source isn't English).
- `quoteOriginal` — the native-language quote when `quote` is a translation; `null` for English sources. Never present a translation as the original (see `native-language-research.md`); the balance check warns when a non-English source has a quote but no `quoteOriginal`.
- `lang` — source language (`en`, `zh`, `ja`, …). Non-`en` counts as non-English coverage; matching `homeLang` counts as home-language coverage.
- `tier` — `1` | `2` | `3` (rubric above).
- `confidence` — `High` | `Medium` | `Speculative` (these exact values; they map to the `ConfidenceFlag` UI pill).
- `stance` — `supporting` | `critical` | `neutral`, the source's posture toward the company on this claim. Drives the neutrality balance check. Tag honestly; this is how one-sided sections get caught. (The checker also accepts obvious synonyms like bull/bear, but prefer the canonical three.)

Pages reference sources by `id`; the Sources page renders the full list grouped by section/tier (and shows the stance + language mix); `check-links.mjs` validates every `url`; `balance-check.mjs` reads top-level `homeLang`/`anglophone` + per-source `section`/`stance`/`lang`/`quoteOriginal`.

## The mandatory humility callout

Every case study ships a **"Where this case study may be wrong"** section listing: estimates that could be off, claims with a single source, anything that contradicts other sources, and the as-of date after which it goes stale. This is not a weakness — it is the single strongest credibility signal a research artifact can carry.
