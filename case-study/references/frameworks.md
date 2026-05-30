# Consulting Frameworks — when to use, how to visualize

Frameworks are scaffolding for *analysis*, not decoration. Use one only when you have the data to fill it AND it produces a real conclusion. An empty SWOT or a Five Forces with hand-wavy "medium" on every axis is worse than nothing. Each framework below maps to an interactive visual in `assets/components.md`.

## Always include

### Pyramid Principle (Minto) — structure, not a chart
Answer first. Every section and the site as a whole: state the conclusion, then the supporting arguments, then the evidence. The Executive Summary is the governing thesis; each section is a supporting argument; quotes/data are evidence. This is the backbone of "McKinsey-style."

### Porter's Five Forces — industry attractiveness
Use for the competitive landscape section. Rate each force (Low/Medium/High pressure) **with a sourced reason**, not a vibe.
- Threat of new entrants · Bargaining power of suppliers · Bargaining power of buyers · Threat of substitutes · Competitive rivalry.
- **Visual:** interactive Five Forces pressure diagram (center = industry, 5 nodes; click a force → reveals the rated pressure + the evidence sentence + source).

### Peer comparables — benchmarking
Required. Target vs. 3–5 named peers across the metrics that matter for the industry (revenue, growth %, gross margin, revenue multiple, key operational metric, positioning). **Visual:** sortable comparison table + grouped bar chart. Every cell sourced; estimates flagged.

## Use when the data supports it

### SWOT — internal/external snapshot
Quick synthesis. Only if each quadrant has 2–4 *specific, sourced* items (not "strong brand"). **Visual:** four-quadrant grid, each item a hover-for-source chip.

### Value Chain (Porter) — where value is created/captured
Good for understanding margin structure and make-vs-buy. **Visual:** horizontal stage flow; highlight the stages the company owns vs. outsources.

### BCG Growth-Share Matrix — portfolio (multi-product companies only)
Only for companies with distinct product/business lines you can size. Skip for single-product. **Visual:** 2×2 bubble chart (x = relative share, y = market growth, bubble = revenue).

### Ansoff Matrix — growth strategy
Classify the company's growth moves (market penetration / product dev / market dev / diversification). **Visual:** 2×2 with the company's initiatives plotted as labeled chips.

### 2×2 Positioning Map — competitive positioning
Pick the two axes that actually differentiate this market (e.g. breadth vs. depth, price vs. capability). Plot target + peers. **Visual:** interactive scatter; hover a point → company + the sourced basis for its placement.

### McKinsey 7S — organizational coherence
For the org/culture section, when analyzing execution capability. Strategy, Structure, Systems, Shared Values, Skills, Style, Staff — and whether they're aligned. **Visual:** 7-node hub diagram; click → the assessment + evidence.

### Unit Economics teardown — business model
For SaaS/subscription/marketplace. Walk the economics: price → gross margin → CAC → payback → LTV/CAC → NDR. **Visual:** a flow/waterfall with sourced or clearly-estimated numbers.

### Business Model Canvas — holistic model
Optional, for a one-glance model overview. Nine blocks. **Visual:** the canvas grid; keep it tight, source the key cells.

### Scenario analysis — forward view
For the forward view / open questions: present 2–3 scenarios (bull / base / bear) as branching *possibilities for the reader to weigh* — the conditions that would trigger each and what to watch — NOT a prediction you endorse. (Don't frame this as "the verdict": cardinal rule #2 forbids selling a conclusion.) **Visual:** branching cards or a simple decision tree.

## Neutrality in framework use
- Apply every framework even-handedly. A SWOT that's 80% strengths, a Five Forces that rates everything "favorable to the company," or a 2×2 that flatters the target's position is biased analysis dressed as rigor.
- Give weaknesses, threats, high-pressure forces, and unflattering positions the **same depth and sourcing** as the favorable cells.
- Frameworks organize evidence; they don't render verdicts. End each with what it shows *and* what it doesn't settle.

## Anti-patterns
- Framework soup: 8 frameworks, no thesis. Pick the 3–5 that drive the analysis.
- Fake precision: "Rivalry: High (7.5/10)" with no basis. Rate qualitatively, justify with a source.
- Decoration: a framework diagram that restates the prose without adding insight. Cut it.
- Forcing fit: BCG on a single-product company; 7S with no org data. Skip what you can't fill.
- One-sided framing: cherry-picking which framework to show because it makes the company look good (or bad). Choose by analytical fit, not by the conclusion it implies.
