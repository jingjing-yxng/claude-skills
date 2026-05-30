#!/usr/bin/env node
// Neutrality + native-language gate (WARN-only; does not block the build).
// Reads public/sources.json and reports:
//   - overall stance mix (supporting / critical / neutral)
//   - per-section stance mix, flagging one-sided AND heavily-skewed sections
//   - home-language share AND total non-English share
//   - translation-integrity: non-English source quoted but no quoteOriginal
//
// IMPORTANT: this validates the EVIDENCE BASE (the source mix) only. It cannot
// see prose. Whether the writeup gives both sides equal *words* is the job of
// the Phase-5 human neutrality read-through.
//
// Non-Anglophone enforcement fires AUTOMATICALLY: it triggers when the manifest's
// top-level `anglophone` is false, or `homeLang` is set, or any source carries a
// non-English `lang`. The --non-anglophone flag is only a manual override.
//
// Manifest shape:  { "company": "...", "homeLang": "zh", "anglophone": false, "asOf": "...", "sources": [ … ] }
//
// Usage: node scripts/balance-check.mjs [path] [--non-anglophone] [--min-native=0.33] [--skew=0.8]

import { readFile } from "node:fs/promises";

const argv = process.argv.slice(2);
const PATH = argv.find((a) => !a.startsWith("--")) || "public/sources.json";
const FORCE_NON_ANGLO = argv.includes("--non-anglophone");
const num = (flag, dflt) => {
  const a = argv.find((x) => x.startsWith(flag + "="));
  return a ? Number(a.split("=")[1]) : dflt;
};
const MIN_NATIVE = num("--min-native", 0.33);
const SKEW = num("--skew", 0.8); // one stance > 80% of decisive sources => warn

const raw = await readFile(PATH, "utf8").catch((e) => {
  console.error(`Cannot read ${PATH}: ${e.message}`);
  process.exit(2);
});
let manifest;
try {
  manifest = JSON.parse(raw);
} catch (e) {
  console.error(`Bad JSON in ${PATH}: ${e.message}`);
  process.exit(2);
}
const sources = Array.isArray(manifest) ? manifest : manifest.sources;
if (!Array.isArray(sources)) {
  console.error("No `sources` array in manifest.");
  process.exit(2);
}

const norm = (s) => (s || "").toLowerCase().trim();
const isEn = (l) => {
  const v = norm(l);
  return !v || v === "en" || v === "english" || v.startsWith("en-");
};

// Home language(s) from manifest.homeLang (string or array); ignore English entries.
const homeLangs = []
  .concat(manifest.homeLang || [])
  .map(norm)
  .filter((l) => l && !isEn(l));

const anyNonEn = sources.some((s) => !isEn(s.lang));
const nonAnglo =
  FORCE_NON_ANGLO || manifest.anglophone === false || homeLangs.length > 0 || anyNonEn;

// Normalize stance, tolerating common synonyms so a mis-tag can't silently slip the gate.
const STANCE_SYN = {
  supporting: "supporting", support: "supporting", positive: "supporting", pro: "supporting", bull: "supporting", bullish: "supporting", favorable: "supporting",
  critical: "critical", negative: "critical", con: "critical", bear: "critical", bearish: "critical", unfavorable: "critical", skeptical: "critical",
  neutral: "neutral", mixed: "neutral", factual: "neutral",
};
const stanceOf = (s) => STANCE_SYN[norm(s.stance)] || "untagged";
const sectionOf = (s) => s.section || "(unassigned)";
const isHomeLang = (s) =>
  homeLangs.length ? homeLangs.includes(norm(s.lang)) : !isEn(s.lang);

const warnings = [];
const tally = (arr) => {
  const t = { supporting: 0, critical: 0, neutral: 0, untagged: 0 };
  for (const s of arr) t[stanceOf(s)]++;
  return t;
};

const overall = tally(sources);
const homeCount = sources.filter(isHomeLang).length;
const nonEnCount = sources.filter((s) => !isEn(s.lang)).length;
const homeShare = sources.length ? homeCount / sources.length : 0;
const nonEnShare = sources.length ? nonEnCount / sources.length : 0;

console.log(`\n=== Balance & native-language report (${sources.length} sources) ===`);
console.log(
  `Mode: ${nonAnglo ? "NON-ANGLOPHONE" : "Anglophone"}` +
    (homeLangs.length
      ? ` · home language(s): ${homeLangs.join(", ")}`
      : " · home language: not declared")
);
console.log("(Checks the source mix only — prose balance is the human read-through's job.)");
if (nonAnglo && !homeLangs.length)
  warnings.push(
    'Non-Anglophone company detected but `homeLang` not set — add e.g. "homeLang":"zh" so native share is measured against the home language, not just any non-English source.'
  );

console.log("\nOverall stance mix:");
console.log(
  `  supporting ${overall.supporting} · critical ${overall.critical} · neutral ${overall.neutral}` +
    (overall.untagged ? ` · UNTAGGED ${overall.untagged}` : "")
);
if (overall.untagged)
  warnings.push(`${overall.untagged} source(s) have an unrecognized/empty \`stance\` — fix so balance can be measured.`);
if (overall.supporting === 0) warnings.push("No supporting sources overall — is the positive case represented?");
if (overall.critical === 0) warnings.push("No critical sources overall — the piece is one-sided. Run disconfirming searches.");

// Per-section
const bySection = new Map();
for (const s of sources) {
  const k = sectionOf(s);
  if (!bySection.has(k)) bySection.set(k, []);
  bySection.get(k).push(s);
}
console.log("\nPer-section stance mix:");
for (const [sec, arr] of bySection) {
  const t = tally(arr);
  console.log(
    `  ${sec}: +${t.supporting} / −${t.critical} / ~${t.neutral}` +
      (t.untagged ? ` / ?${t.untagged}` : "") + ` (n=${arr.length})`
  );
  if (arr.length >= 2 && t.critical === 0)
    warnings.push(`Section "${sec}" has 0 critical sources — add the counter-case.`);
  if (arr.length >= 2 && t.supporting === 0)
    warnings.push(`Section "${sec}" has 0 supporting sources — add the case-for.`);
  // Skew: among decisive (supporting+critical) sources, one side dominates.
  const decisive = t.supporting + t.critical;
  if (decisive >= 4) {
    const maxShare = Math.max(t.supporting, t.critical) / decisive;
    if (maxShare > SKEW)
      warnings.push(
        `Section "${sec}" is skewed (${Math.round(maxShare * 100)}% of decisive sources on one side) — broaden the thin side.`
      );
  }
}
if (bySection.size === 1 && bySection.has("(unassigned)"))
  warnings.push("All sources are unassigned to a section — set the `section` field so the per-section balance gate works.");

// Native language
console.log(
  `\nHome-language sources: ${homeCount}/${sources.length} (${(homeShare * 100).toFixed(0)}%)` +
    `   ·   any non-English: ${nonEnCount}/${sources.length} (${(nonEnShare * 100).toFixed(0)}%)`
);
if (nonAnglo && homeShare < MIN_NATIVE)
  warnings.push(
    `Home-language share ${(homeShare * 100).toFixed(0)}% is below the ${(MIN_NATIVE * 100).toFixed(
      0
    )}% bar for a non-Anglophone company — do more in-language research (home language specifically, not just any non-English source).`
  );

// Translation integrity
const badTranslation = sources.filter(
  (s) => !isEn(s.lang) && s.quote && !(s.quoteOriginal && String(s.quoteOriginal).trim())
);
if (badTranslation.length)
  warnings.push(
    `${badTranslation.length} non-English source(s) have a translated quote but no quoteOriginal — translation cannot be verified. Add the original text (ids: ${badTranslation
      .map((s) => s.id)
      .slice(0, 8)
      .join(", ")}${badTranslation.length > 8 ? ", …" : ""}).`
  );

console.log("\n" + "-".repeat(60));
if (warnings.length) {
  console.log(`⚠️  ${warnings.length} balance warning(s):`);
  for (const w of warnings) console.log("  • " + w);
  console.log("\nThese are warnings, not build failures. Address them before handoff.");
} else {
  console.log("✅ No balance warnings. Source mix and native-language coverage look reasonable.");
  console.log("   (Still do the Phase-5 human read-through for prose balance.)");
}
