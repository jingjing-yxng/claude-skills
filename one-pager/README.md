# one-pager

A Claude Code skill that generates a single-page A4 editorial pitch summary from any URL.

Give Claude a website — your candidacy page, a company site, a personal portfolio, a product landing page — and it produces a self-contained `.html` file you open in a browser and print to PDF. No build step, no install.

The aesthetic is editorial and serious by default (think *FT* supplement, not landing page). The palette adapts to the source brand. The structure stays consistent so every one-pager you make feels composed instead of generic.

---

## What it produces

Two reference one-pagers ship with the skill. Same structure, palette adapted per subject:

<table>
<tr>
<td width="50%" align="center">
  <a href="reference/page.html"><img src="screenshots/jordan-park.png" alt="Jordan Park — Senior PM candidate one-pager" /></a>
  <br />
  <b>Candidacy</b> — navy + purple
  <br />
  <a href="reference/page.html"><code>reference/page.html</code></a>
</td>
<td width="50%" align="center">
  <a href="examples/cordial-ai.html"><img src="screenshots/cordial-ai.png" alt="Cordial AI — startup sales one-pager" /></a>
  <br />
  <b>Company sales</b> — teal + amber
  <br />
  <a href="examples/cordial-ai.html"><code>examples/cordial-ai.html</code></a>
</td>
</tr>
</table>

Both are single self-contained HTML files. Clone the repo and open them in any browser to see them live, or print to PDF via Cmd+P.

---

## Install

```bash
git clone https://github.com/jingjing-yxng/one-pager-skill.git ~/.claude/skills/one-pager
```

That's it. Claude Code auto-loads skills from `~/.claude/skills/` on next session.

To uninstall:

```bash
rm -rf ~/.claude/skills/one-pager
```

---

## Use

In a Claude Code chat:

```
make a one-pager for https://example.com
```

Or:

```
/one-pager https://example.com
```

Claude will:
1. Fetch the URL and read it
2. Classify the subject (candidacy / company / portfolio / product / proposal)
3. Extract the brand palette from the source
4. Write a self-contained `.html` file to `~/Desktop/onepagers/<slug>.html`

Then open the file:

```bash
open ~/Desktop/onepagers/<slug>.html
```

→ opens in your browser → Cmd+P → **Destination: Save as PDF** → done.

---

## What it handles

| Subject type | Pitch angle | Example use |
|---|---|---|
| **Candidacy** | Why this person is the right pick | Senior role application, fellowship, residency |
| **Company** | What they do, selling point, differentiator | Sales brief for a B2B startup |
| **Portfolio** | Showcase the person — achievements, range | Personal site → handout for networking |
| **Product** | What it does, who it's for, why it wins | Product brief for a launch |
| **Proposal** | What + why now + what gets done | Initiative pitch, grant supplement |

---

## Edit after generation

Once the file is written, you can ask Claude to change anything:

```
make the app icons smaller, 9mm instead of 12mm
delete the supporting artifacts section
change the primary color to teal
rewrite pillar 2 to focus on team building instead
the close paragraph is too long, cut to 1 sentence
```

Claude edits the file in place. No re-generation needed.

---

## Customize the palette by hand

Every generated file has a single block at the top of the inline `<style>` you can edit directly:

```css
:root {
  --primary: #0e2a52;       /* main brand color */
  --accent:  #6e2b86;       /* secondary accent */
  /* ...everything else stays */
}
```

Swap those two hex codes, refresh the browser. That's the whole palette adaptation.

---

## How it works

The skill consists of two reference documents Claude reads on every invocation:

- [`SKILL.md`](SKILL.md) — the workflow: when to trigger, how to ingest a source, how to extract palette, where to save output, what to report back
- [`SPEC.md`](SPEC.md) — the format reference: section schema, voice rules, length budgets per slot, optical-balance tuning, the editorial choices that make the format feel composed

Reading these is non-negotiable for the skill — the output quality drops sharply if Claude skips them.

---

## Why this format

A one-pager is **a printed supplement to something larger** — a website, a deck, a portfolio. It's the executive-summary handout. The footer always points back to the canonical thing.

The format works because:

- **A4, one page, no scrolling.** The constraint forces editorial discipline. If it doesn't fit, the writing wasn't tight enough.
- **Three pillars + commitments + profile + close.** A clear argumentative structure, not a list of facts.
- **Editorial typography** (Newsreader / Inter / JetBrains Mono). Reads as considered, not marketing.
- **The signature rule** (a 2px primary bar with an accent stub). Quiet branding.
- **Specific over impressive.** "$12M ARR in 20 months" beats "rapid growth." The format rewards quantification and punishes vagueness.

If you'd rather write the same output by hand, [`SPEC.md`](SPEC.md) is a complete typography + content brief — the skill is just an automation layer on top.

---

## Requirements

- [Claude Code](https://docs.anthropic.com/en/docs/claude-code) installed and configured
- Internet connection on first render (fonts load from Google Fonts CDN; cached after that)
- A modern browser (Chrome, Safari, Firefox) for printing to PDF

No Node, no npm, no build step.

---

## License

MIT — see [LICENSE](LICENSE).

---

## Credits

Built by Xiaohan Yang. Editorial aesthetic inspired by print supplements from *The Economist*, *The Browser*, and Apple's product briefs.
