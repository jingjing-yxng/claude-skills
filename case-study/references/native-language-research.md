# Native-Language Research

For any company whose home market is not primarily English-speaking, English-only research is **incomplete and biased** — it over-weights Western outsider framing and misses the richest, most current, most candid sources. You MUST run a substantial native-language research pass.

## When this applies

- **Applies:** company HQ'd / primarily operating in a non-Anglophone market — China, Japan, Korea, Germany, France, Spain, Italy, Brazil, Latin America, the Arab world, India (regional languages + Hindi), Russia, etc.
- **Default-off:** US, UK, Canada, Australia, New Zealand, Ireland, and other primarily-English markets (still check for relevant non-English sources if the company has a big non-English market).
- **Dual-language companies:** many non-US companies publish polished English investor/PR material but their *real* product coverage, regulatory filings, founder interviews, and user community live in the native language. Use the English material for the official line; use the native material for depth, candor, and the domestic debate. Note the gap when the two diverge.

## What to do

1. **Identify the language(s).** Home-market language plus any others where the company has major presence.
2. **Search in-language with native terms.** Translate your query intents into native search terms (company's native name, product native names, native words for "funding/valuation/lawsuit/criticism/layoffs/market share/review"). Use the native company name — e.g. search 月之暗面 / Kimi, not only "Moonshot AI."
3. **Use native sources & platforms.** Local press, local regulatory/registry filings, local financial media, founder interviews on local podcasts/video, and local community platforms (e.g. for China: 36氪, 晚点 LatePost, 虎嗅, 财新 Caixin, 第一财经, 知乎 Zhihu, 雪球 Xueqiu, Weibo, V2EX, official 公众号; for Japan: Nikkei 日経, ITmedia, note; Korea: Naver, 전자신문; etc.). Apply the same Tier-1/2/3 rubric in the native ecosystem (Caixin/Nikkei ≈ Tier-2; Zhihu/Weibo ≈ Tier-3 sentiment).
4. **Run native-language disconfirming queries.** This is mandatory, not optional: search the native words for criticism / controversy / lawsuit / layoffs / scandal / failure / overhyped — not only official or neutral coverage. Domestic criticism, controversies, and skepticism are often *only* in-language and are exactly what English coverage misses. A native pass that surfaces only positive/official sources has failed.
5. **Read in-language, then translate carefully.** Capture the **original-language quote** (`quoteOriginal`) AND a faithful English translation (`quote`). Tag the source `lang`. Never present a translation as if it were the original wording, and never paraphrase loosely on a sensitive/critical quote — translate precisely or flag it.
6. **Show the original on the site, co-visibly.** Render quotes in English (translated) WITH the original-language text shown alongside (not buried in a collapsed toggle) and a "translated" note — the original is the verifiable text; the translation is yours. Use the `QuoteCard` pattern in `assets/components.md`.

## Record it in the manifest
Set the top-level `homeLang` and `anglophone:false` in `public/sources.json` (see `citation-rules.md`). This is what makes native-language enforcement automatic — `balance-check.mjs` then measures the home-language share against `homeLang` specifically and warns if it's too thin, with no flag needed. Forgetting `homeLang` itself produces a warning.

## Unit-translation pitfalls (mis-scaled figures are a classic, costly error)
Always reconcile a translated figure against the source's own digits before trusting it. Common large-number units:

| Language | Unit | Value | Note |
|---|---|---|---|
| Chinese | 万 / 亿 | 10,000 / 100,000,000 | 1亿 = 100M; 10亿 = 1B (not "10 billion") |
| Japanese | 万 / 億 / 兆 | 10,000 / 100,000,000 / 1,000,000,000,000 | 1億 = 100M |
| Korean | 만 / 억 / 조 | 10,000 / 100,000,000 / 1,000,000,000,000 | 1억 = 100M; 1조 = 1T |
| Indian | lakh / crore | 100,000 / 10,000,000 | ₹1 crore = 10M; ₹100 crore = 1B |

Also watch for machine-translation artifacts and currency confusion (RMB/CNY vs USD, ¥ ambiguity between JPY and CNY). Convert and label the currency explicitly.

## Quality bar
- A non-Anglophone case study where the Sources page is ~all English-language has failed this requirement. `balance-check.mjs` reports the home-language share (and total non-English share); for a non-Anglophone company a meaningful fraction of sources (rule of thumb: a third or more, weighted toward the domestic debate) should be in the **home language specifically**.
- Respect that domestic and Western framings can legitimately differ — present both rather than treating the English framing as the neutral default.
