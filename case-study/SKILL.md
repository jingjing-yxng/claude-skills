---
name: case-study
description: One-prompt research-led case study WEBSITE about a real company. Fan-out web research → adversarial verification → McKinsey-style framework analysis → a freshly-built, interactive, fully-cited Next.js site you review before deploying. AUTO-TRIGGER whenever the user says "case study" with a company — "conduct/do/run/make/create/build a case study on/of {company}", "case study website/site for {company}", "company teardown" — and start the build directly without asking whether they want a website (the phrase "case study" implies the built artifact). ONLY route to /deep-research instead when the request has NO "case study"/"teardown"/"site" wording and is plainly just analysis — e.g. a bare "deep dive on / analyze / research {company}". NOT for a quick text answer or a slide deck.
---

# Case Study Website Builder

Build a credible, interactive, fully-cited case study **website** about a real company in one prompt. The user says "case study of {company}"; this skill researches it deeply, analyzes it with consulting frameworks, builds a fresh Next.js site, verifies it, and **stops before deploying** for the user's review.

## What "one-shot" means here

One *prompt*, not one model turn. A real case study needs dozens of searches, source fetches, and verification passes — many tool calls. The user walks away and returns to a finished, locally-running, source-cited site. Do not shortcut the research to finish faster; the research IS the product. The website is the easy 20%.

## The cardinal rules

**1. Credibility over polish.** A beautiful site with one fabricated citation is worthless. Every load-bearing claim traces to a source that was *actually fetched during this run*. When you cannot verify something, flag it or cut it — never invent a plausible URL. See `references/citation-rules.md`. The link checker catches dead/redirected links; *provenance and claim-support* (does the source actually say this?) are enforced by your discipline plus the Phase-5 spot-check. This is non-negotiable.

**2. Neutrality over narrative.** This is a *compilation that lets the reader form their own conclusion* — NOT an argument for or against the company. Do not write a hagiography; do not write a hit piece. Every section presents the evidence on both sides, weighs it explicitly, and leaves the judgment to the reader. See `references/neutrality.md`; this is non-negotiable and machine-checked in Phase 5. The Notion reference build was opinionated-with-a-thesis ("is the AI story structural or rhetorical") — that is a fine *question to organize around*, but the answer must be presented as balanced evidence, not a verdict you are selling.

**3. Research in the native language.** For any company whose home market is not primarily English (i.e. not US/UK/Canada/Australia/etc.), you MUST run a substantial portion of the research in the company's native language(s) — not just translated English coverage. The richest, most candid, most current sources for a Chinese, Japanese, Korean, German, French, Brazilian, etc. company are in that language. English-only research on a non-Anglophone company is incomplete by definition. See `references/native-language-research.md`.

## Inputs

- **Company** (required): derived from the user's prompt.
- **Depth** (optional, default `standard`): `quick` | `standard` | `deep`. Scales research fan-out, native-language budget, framework set, and section count. If the user says "comprehensive", "thorough", "exhaustive" → `deep`. If "quick", "overview", "light" → `quick`. **Resolve and record the depth in Phase 1; Phases 2–4 explicitly scale by it** (see the depth table in `references/research-plan-template.md`).
- **A "case study on/of {company}" request is itself the go-ahead — start building, don't ask whether they want a website.** The only thing worth a single clarifying question is genuine *company* ambiguity (e.g. two companies share a name, or "Phoenix" could be several firms). Otherwise proceed autonomously through all five phases and stop only at the Phase-5 handoff (before deploy).

## Workflow — five phases

Track these with TaskCreate so the user can watch progress. Run phases in order; do not start building (Phase 4) before research (Phase 2) and analysis (Phase 3) are done.

### Phase 1 — Scope & question design
1. Identify the company, its industry and sub-industries, and 3–6 named competitors/peers.
2. **Determine the home market and native language(s).** Where is the company headquartered / where is its primary market? What language(s) is the bulk of its coverage, regulatory filings, founder interviews, and customer discussion in? If it is not primarily English, this drives a native-language research pass in Phase 2 (`references/native-language-research.md`). Note any dual-language situations (e.g. a Chinese company with English investor materials but Chinese product/press/community coverage).
3. Set an **"as of" date** (today). The site is a point-in-time artifact; stamp it everywhere.
4. **Resolve the depth** (`quick`/`standard`/`deep`) and record it — it gates the research budget, native-language budget, framework set, and section count in the phases that follow.
5. Generate the question set from `references/research-plan-template.md`, tailored to this company. Each question becomes a section. **Plan each section to be balanced** — every section must surface both supporting and countervailing evidence (`references/neutrality.md`), not just one side. Confirm the section list internally before researching.

### Phase 2 — Research (the heavy phase)
Do **deep-research-style fan-out web search and fetch directly in this run** — repeated `WebSearch` + `WebFetch` per question. Do NOT invoke the `/deep-research` skill once per section: it can re-prompt for clarification (breaking the walk-away promise) and emits a prose report, not the structured `sources.json` rows the checkers require. Borrow its *technique* (broad fan-out → fetch → adversarially verify), not its skill invocation. (If you ever do call it, call it once for all questions, suppress clarifying questions, and still re-fetch every URL you cite and transcribe into the schema.)

For each section's question (scale effort to the depth resolved in Phase 1):
1. Fan-out search to gather sources. Prefer primary sources (filings, earnings calls, official docs, on-record founder interviews), then reputable press, then analyst blogs. Apply the source-tiering rubric in `references/citation-rules.md`.
2. **Native-language pass (mandatory for non-Anglophone companies).** In addition to English sources, run searches *in the company's native language* using native-language query terms, and read native-language primary sources (local filings, local press, founder interviews in the original language, local community forums). Follow `references/native-language-research.md`. **The native-language pass must itself include disconfirming queries** — native words for criticism / controversy / lawsuit / layoffs / scandal / failure — not just official or neutral coverage; domestic criticism is often *only* in-language. Record both the original-language quote (`quoteOriginal`) and an accurate English translation (`quote`); never silently paraphrase a translation as if it were the original.
3. **Seek disconfirming evidence on purpose.** For every section, actively search for the *other side*: if you found bullish coverage, search for criticism, risks, controversies, failures, skeptics; if you found criticism, search for the counter-case and context. Use balancing queries ("{company} criticism / controversy / lawsuit / problems" AND "{company} strengths / advantages / wins") — in English AND the native language. A section with only one-sided sources is not done. See `references/neutrality.md`.
4. **Fetch every source you intend to cite.** A URL never appears on the site unless it was fetched this run and you read what it actually says.
5. Record findings as you go: write `research/{NN}-{section}.md` notes AND append rows to the `public/sources.json` manifest. **`references/citation-rules.md` is the single source of truth for the manifest schema** — follow it exactly, including the `section` field on every source (the per-section balance gate collapses to "(unassigned)" without it) and the top-level `homeLang`/`anglophone` metadata (drives automatic native-language enforcement).
6. Tag each claim: confidence (High/Medium/Speculative), tier (1/2/3), and `stance` (supporting/critical/neutral). Cut Speculative claims that are load-bearing.

Scale fan-out to depth (`quick`/`standard`/`deep`) per the depth table in `references/research-plan-template.md` — including the **additive native-language budget**, which scales with depth and is *on top of* the English budget, never carved out of it.

### Phase 3 — Framework analysis
Map findings onto the consulting frameworks that genuinely **fit** this company — not all of them. `references/frameworks.md` says when each applies and how to turn it into a visual. Always include: an answer-first **Executive Summary** (Pyramid Principle), a **peer-comparables** table, and a **competitive forces** view. Add others (value chain, BCG/Ansoff, 7S, SWOT, unit economics, business model canvas) only where the data supports a real conclusion. A framework with no data behind it is decoration — skip it.

**Neutrality in analysis.** Frameworks must be applied even-handedly: a SWOT with three glowing strengths and one token weakness is biased — give weaknesses and threats the same rigor as strengths. The **Executive Summary states the key questions and the balance of evidence on each, not a one-sided verdict.** Where the evidence genuinely points one way, say so *and* show the dissenting view and why you weighted it lower — let the reader re-weigh. See `references/neutrality.md`.

**Persist the analysis.** Write the framework output to `research/analysis.md` (and/or a small data file): which frameworks you chose, the rated values (e.g. each Five-Forces pressure + its one-line basis), and the `sources.json` ids backing each. Phase 4 renders from this fixed artifact — not from conversation memory — so a long one-shot run survives context compaction without silently re-inventing conclusions.

### Phase 4 — Build the site (fresh each run)
Build a new Next.js 16 app in its own folder. Follow `references/build-deploy.md` (Next 16 has breaking changes — read its node_modules docs before coding) and `references/design-system.md` + `assets/` for the visual language and the **interactive** chart components.
1. Scaffold to `~/Desktop/projects/case-study-{company-slug}/`. Never clobber an existing run.
2. Build the component primitives and a **company-themed** design system (accent color from the company's brand; do not copy a prior site verbatim — generate fresh).
3. Build the interactive visual components (see `assets/components.md`): trajectory line chart, comparison bars, 2×2 positioning matrix, Five Forces pressure diagram, donut/share — all dependency-free SVG + React client components with hover/click interaction.
4. Write each section as a page: answer-first prose + framework visuals + tables + dated quote cards + a two-sided `CaseForAgainst` block. Every claim links to its `sources.json` source. **Translated (non-English) quotes MUST render the original-language text co-visibly** (not hidden in a collapsed toggle), labeled as translated, using the `QuoteCard` pattern in `assets/components.md` — the verifiable source text must never silently disappear.
5. Required pages: Executive Summary (home), the analysis sections, Peer Comparison, Sources, Methodology & Limitations.
6. Add the **"as of {date}"** stamp, the **independent / not-affiliated disclaimer**, OG/share metadata, and an **emoji favicon** (the browser-tab icon): pick a single emoji that evokes the company (its product, industry, or name — e.g. 🌑 for Moonshot/月之暗面, 🎵 for Spotify, 💳 for Stripe) and create `src/app/icon.svg` per `references/build-deploy.md`. **Delete the scaffold's default `src/app/favicon.ico`** so the emoji icon is the one that shows.

### Phase 5 — Verify & hand off
1. `npm run build` must pass.
2. Run `node scripts/check-links.mjs` (copy it from the skill's `scripts/`): it pings every URL in `public/sources.json` and **fails on 404 / redirect-to-homepage**. Fix or remove dead citations. Fail loud; if a source is merely rate-limiting (429), note it but allow override.
3. Run `node scripts/balance-check.mjs` (copy it from the skill's `scripts/`): it reads `public/sources.json` and reports the `supporting`/`critical`/`neutral` stance mix overall and per section, plus the home-language and non-English source shares. **Non-Anglophone enforcement is automatic** — the script detects it from the manifest's `anglophone:false` / `homeLang` / any non-English source, so you do NOT need a flag. For a non-Anglophone company you MUST run this and clear the native-language warning; shipping a non-Anglophone case study with near-zero home-language sources is itself an error, not an acceptable result. It **warns** (does not hard-fail) on one-sided or heavily-skewed sections, missing `section`/`homeLang`, unverifiable translations (non-English quote with no `quoteOriginal`), or thin home-language coverage. Note: balance-check validates the **evidence base only** — whether the prose gives both sides equal weight is the job of step 4.
4. **Neutrality read-through.** Re-read each section as a skeptical reader of the *opposite* prior would: does it editorialize, cherry-pick, use loaded adjectives, or bury the counter-evidence? Fix tone and balance. The reader should not be able to tell whether the author personally likes the company.
5. **Design & UX audit (required).** A site that builds can still be ugly or unreadable. With the dev server up, run a **critical design audit** per `references/design-audit.md` — self-review every page at desktop + mobile widths, and for `standard`/`deep` fan out per-dimension design critics (charts, readability, typography, color/cohesion, layout/responsive) → synthesize → fix → re-inspect. Non-negotiables this catches: section callouts must be **concise takeaways (1–2 sentences)** with detail + **bolded key stats** in the body (never a 150-word callout); charts must have **nothing clipped** at the edges and look cohesive. Loop until no high/medium design findings remain.
6. Spot-check a sample of citations: does the page actually support the claim? For translated quotes, confirm the translation is faithful to `quoteOriginal`.
7. Start the dev server, give the user the local URL, and a short summary: company, sections, source count by tier, **stance mix (supporting/critical/neutral) and native-language source share**, any flagged uncertainties.
8. **STOP.** Do not deploy. Tell the user to review, and that you'll run `/deploy` to Vercel on their go-ahead.

## Reference files
- `references/citation-rules.md` — the anti-hallucination discipline + source tiering. **Read first.**
- `references/neutrality.md` — the balanced-analysis discipline. **Read first (with citation-rules).**
- `references/native-language-research.md` — researching non-Anglophone companies in their own language.
- `references/research-plan-template.md` — the section/question set + depth scaling.
- `references/frameworks.md` — consulting frameworks, when to use each, how to visualize.
- `references/design-system.md` — fresh-build visual language, theming, layout, callout discipline, chart quality.
- `references/design-audit.md` — the Phase-5 critical design/UX audit (checklist + multi-agent option).
- `references/build-deploy.md` — Next.js 16 scaffold, gotchas, build, Vercel handoff.
- `assets/components.md` — interactive chart + content component reference snippets.
- `assets/globals.css.txt` — reference CSS tokens to adapt (not copy verbatim).
- `scripts/check-links.mjs` — the build-time citation gate. Copy into each project.
- `scripts/balance-check.mjs` — the neutrality + native-language gate. Copy into each project.

## Safety & integrity (always)
- **Neutral by default.** Compile and weigh evidence; do not advocate. No loaded adjectives, no cherry-picking, no burying the counter-case. The goal is to let the reader conclude. (`references/neutrality.md`)
- Critical/negative claims must be **attributed** ("per {source}, …"), framed as analysis, never stated as bald fact about the company. The same attribution rigor applies to **positive** claims — a glowing claim with no source is as much a problem as an unsourced attack.
- For non-Anglophone companies, **research in the native language** — English-only coverage is incomplete and skews toward an outsider/Western framing. (`references/native-language-research.md`)
- Ship the **"Where this case study may be wrong"** callout (uncertain claims, estimates vs. disclosed figures).
- Private-company financials are usually estimates — label them so.
- No fabricated quotes, numbers, or URLs. Ever. No fabricated or unfaithful translations.
