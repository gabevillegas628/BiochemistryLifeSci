# Biochemistry Textbook — Project Handoff
*Last updated: 2026-06-05 | Orchestrated by Michael (god agent)*

---

## Project Overview

Open-source biochemistry course companion for Biochemistry for Life Sciences (694:395) at Rutgers University.
Audience: pre-med undergrads, MCAT-focused, clinical reasoning first.
Format: Markdown + MathJax. Licensed CC BY-NC-SA 4.0.

**Chapters:** 01–11 complete and in scope. Ch12 (electron-transport-chain) is incomplete — skipped entirely.

---

## COMPLETED ✅

### Task 1 — Fact-Check Reports
Flagged claims not conforming to literature or accepted biochemical values.
- `fact-check-ch01-04.md`
- `fact-check-ch05-08.md`
- `fact-check-ch09-11.md`

### Task 2 — References Appended
Scholarly `## References` sections added to the end of each chapter (ch01–11).
Verified present in all 11 chapter files.

### Task 3 — Problem Sets Written
6–8 problems per chapter, ~50% synthesis, no answers.
- `problem-sets-ch01-04.md`
- `problem-sets-ch05-08.md`
- `problem-sets-ch09-11.md`

### Task 6 — Ambiguity Scans
Scanned for concepts used before being introduced.
- `ambiguity-ch01-04.md`
- `ambiguity-ch05-08.md`
- `ambiguity-ch09-11.md`

### Task 7 — Reference Verification (Oscar's audit)
Every citation in every chapter's `## References` section checked for accuracy.
Full results in `reference-verification.md`.
Key findings:
- 2 confirmed hallucinated citations removed (Bhatt DL, Bhatt AB — ch07 ref 11, ch08 ref 14)
- 1 probable hallucination replaced (ch06 ref 10 — Lim MJ → Suzuki et al., *Science* 2013)
- Berg 9th ed. coauthor Gatto GJ added across all affected chapters
- 2 citations flagged for manual PubMed verification (see below)

### Task 8 — Ambiguity Fixes Applied to Chapter Files
All suggestions from ambiguity reports applied directly to chapter files.
- Ch01–04: Ryan (32 fixes)
- Ch05–08: Oscar (combined with ref fixes; ~30 fixes)
- Ch09–11: Ryan (23 fixes)
Spot-checked and verified in actual files.

### Task 9 — Bad Reference Fixes Applied
Hallucinated citations removed, Berg coauthor corrected, Suzuki replacement inserted.
Applied across ch05–11 by Oscar.

### Task 10 — Fact-Check Corrections Applied to Chapter Files
All corrections from the fact-check reports applied directly to chapter files.
- Ch02–04: Toby (7 fixes — histidine charge logic, HbS codon, Mb CO affinity, 2,3-BPG charge count, activation energy values, platelet lifespan, Tabun aging)
- Ch05–08: Toby (8 fixes — amylopectin branching, oleic acid Tm, membrane potential values, pertussis toxin mechanism, PTEN parenthetical)
- Ch09–11: Toby (7 fixes — GLUT3 Km, glucokinase S₀.₅, ΔG°' values for pyruvate carboxylase and PEPCK, PDH cofactors, fumarase stereospecificity, Wernicke's triad description)

### Task 11 — Problem Sets Inserted into Chapter Files
`## Problem Set` section added to each chapter (before `## References`), verbatim from the problem-set files.
Applied to all ch01–11 by Andy.

### Task 12 — MathJax Chemical Formula Formatting
All chemical formulas reformatted to correct MathJax notation (`\text{CO}_2`, `\text{Ca}^{2+}`, etc.) across:
- Chapter files ch01–11 (Oscar — fully complete)
- Problem-set files: `problem-sets-ch01-04.md`, `problem-sets-ch05-08.md`, `problem-sets-ch09-11.md` (Andy — fully complete)

---

## INCOMPLETE / IN-PROGRESS ⚠️

### Answer Key (Task 4) — Partial
Three partial answer key files written, one question at a time to avoid API token limits:
- `answer-key-ch01-04.md` — 29 problems, fully worked (Jim-A) ✅
- `answer-key-ch05-08.md` — 32 problems, fully worked (Jim-B) ✅
- `answer-key-ch09-11.md` — 24 problems, fully worked (Jim-B) ✅

**MathJax pass on these three files: NOT YET DONE.** Ryan was assigned but had not started at handoff.

---

## DEFERRED 🔜

### Combine Step
Merge `answer-key-ch01-04.md`, `answer-key-ch05-08.md`, `answer-key-ch09-11.md` into a single `answer-key.md`.
Straightforward concatenation. Assign any available agent.

### Task 5 — Correlation Check
Verify every problem in the problem sets has a matching, correct solution in the answer key.
Output: `correlation-check-report.md`
**Blocked on:** combine step (needs `answer-key.md` to exist first).

### MathJax Pass on Answer Key Files
Run the same MathJax formula pass over the three answer key files (and `answer-key.md` once combined).
Ryan was assigned but not confirmed started at handoff.

---

## MANUAL ACTIONS REQUIRED 🙋

### Two Citations Flagged for PubMed Verification
Oscar left HTML comments `<!-- VERIFY: PubMed check needed -->` on these two citations:
1. **Ch01 ref 7** — Alberty RA. *Thermodynamics of biochemical reactions at specified pH.* J Biol Chem. 2005;280(39):33142–33150.
2. **Ch06 ref 12** — Bhatt DL (solo author citation) — details in `reference-verification.md`

These were not removed automatically because they could not be definitively confirmed as hallucinated. Search PubMed and either confirm or replace.

---

## File Summary

| File | Type | Status |
|------|------|--------|
| `01-thermodynamics.md` – `11-tca-cycle.md` | Chapter | ✅ Complete (all tasks applied) |
| `12-electron-transport-chain.md` | Chapter | ⏭️ Skipped (incomplete source) |
| `fact-check-ch01-04/05-08/09-11.md` | Report | ✅ Written (issues already applied) |
| `ambiguity-ch01-04/05-08/09-11.md` | Report | ✅ Written (fixes already applied) |
| `reference-verification.md` | Report | ✅ Written |
| `problem-sets-ch01-04/05-08/09-11.md` | Problems | ✅ Complete + MathJax clean |
| `answer-key-ch01-04/05-08/09-11.md` | Answer key | ⚠️ Written, MathJax not yet done |
| `answer-key.md` | Answer key | 🔜 Not created (combine deferred) |
| `correlation-check-report.md` | Report | 🔜 Not created (deferred) |
