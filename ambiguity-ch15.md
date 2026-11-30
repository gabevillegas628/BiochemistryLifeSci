# Ambiguity Scan: Chapter 15 (Fatty Acid Metabolism)

Scanned 2026-11-30, against chapters 01–14 and the chapter itself, including its Worked Problems and Problem Set.

**Rule:** Every concept or term used in a chapter must have been introduced either earlier in that chapter or in a previous chapter. Cross-references ("Chapter N covered this") must point to something that chapter actually covers.
**Gap type:** *small* = a parenthetical or a clause fixes it. *large* = needs a new sentence or short paragraph.
**Backlog:** `Docs/backlog.md` has no Chapter 15 items, so nothing here duplicates it.

Line numbers refer to `15-fatty-acid-metabolism.md` as of commit `6bfa4e8`, after the fact-check corrections.

**Status (2026-11-30):** All 13 items have been applied to Chapter 15. For item 10, the hint was reworded; Chapter 7 was left unchanged. The "Other Chapters" notes at the end are still open.

---

## Summary

Chapter 15 is in good shape. Almost every new term is defined where it is first used, and most of the many links back to Chapters 1–14 check out. The scan found **13 items**:
- **One large gap.** Worked Problem A expects students to identify primary carnitine deficiency, but the chapter never says where carnitine comes from.
- **Four cross-references** that overstate what the earlier chapter covered.
- **Eight undefined terms**, each fixable with a short gloss.

Separately, **three issues in other chapters** turned up along the way.

All 8 problems in the Problem Set can be answered from Chapters 1–15 once items 06 and 13 are fixed.

---

## 01: "Chapter 14 ended with a limitation"
**Location:** The Big Picture, first sentence (line 17)
**Gap type:** small
**Issue:** Chapter 14 does make the point that glycogen stores are small: it says roughly 100–120 g in liver and that stores last 12–16 hours of fasting (Chapter 14, lines 23–27). But that point comes near the start of the chapter. Chapter 14 actually *ends* with a forward teaser about fat mobilization. A student flipping back to the end of Chapter 14 won't find the limitation.
**Suggested fix:** "Chapter 14 showed a limitation."

---

## 02: "Group-transfer potential" used as a term
**Location:** Transport: The Carnitine Shuttle (line 107)
**Gap type:** small
**Issue:** "The ester bond linking the acyl group to carnitine's hydroxyl has an unusually high **group-transfer potential**." Chapter 9 explains the underlying idea: thioesters are "high-energy" bonds comparable to ATP's, and ATP sits mid-hierarchy as a phosphoryl donor (Chapter 9, lines 186, 224, 266). But Chapter 9 never uses the phrase "group-transfer potential", so the term is new here.
**Suggested fix:** "...has an unusually high group-transfer potential (it is a 'high-energy' bond in the Chapter 9 sense, giving up its acyl group about as readily as the thioester in acyl-CoA)..." This could then replace the second half of the sentence, which currently repeats the comparison to the thioester.

---

## 03: Where carnitine comes from (needed for Worked Problem A)
**Location:** The Carnitine Shuttle section (lines 97–113), and Worked Problem A (lines 461–478)
**Gap type:** large
**Issue:** The chapter explains how carnitine works *inside* the mitochondrion. It never says that cells have to take carnitine up from the blood, or that the kidney recovers it from the urine. Worked Problem A(a) then asks students to "identify the most likely defect" in Child 1 from three clues: low plasma carnitine, all acylcarnitines low, and inappropriately high urinary carnitine. The answer (primary carnitine deficiency, a defect in the plasma membrane carnitine transporter OCTN2) depends on exactly those missing facts. The only carnitine deficiency the chapter mentions is the *secondary* one in MCAD deficiency (line 315). As written, a student can't reach the answer by reasoning, only by recognizing the pattern.
**Suggested fix:** Add two or three sentences at the end of the carnitine shuttle section, for example: *"Carnitine comes partly from the diet (especially meat) and partly from synthesis in the liver and kidney. Most other tissues can't make it, so they import it from the blood through a plasma membrane carnitine transporter, and the kidney uses the same transporter to recover filtered carnitine from the urine. A defect in that transporter, called primary carnitine deficiency, starves heart and muscle of carnitine while carnitine is lost in the urine."* Worked Problem A then becomes a genuine reasoning exercise.

---

## 04: "Chapter 11 briefly described the three-step conversion"
**Location:** Odd-Chain Fatty Acids (line 200)
**Gap type:** small
**Issue:** Chapter 11 (line 339) describes the propionyl-CoA route as two arrows: propionyl-CoA carboxylase → methylmalonyl-CoA → succinyl-CoA (B12-dependent). It never mentions the epimerase, so the claim that Chapter 11 described "the three-step conversion" isn't quite right. Students who go back to check will count two steps.
**Suggested fix:** "Chapter 11 briefly described the conversion to succinyl-CoA, and here it is in full. There are actually three steps:"

---

## 05: Biotin mechanism attributed to Chapter 10
**Location:** Odd-Chain Fatty Acids, step 1 (line 202), and The Committed Step: Acetyl-CoA Carboxylase (line 382)
**Gap type:** small
**Issue:** "The mechanism is the same as pyruvate carboxylase (Chapter 10): biotin is carboxylated using ATP, then hands the carboxyl group to the substrate." Chapters 9 and 10 only say "biotin carries CO₂" (Chapter 9, line 196; Chapter 10, line 423). They never describe the two-stage mechanism. Chapter 15 is the first place that does, which is fine, but the sentence presents it as review. Line 382 ("the one you've now seen twice") is accurate, because by then the reader *has* seen it at line 202.
**Suggested fix:** "Pyruvate carboxylase (Chapter 10) works the same way. Biotin is first carboxylated using ATP, and then hands the carboxyl group to the substrate."

---

## 06: Megaloblastic anemia, folate and homocysteine
**Location:** Odd-Chain Fatty Acids (line 206). The same ideas recur in The MCAT Angle (line 453) and Problem 4(c) (line 592).
**Gap type:** small
**Issue:** "B12 deficiency and folate deficiency both cause the same megaloblastic anemia, and both raise homocysteine, but only B12 deficiency raises methylmalonic acid." None of the three ideas has been introduced:
- "Megaloblastic anemia" appears nowhere in Chapters 1–14.
- Folate is mentioned only in passing.
- Homocysteine appears once in Chapter 9, as the end product of SAM (line 192), with no link to either vitamin.

Students can memorize the contrast, but they have no basis for *why* the two deficiencies look alike. Problem 4(c) asks for the test that tells them apart, and it relies entirely on this sentence.
**Suggested fix:** Add one sentence before the contrast: *"Folate and B12 work together in two jobs: making the DNA building blocks that dividing cells need, and recycling homocysteine back to methionine. A shortage of either one stalls cell division in the bone marrow, which releases large, immature red cells (megaloblastic anemia), and lets homocysteine build up."* The existing sentence then makes sense as written.

---

## 07: "Conjugated diene" not defined
**Location:** Unsaturated Fatty Acids: Double Bonds at Even-Numbered Positions (line 190)
**Gap type:** small
**Issue:** "Hydratase can't handle this **conjugated diene**." The term isn't defined anywhere, and the sentence before it ("two double bonds next to each other") could be read as two directly adjacent double bonds (C=C=C). Fact-check nuance 12 raised the same point.
**Suggested fix:** "...the result is two double bonds separated by a single bond (a **conjugated diene**): a trans-Δ², cis-Δ⁴-dienoyl-CoA. Hydratase can't handle this arrangement."

---

## 08: "Tandem mass spectrometry" not defined
**Location:** MCAD Deficiency (line 317)
**Gap type:** small
**Issue:** "Expanded newborn screening by **tandem mass spectrometry**..." The technique hasn't been introduced. Students don't need the instrument, just enough to understand what the screen measures.
**Suggested fix:** "...by tandem mass spectrometry (a method that sorts molecules by mass and can measure dozens of acylcarnitines in one drop of blood)..."

---

## 09: "Anion gap" not defined
**Location:** Diabetic Ketoacidosis (line 337)
**Gap type:** small
**Issue:** "The ketoacid anions left behind aren't measured on routine blood tests, which creates an **anion gap metabolic acidosis**." Chapter 1 covers metabolic acidosis, but "anion gap" appears in no chapter. The sentence implies the idea without saying what the gap is a gap *between*.
**Suggested fix:** "...aren't measured on routine blood tests. Labs estimate unmeasured anions as the anion gap, $[\text{Na}^+] - [\text{Cl}^-] - [\text{HCO}_3^-]$ (normally about 8–12 mM). When ketoacid anions replace bicarbonate, the gap widens, which is why DKA is an **anion gap metabolic acidosis**."

---

## 10: Worked Problem B hint points to Chapter 7 for insulin's effect on the pump
**Location:** Worked Problem B(b) (line 488). *Carried over from the fact-check report.*
**Gap type:** small
**Issue:** "Hint: think about Chapter 7 and what insulin does to the Na⁺/K⁺-ATPase." Chapter 7 covers the pump, but it never says that insulin stimulates it. Chapter 7 mentions insulin only for GLUT4, at line 447. A student following the hint won't find the answer.
**Suggested fix:** Change the hint to "Hint: recall the Na⁺/K⁺-ATPase from Chapter 7. Insulin stimulates it." Alternatively, add a sentence to Chapter 7's Na⁺/K⁺-ATPase section saying that insulin (and catecholamines) increase pump activity, which drives K⁺ into cells.

---

## 11: The comparison table previews terms explained later
**Location:** Building Fatty Acids, comparison table (lines 353–360)
**Gap type:** small
**Issue:** The table lists acyl carrier protein (ACP), malonyl-ACP and fatty acid synthase before any of them has been explained. They are explained in the next three subsections. Malonyl-CoA was briefly introduced back at line 113, but ACP and FAS are entirely new. A preview table is a good device; it just needs to say that it is one.
**Suggested fix:** Add to the sentence after the table: "...An enzyme from one pathway can't act on an intermediate of the other. The rest of this section explains each row on the synthesis side."

---

## 12: "Phosphopantetheine" assumes students know CoA's structure
**Location:** The Carrier: Acyl Carrier Protein (line 388)
**Gap type:** small
**Issue:** "Phosphopantetheine is the same flexible arm that ends in a thiol in coenzyme A." Chapter 9 teaches that CoA's "business end" is a thiol, and Chapter 11's cofactor table lists CoA as coming from pantothenate (vitamin B5). But no chapter says that the thiol sits at the end of a long flexible arm, or names that arm. The comparison is a good one; it just needs a link back to what students actually saw.
**Suggested fix:** "Phosphopantetheine is the part of coenzyme A made from pantothenate (vitamin B5, Chapter 11), a long, flexible arm that ends in CoA's reactive thiol (Chapter 9)."

---

## 13: "Citrate-malate-pyruvate cycle" named only in the Problem Set
**Location:** Step Zero (lines 366–374) vs. Problem 7(c) (line 629)
**Gap type:** small
**Issue:** The text describes the loop in full (citrate out, ATP-citrate lyase, malate dehydrogenase, malic enzyme, pyruvate back in) but never gives it a name. Problem 7(c) then refers to "the citrate-malate-pyruvate cycle" as if it were a term already learned.
**Suggested fix:** At the end of line 372, add "This loop is called the **citrate-malate-pyruvate cycle**." Alternatively, reword Problem 7(c) to "Each turn of the citrate export loop described in this chapter..."

---

## Problem Set and Worked Problems: Solvability Check

| Problem | Needs | Taught? |
|---|---|---|
| Opener 1, Opener 2 | MCAD, DKA reasoning | ✅ Ch15 |
| Worked A | Carnitine uptake / renal recovery | ⚠️ Item 03 |
| Worked B | Insulin → Na⁺/K⁺-ATPase; nitroprusside | ⚠️ Item 10; nitroprusside is defined in the problem |
| Worked C | AMPK, citrate, CAT I, malonyl-CoA | ✅ Ch15, Ch8, Ch10 |
| 1 | 38 / 17 kJ/g, 2 g water per g glycogen | ✅ Ch15 line 21, Ch6 line 87 |
| 2 | Rounds, yields, AMP → adenylate kinase | ✅ Ch15, Ch12, Ch14 line 204 |
| 3 | Isomerase, dienoyl-CoA reductase, NADPH | ✅ Ch15 |
| 4 | Propionyl-CoA route, B12, MMA vs. folate | ⚠️ Item 06 |
| 5 | SCOT, succinyl-CoA → GTP, RBCs lack mitochondria | ✅ Ch15, Ch11 |
| 6 | ACAD inhibition → MCAD-like picture, urinary findings | ✅ Ch15; hypoglycin A is described in the problem |
| 7 | Citrate export, ACC, FAS cost, malic enzyme NADPH | ⚠️ Item 13 (name only) |
| 8 | SGLT2 (described in the problem), insulin regulation, nitroprusside | ✅ Ch15, Ch7 (SGLT1) |

---

## Checked and Fine

These terms were introduced in an earlier chapter, or defined where Chapter 15 first uses them:

triacylglycerol, amphipathic, micelle, detergent, albumin, lipoprotein (Ch6); Δ notation and cis/trans (Ch6); ω notation (Ch6, for ω-oxidation); glycolipids, membrane leaflets (Ch6); zwitterion (Ch2, Ch6); antiporter (Ch7); GPCR, cAMP, PKA, Akt, phosphodiesterase, AMPK, metformin, insulin resistance (Ch8, Ch14); thioester, CoA, FAD, NADPH, reduction potential (Ch9); DHAP, PP2A, energy charge, pyruvate carboxylase activation by acetyl-CoA, glucose-6-phosphatase (Ch10, Ch14); anaplerosis, propionyl-CoA, citrate export and ATP-citrate lyase, glutamine → α-KG, succinyl-CoA synthetase (Ch11); ubiquinone, ETF route, Complex I/III, 1.5 ATP per FADH₂ (Ch12); NADPH as the biosynthetic carrier, catalase and H₂O₂ (Ch13, Ch4); PPᵢ hydrolysis, phosphorolysis, muscle phosphorylase AMP logic, adenylate kinase (Ch14); HMG-CoA (Ch4 statins); autosomal recessive, missense, newborn screening (Ch5); X-linked (Ch5, Ch13); myelin (Ch6, Ch7); Henderson-Hasselbalch, metabolic acidosis, respiratory compensation (Ch1, including Worked Problem 3(c)). Defined in place in Ch15: chylomicron, catecholamines, perilipin, CGI-58, ATGL, HSL, saponification, carnitine, the CPT1/CPT2 shuttle, trifunctional protein, VLCAD/MCAD/SCAD, peroxisome, ABCD1, acylglycines, ω-oxidation, MCT oil, type 1 diabetes, Kussmaul respiration, osmotic diuresis, malic enzyme, ACP, elongases, desaturases, essential fatty acids, ACC filaments. Within-chapter forward references (malonyl-CoA at line 113, MCAD at line 111) each carry a gloss and a "we'll come back to this", which is fine.

---

## Other Chapters (found in passing)

- **Chapter 6, line 137:** "Cholesterol is also the precursor for steroid hormones..., bile acids, and vitamin D. These downstream functions are covered in **Chapter 14**." Chapter 14 is glycogen metabolism. Bile acids get a brief treatment in Chapter 15, and steroid hormones and vitamin D aren't covered anywhere yet. Suggest "Bile acids come up briefly in Chapter 15; steroid hormones and vitamin D are beyond the scope of this course," or point to a planned chapter if there is one.
- **Chapter 1, line 344** (ketone bodies) and **Chapter 10, line 472** (β-oxidation) both say "covered in a later chapter". Both can now name Chapter 15. This is optional.
- **Chapter 15's closing teaser (line 542)** promises "Chapter 16 turns to protein metabolism". `chapter-list.md` ends at Chapter 15. That's fine if Chapter 16 is coming; otherwise, trim the teaser before this goes to `master`.
