# Build & Deploy

## Preconditions
This skill assumes: **outbound network access** (for Phase-2 web research AND for `check-links.mjs`, which fetches every cited URL), a working **Node/npm** toolchain, and — only for the deferred deploy step — **Vercel auth**. Run both `check-links.mjs` and `balance-check.mjs` from the **project root** so the default `public/sources.json` path resolves. If the environment is offline, the research and link-check phases cannot run — surface that rather than shipping unverified citations.

## Scaffold (fresh project per run)

Target: `~/Desktop/projects/case-study-{company-slug}/`. Abort if it already exists (don't clobber a prior run — pick `-2` or ask).

Use the latest Next.js with App Router + TypeScript + Tailwind. **The scaffold MUST be non-interactive** — this runs unattended, so any interactive prompt will hang the whole one-shot.

```bash
cd ~/Desktop/projects
# --yes accepts all defaults non-interactively. Run, then VERIFY it didn't prompt or error.
npx --yes create-next-app@latest case-study-{slug} --ts --app --tailwind --src-dir --import-alias "@/*" --yes
```

Caveats — reconcile flags with the **installed** create-next-app version before relying on them (they change between majors):
- Do **not** assume `--eslint` / `--no-eslint` / `--no-turbopack` exist or behave the same across versions. Recent versions prompt for the linter and may default Turbopack on. If `--yes` isn't honored or a flag is rejected, run `npx create-next-app@latest --help` first and use the flags that version actually documents.
- If you pin a version for reproducibility (`create-next-app@16`), make sure the Next-16 gotchas below match what's installed; if you use `@latest`, re-check that version's docs.
- After scaffolding, confirm the app builds clean (`npm run build`) **before** writing any content — catch scaffold issues immediately, not after 6 sections.

Keep dependencies minimal — like the reference build, you should need essentially only `next`, `react`, `react-dom`, and Tailwind. **Charts are hand-rolled SVG; do NOT add Recharts/D3/Chart.js** (they add bundle weight and React 19 / Next 16 compat risk, and undercut the one-shot reliability goal).

## ⚠️ Next.js 16 has breaking changes

This is the single biggest build risk. Next.js 16 differs from training-data Next.js (App Router APIs, async params, caching, config, metadata). **Before writing any code, read the relevant guide in `node_modules/next/dist/docs/`** in the freshly scaffolded project. Heed deprecation notices. The reference project's `AGENTS.md` exists precisely because of this. Don't assume `app/` conventions from memory.

Common gotchas to verify against the installed version:
- `params`/`searchParams` may be async (await them).
- `metadata` export API and `next/font` usage.
- Client components need `"use client"` — all interactive charts and toggles do; server components (PageHeader, Callout, Pill, QuoteCard, Cite, CaseForAgainst) must NOT be marked client.
- Tailwind v4 uses `@tailwindcss/postcss` + CSS-first config; no `tailwind.config.js` of the old shape.

## Project conventions

- `src/app/{section}/page.tsx` per section (file-based routing).
- `src/components/` for the design-system primitives; `src/components/charts/` for interactive SVG charts.
- **Citation manifest lives in TWO places, intentionally:**
  - `src/data/sources.json` — imported by components via the stable alias `@/data/sources.json` (depth-proof; never breaks when components are nested under `src/components/charts/`).
  - `public/sources.json` — a copy the checker scripts read by default. Keep them in sync (write both, or symlink/copy `public/sources.json` from `src/data/sources.json` as a build step). Do NOT import via brittle relative climbs like `../../public/sources.json`.
- `research/NN-section.md` — raw research notes (not served); `research/analysis.md` — the persisted Phase-3 framework output Phase 4 renders from.
- Add a project `CLAUDE.md` / `AGENTS.md` noting the Next 16 caveat for future edits.

## Emoji favicon (the browser-tab icon)
Give every case study a tab icon that's a single emoji evoking the company (product, industry, or name). Next.js App Router auto-detects `src/app/icon.svg` and emits the `<link rel="icon">` — no `metadata` wiring needed. Draw the emoji as SVG text so it's crisp and dependency-free:

```svg
<!-- src/app/icon.svg  (emoji chosen per company, e.g. 🌑 Moonshot, 🎵 Spotify, 💳 Stripe, 🛰️ a satellite co.) -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <text x="50" y="50" font-size="84" text-anchor="middle" dominant-baseline="central">🌑</text>
</svg>
```

Then **delete the scaffold's default `src/app/favicon.ico`** — if it remains, browsers may show Next's default logo instead of the emoji. (The emoji glyph is rendered by the viewer's OS, so it can look slightly different per platform; that's expected and fine.)

## Phase 5 verification (must pass before handoff)

1. **Build:** `npm run build` — fix all type/build errors.
2. **Link check:** copy `scripts/check-links.mjs` from the skill into the project, then (from project root):
   ```bash
   node scripts/check-links.mjs
   ```
   It reads `public/sources.json`, requests every URL, and exits non-zero on 404/410/5xx, timeout, or a deep link that collapsed to the site root/locale. Fix or remove those. 429 (rate-limit), 401/403 (auth/paywall), and cross-host redirects → WARN only: verify manually, do NOT auto-delete legitimate paywalled primary sources.
3. **Balance check:** copy `scripts/balance-check.mjs` from the skill into the project, then:
   ```bash
   node scripts/balance-check.mjs
   ```
   Non-Anglophone enforcement is **automatic** (it reads `anglophone`/`homeLang`/non-English `lang` from the manifest — no flag needed; `--non-anglophone` is only a manual override). It reports the supporting/critical/neutral stance mix overall and per section, plus home-language and non-English shares, and warns on one-sided or heavily-skewed sections, missing `section`/`homeLang`, unverifiable translations, or thin home-language coverage. Warnings don't block the build — but address them before handoff. Remember: this checks the **evidence base**, not prose balance.
4. **Neutrality read-through:** re-read each section once as a fan, once as a skeptic; strip editorializing, ensure both sides are present and fairly weighted in the *prose* (not just the source list).
5. **Citation spot-check:** open a sample of cited pages (scale with source count — ~10% or 5, whichever is larger); confirm they actually support the claim; for translated quotes, confirm the translation matches `quoteOriginal`.
6. **Run it:** `npm run dev`, give the user the `localhost` URL.

## Handoff (STOP here)

Report to the user:
- Company + as-of date.
- Section list.
- Source count, broken down by tier (e.g. "41 sources: 18 Tier-1, 17 Tier-2, 6 Tier-3").
- **Stance mix** (supporting / critical / neutral) and **home-language share** (e.g. "stance 16/15/10; 38% Chinese-language sources").
- Any flagged uncertainties / estimates / contested questions.
- The local URL.
- "Review it; say the word and I'll `/deploy` to Vercel."

**Do not deploy without the user's go-ahead.** When they approve, use the `/deploy` skill (Vercel). Set the project name to `case-study-{slug}`; surface the production URL when done.
