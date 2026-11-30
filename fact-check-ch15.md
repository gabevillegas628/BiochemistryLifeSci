# Fact-Check: Chapter 15 (Fatty Acid Metabolism)

Checked 2026-11-30.

Overall the chapter is accurate. The core pathway chemistry checks out with no errors: all four β-oxidation steps, the stereochemistry, the cofactors, the unsaturated and odd-chain fatty acid pathways, ketogenesis, the synthesis steps and the FAS architecture. **Five claims need correcting.** Most of them are about timescale or are overgeneralizations, not wrong chemistry. Eight smaller nuances follow, which are optional. Three incorrect cross-references turned up along the way (one of them is in Chapter 12).

Line numbers refer to `15-fatty-acid-metabolism.md` as of commit `b74c70d`.

**Status (2026-11-30):** Corrections 1–5 have been applied to the chapter. Two of the cross-reference problems are also fixed: the Chapter 12 chapter-number error, and the oxaloacetate export, which is now explained in Chapter 10's Bypass 1 with Chapter 15 pointing to it. The Worked Problem B hint about Chapter 7 and the nuances in items 6–13 are still open.

---

## Corrections Needed

### 1. Brain use of ketone bodies: timescale overstated (line 265)

**Claim:** "After several days without food, ketone bodies supply most of the brain's energy."

**Issue:** Ketones become the brain's *majority* fuel only after **weeks** of starvation, not days. In Owen and Cahill's starvation studies, ketone bodies met about a third of the brain's energy needs by around day 3. They reached about two-thirds only after several weeks (5–6 weeks in the original 1967 study). Reference 5 (Cahill 2006) describes the same time course.

**Correction:** "After about three days without food, ketone bodies supply roughly a third of the brain's energy, and after several weeks they supply about two-thirds..."

---

### 2. Ketone plateau: timescale overstated (line 291)

**Claim:** "After several days of starvation, they rise to around 5 to 8 mM and level off there."

**Issue:** The 5–8 mM figure for total ketone bodies is right, but it is the plateau of *prolonged* starvation, reached after about 2–3 weeks. After several days, levels are typically in the low single digits (about 2–4 mM). As written, the sentence also sits awkwardly next to claim 1.

**Correction:** "Over the first several days of starvation they climb steadily, and after two to three weeks they level off at around 5 to 8 mM."

---

### 3. Peroxisomal steps 2–4 do not simply "match" mitochondrial β-oxidation (line 214)

**Claim:** "Steps 2 through 4 match mitochondrial β-oxidation and are carried out by peroxisome-specific isoforms."

**Issue:** This is wrong in two ways that matter for this chapter.
- In peroxisomes, the hydration and dehydrogenation steps (2 and 3) are carried out by a single **bifunctional protein**, not by two separate isoforms.
- The main peroxisomal enzyme for straight very long-chain fatty acids is **D-bifunctional protein** (HSD17B4). As its name says, it makes and oxidizes the **D**-3-hydroxyacyl-CoA isomer. The chapter teaches "L in degradation, D in synthesis" as a clean way to tell the pathways apart (line 133, the comparison table at line 358, and The MCAT Angle). That rule holds for *mitochondrial* β-oxidation versus synthesis, but peroxisomes are an exception. A student who later meets D-bifunctional protein deficiency, a known peroxisomal disorder, will find the chapter contradicted.

**Correction:** "Steps 2 and 3 are carried out by a single bifunctional enzyme, and step 4 by a peroxisomal thiolase. (For very long chains, the peroxisomal hydratase actually produces the D-3-hydroxy isomer, so the L-versus-D rule in this chapter applies to the mitochondrial pathway.)" If that is more detail than you want, the shorter fix is: "Steps 2 through 4 use the same chemistry, carried out by peroxisome-specific enzymes."

---

### 4. Acyl-CoA dehydrogenase and the inner membrane (line 168)

**Claim:** "Acyl-CoA dehydrogenase isn't part of the inner membrane, so it can't hand electrons straight to ubiquinone."

**Issue:** VLCAD, the first acyl-CoA dehydrogenase a long-chain fatty acid meets, is **associated with the inner mitochondrial membrane**. MCAD and SCAD are soluble matrix enzymes. Even so, VLCAD still passes its electrons through ETF, not directly to ubiquinone. Being in the membrane isn't the deciding factor. What matters is that none of the acyl-CoA dehydrogenases has a quinone-binding site, the way Complex II does.

**Correction:** "Unlike succinate dehydrogenase, the acyl-CoA dehydrogenases have no binding site for ubiquinone (most are soluble in the matrix), so they can't hand electrons straight to it."

---

### 5. "Patients with type 2 diabetes rarely develop DKA" (line 341)

**Claim:** "Patients with type 2 diabetes rarely develop DKA, and the reason is quantitative."

**Issue:** "Rarely" goes too far. Per patient, type 2 diabetes carries a lower risk, but type 2 patients account for a substantial share of adult DKA admissions. This includes "ketosis-prone" type 2 diabetes, which Reference 6 (Kitabchi 2009) describes, and DKA from SGLT2 inhibitors. The chapter's own Problem 8 is a type 2 patient in DKA, so the text currently contradicts itself. The quantitative explanation that follows the claim is correct.

**Correction:** "Patients with type 2 diabetes are much less likely to develop DKA, and the reason is quantitative." Optionally add: "(When they do, it usually takes an additional stress that lowers insulin or raises glucagon, as in Problem 8.)"

---

## Smaller Nuances (optional, no change strictly required)

6. **Ras anchoring (line 23).** "Covalently attached fatty acids anchor proteins like Ras." Ras is anchored mainly by a **farnesyl** group, which is an isoprenoid, not a fatty acid. Only H-Ras and N-Ras also carry palmitate, and K-Ras4B (the KRAS isoform from the Chapter 8 opener) has no fatty acid at all. Cleaner examples are myristoylated Src or palmitoylated Gα subunits. Alternatively, keep Ras and say "fatty acids and related lipids."

7. **Ketogenic diets (line 291).** "Ketogenic diets work within that same controlled range." Nutritional ketosis usually runs about 0.5–3 mM, well below the 5–8 mM plateau of starvation. Suggest: "Ketogenic diets work within this same insulin-limited system, usually at lower levels (about 0.5–3 mM)."

8. **Cutoff for carnitine-independent entry (line 111).** "Up to roughly 10 carbons." Lehninger gives 12 or fewer carbons. The real cutoff varies by tissue (liver is more permissive than heart and muscle). "Up to roughly 10–12 carbons" would cover both.

9. **Carbon for gluconeogenesis in prolonged starvation (line 265).** "The main carbon source for gluconeogenesis in prolonged starvation is amino acids from muscle protein." In early fasting, yes. In *prolonged* starvation, protein breakdown falls sharply, and glycerol becomes a comparable source of new carbon. Lactate is excluded here because it is recycled carbon. The protein-sparing argument stands either way. Suggest "a major source of new carbon."

10. **Hyperkalemia in DKA (Worked Problem B(b), line 496).** The answer attributes the high serum K⁺ to insulin deficiency and to H⁺/K⁺ exchange from acidosis. Two refinements. Organic acidoses, ketoacidosis included, shift much less K⁺ out of cells than mineral acidoses do. And **hyperosmolality**, where water leaving cells drags K⁺ with it, is a major contributor that the answer doesn't mention. Consider adding one clause on hyperosmolality.

11. **Glucagon/epinephrine → ACC (line 427).** "Glucagon and epinephrine inhibit ACC by increasing AMPK activity." Lehninger presents it this way too, but the mechanism is less settled than the sentence implies. PKA also acts on this pathway, and in some settings PKA actually *inhibits* AMPK. Suggest "promote ACC phosphorylation, in part through AMPK."

12. **"Two double bonds next to each other" (line 190).** A student could read this as two adjacent, cumulated double bonds (C=C=C). The 2,4-dienoyl-CoA is *conjugated*: the double bonds alternate with a single bond. Suggest "two double bonds separated by a single bond (a conjugated diene)." The chapter already uses the term "conjugated diene" in the next sentence.

13. **Soap history (line 69).** The Babylonian and Ebers Papyrus claims are standard popular history and aren't wrong. But nothing in the reference list supports them, and the Ebers Papyrus description is often paraphrased loosely. Either add a history-of-chemistry source or soften to "Ancient Babylonian and Egyptian texts describe..."

---

## Cross-Reference Problems Found in Passing

These belong to the ambiguity scan, but they are listed here because one of them is a factual error in another chapter.

- **Chapter 12, line 472:** "β-oxidation, covered fully in **Chapter 13**". β-Oxidation is covered in **Chapter 15**, and Chapter 13 is the pentose phosphate pathway. This should be fixed in `12-electron-transport-chain.md`.
- **Worked Problem B(b) hint (line 488):** "think about Chapter 7 and what insulin does to the Na⁺/K⁺-ATPase." Chapter 7 covers the pump but never mentions that insulin stimulates it. Either add a sentence to Chapter 7, or change the hint to "recall the Na⁺/K⁺-ATPase from Chapter 7; insulin stimulates it."
- **Line 226:** "gluconeogenesis starts by drawing oxaloacetate out of the mitochondria (Chapter 10)." Chapter 10 says pyruvate carboxylase is mitochondrial, but it never describes oxaloacetate leaving the mitochondria (as malate or aspartate). Either add that sentence to Chapter 10 or explain it briefly here.

---

## Verified Accurate (no change needed)

Energy densities (about 38 vs. 17 kJ/g) and the ~6.75× fat-to-hydrated-glycogen ratio. Pancreatic lipase position specificity (sn-1/3), colipase, chylomicron route via lymph. Lipolysis cascade (PKA, perilipin, CGI-58, ATGL → HSL → MGL), insulin–Akt–PDE3B. Low glycerol kinase in adipocytes. Acyl-adenylate mechanism and PPᵢ-driven irreversibility. Carnitine shuttle components and locations. All four β-oxidation steps, intermediates, stereochemistry (L-3-hydroxy), cofactors, and the per-round balance. Trifunctional protein. Seven rounds for palmitate. The parallel with the end of the TCA cycle, the FAD vs. NAD⁺ rationale, and ETF/ETF-QO electron transfer at 1.5 ATP. Oleate (cis-Δ³ → isomerase) and linoleate (C10 cis-Δ⁴ → 2,4-dienoyl-CoA reductase/NADPH → trans-Δ³ → isomerase). Odd-chain route (PCC/biotin → D-methylmalonyl-CoA → epimerase → B12-dependent mutase), MMA vs. homocysteine in B12 vs. folate deficiency. No net glucose from acetyl-CoA. Peroxisomal acyl-CoA oxidase producing H₂O₂, catalase, octanoyl-CoA endpoint, ABCD1/X-ALD. Ketogenesis enzymes and net equation, mitochondrial HMG-CoA synthase as the committed step, β-HB/AcAc ratio, non-enzymatic acetone formation. SCOT absent from liver, GTP cost of using succinyl-CoA, no mitochondria in RBCs, renal glutamine use. MCAD: commonest FAO disorder, incidence (~1:15,000–20,000 in Northern Europeans, Ref 7), common missense allele, age of first crisis, historical first-crisis mortality, C8 acylcarnitine screening, acylglycines, dicarboxylic aciduria, MCT oil contraindication. DKA: ketoacid pKa values (3.6, 4.7), anion gap, Kussmaul respiration, acetone breath, osmotic diuresis, nitroprusside limitation. ATP-citrate lyase equation, malic enzyme NADPH, ACC equation and decarboxylation-driven condensation, ACP/phosphopantetheine, synthesis intermediates (D-3-hydroxybutyryl-ACP, crotonyl-ACP), the Δ9 desaturase limit and essential fatty acids, FAS dimer (~270 kDa per subunit) and domains. AMPK/PP2A control of ACC, citrate-induced filaments, palmitoyl-CoA feedback, Akt inhibition of AMPK, ACC1 vs. ACC2. Worked Problems A–C and the problem set premises (hypoglycin A, euglycemic DKA with SGLT2 inhibitors) are consistent with the literature.
