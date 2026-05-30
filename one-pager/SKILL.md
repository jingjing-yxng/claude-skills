---
name: one-pager
description: Generate a single-page A4 editorial pitch summary ("one-pager") from any URL or pasted source. Use when the user asks to make/create/generate a one-pager, one-page brief, A4 summary, pitch handout, or single-page supplement — for a person (candidacy), a company (positioning), a personal portfolio (showcase), a product, or a proposal. Outputs a single self-contained HTML file the user can open in a browser and print to PDF — no build step, no install.
---

# One-pager

Generate a single-page A4 editorial pitch summary as a self-contained `.html` file. The aesthetic is fixed (editorial, serious, print-oriented); the palette adapts to the source. The output is one HTML file the user opens in a browser and prints to PDF.

## When to invoke

Trigger this skill when the user asks for:
- "make a one-pager for [URL]"
- "generate a one-page summary of [...]"
- "create an A4 brief / pitch supplement / handout for [...]"
- "/one-pager [url]" as a slash command

If the user provides only a description and no source, ask once for a URL or pasted content before proceeding.

## Inputs the user will give you

- A **URL** (most common) — a website you should fetch and read
- **Pasted content** — text the user gives directly
- **Both** — prefer URL for visuals/palette, pasted text for nuance on content
- Optional: explicit **subject classification** (e.g. "this is a company") or **palette override** (e.g. "use their teal #0c3b3b")

## Workflow

**One-shot generation.** Read source → classify → extract palette → write file. No intake approval gate; reasoning happens internally; the deliverable is the file.

### Step 1: Read the spec and the reference

Before generating anything, read these (they live next to this SKILL.md):

- `SPEC.md` — section schema, voice rules, length budgets, adaptation modes per subject type
- `reference/page.html` — the structural template. Copy its skeleton; replace content and palette.

These are non-negotiable. The skill produces low-quality output without them.

### Step 2: Ingest the source

- URL → use **WebFetch**. Read the page; note the brand palette (header background, logo color, hero accent), the logo file URL if present, and any tagline / hero copy.
- Pasted text → use directly.
- If the page is JS-heavy and WebFetch returns thin content, ask the user to paste the key sections.

### Step 3: Classify the subject

Pick exactly one. This determines the pitch angle for the rest of the workflow:

| Subject type | Pitch angle | Pillar mapping |
|---|---|---|
| **Candidacy** | Why this person is the right pick | What they'd deliver in the role |
| **Company** | What they do, selling point, differentiator | Core capabilities or value props |
| **Portfolio** | Showcase the person — achievements, pedigrees, range | Practice areas |
| **Product** | What it does, who it's for, why it wins | Core jobs the product does |
| **Proposal** | What + why now + what gets done | Initiative tracks |

If the source is ambiguous, default to whichever fits the dominant content. State your classification in the report (Step 7).

### Step 4: Extract palette

From the source, identify two saturated colors:

- **Primary** — usually the brand's main color. Replaces navy `#0e2a52` in the reference.
- **Accent** — secondary. Replaces purple `#6e2b86`. Used for kickers and the rule stub.

How to find them:
- Look at the source's header/nav background, primary CTA button, logo color
- If the page has CSS variables in `:root`, read them
- If the brand is monochrome, pick a darker tone for primary and use a neutral warm/cool for accent
- If you genuinely can't tell, keep the reference's navy + purple

Hard rules:
- **Primary must read white on it** (the navy chip label is white-on-primary). Test it. If primary is light, pick a darker shade from the same hue.
- **Don't use 3+ saturated colors.** The page's restraint is what makes it feel considered.
- **Don't use red as primary unless** the source is editorial/news — red as primary reads as a warning state.
- **Keep the warm cream neutrals** (`#e7e4dc` desk, `#f5f3ec` callout, `#ddd6c6` lines) unless the source brand is aggressively cool/blue-gray; in that case shift neutrals to cool grays.

Note the chosen palette in the inline `<style>` block — don't touch global CSS.

### Step 5: Generate content per the spec

Fill every section per `SPEC.md` §3 (intake checklist) and §5 (section schema):

1. **Header** — name + role/tagline + contact
2. **Thesis** — 35-60 words, the whole-page argument
3. **Three pillars** — exactly 3, parallel structure, period-ended titles
4. **Asymmetric callout** (optional) — one important meta-idea that doesn't fit the parallel pillars
5. **Concrete commitments** — 4-6 verb-led specifics (left column, bottom half)
6. **Profile / background** — 3-5 `term: evidence` definition entries (right column)
7. **Supporting artifacts** (optional) — 2 specific products/projects with icons
8. **Close** — 25-40 italic words, reaffirms thesis from a different angle
9. **Footer** — points to the canonical longer artifact

Apply `SPEC.md` §6 voice rules ruthlessly:
- Concrete over abstract
- Period-ended titles ("Mentoring builders." not "Mentoring builders")
- One verb per commitment
- No hedging ("hope to", "aim to", "would like to")
- Quantify when possible
- Name names

**No fabrication.** If you can't extract specific numbers, employer names, or artifact details from the source, leave them out. The spec's "Intake red flags" applies — flag to the user instead of inventing.

### Step 6: Write the file

Save to: **`~/Desktop/onepagers/<slug>.html`**

Where `<slug>` is a kebab-case name derived from the subject (e.g., `acme-co`, `jordan-park`, `cordial-ai`).

If `~/Desktop/onepagers/` doesn't exist, create it.

Requirements for the file:
- **Self-contained.** Single `.html` file. All CSS inlined via `<style>` tag. No external `.css` files.
- **Fonts via Google Fonts CDN** — include a `<link>` to the Newsreader, Inter, and JetBrains Mono families in `<head>`. Use the same weights/styles as `reference/page.html`.
- **Palette in the inline `<style>`** — define the per-subject primary and accent as CSS variables at the top of the `<style>` block so they're easy to swap by hand later.
- **Image handling**:
  - If the source has reachable image URLs (logo, hero, icons), reference them by full URL — they'll load when the file opens in a browser
  - For images the user must provide (their own headshot, etc.), use a relative path like `./assets/<name>.png` and tell them where to put it
  - Avoid base64-inlined images unless small (icons under 5kb) — keeps the file readable
- **Print-ready**. `@page { size: A4; margin: 0 }` and screen styles must both work. Test that Cmd+P in Chrome produces a clean single A4 page.
- **Inline-editable**. Keep content blocks grouped logically (pillars together, commitments together) so the user can find and edit text without hunting.

### Step 7: Report back

Tell the user:

```
Saved: ~/Desktop/onepagers/<slug>.html

Subject type: [candidacy / company / portfolio / product / proposal]
Palette: primary #xxxxxx, accent #xxxxxx (derived from [what])
Assets I referenced by URL (will load from the source site):
  - [list]
Assets you need to add locally (if any):
  - [list with destination paths]

To use:
  open ~/Desktop/onepagers/<slug>.html
  → opens in your default browser
  → Cmd+P → Destination: Save as PDF → Save

If anything looks off (icon sizes, text length, color), just tell me and I'll edit the file directly.
```

## After generation — edits the user may request

The user CAN and WILL ask for changes after the file is written. Treat the .html as fully editable. Common requests:
- Resize an icon ("make the app icons smaller, 9mm instead of 12mm")
- Cut a section ("delete the supporting artifacts section entirely")
- Rewrite content ("change pillar 2 title to X and shorten the body")
- Swap palette ("try teal as primary instead")
- Move blocks ("put the logo strip above the background list")

Apply these as `Edit` calls on the .html file. Don't re-generate from scratch unless the user asks.

## Constraints

- **A4, one page.** If content overflows, cut content — don't shrink fonts. Word budgets in SPEC §3 exist for this reason.
- **Editorial aesthetic is fixed.** The Newsreader + Inter + JetBrains Mono trio, the per-section structure, the rule mark, the navy chip labels — these stay. Only the palette adapts.
- **Don't ship the user's PII into a public artifact.** If the user is generating a one-pager about a third party from a public website, the content is fair game (it's already public). If they paste private info, treat it as private.
- **Print fidelity is on you.** The output must print as one clean A4 page in Chrome's Save-as-PDF. Keep `@page { size: A4; margin: 0 }`, use mm units throughout, and don't introduce overflow.

## Files in this skill

- `SKILL.md` — this file
- `SPEC.md` — detailed format spec, read this every time
- `reference/page.html` — anonymized reference implementation, fully self-contained
- `reference/assets/` — placeholder images used by the reference (shield, icons, logos)
