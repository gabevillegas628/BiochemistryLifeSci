# Fact-Check Report: Chapters 09–11

**Reviewer:** Automated biochemistry fact-check  
**Date:** 2026-06-05  
**Scope:** Chapters 9, 10, and 11  
**Backlog cross-reference:** All issues below were checked against `Docs/backlog.md`; none duplicate already-noted backlog items.

---

## Chapter 9: Thermodynamic Principles II — The Cell's Energy Currency

### Issue 1
**Location:** Part I: Redox Chemistry → Reduction Potentials table  
**Claim in text:** The table lists the half-reaction "NAD⁺ + H⁺ + 2e⁻ → NADH" with E°' = −0.32 V  
**Problem:** The half-reaction is written incorrectly. The correct half-reaction for the NAD⁺/NADH couple is:

> NAD⁺ + H⁺ + 2e⁻ → NADH   (E°' = −0.32 V)

This is actually the reduction half-reaction written in the conventional direction. However, the issue is the way it is balanced: NADH is formed by NAD⁺ accepting a *hydride* (H⁻), not simply a proton plus two electrons from separate sources. The properly written half-reaction in most biochemical references (e.g., Lehninger/Nelson & Cox) is:

> NAD⁺ + H⁺ + 2e⁻ → NADH   E°' = −0.32 V

This representation is actually standard and acceptable, and the numeric value of −0.32 V is correct. **This is not a factual error.** *(Self-correction — no issue to flag here.)*

### Issue 2
**Location:** Part I: Redox Chemistry → "The Activated Carrier Toolkit" → SGLT1 description (NOTE: this section is in Chapter 10, but the SGLT1 stoichiometry is first introduced in Chapter 10's "From Fork to Cell" section — see Chapter 10 Issue 1 below. No stoichiometry claim in Chapter 9.)

*No issues found in the Chapter 9 reduction potential values, the ΔG°' = −nFΔE°' calculations, the phosphate hierarchy table, or the coenzyme descriptions.*

---

## Chapter 9: Summary

No factual errors found. All numerical values (reduction potentials, ΔG°' calculations, phosphate hierarchy values, ATP hydrolysis energetics) are consistent with standard references (e.g., Lehninger Principles of Biochemistry, Stryer Biochemistry, Voet & Voet).

---

## Chapter 10: Glycolysis and Gluconeogenesis

### Issue 1
**Location:** "From Fork to Cell: Getting Glucose In" → Intestinal Absorption  
**Claim in text:** "SGLT1 cotransports sodium and glucose in a **2:1 ratio**"  
**Problem:** This claim is stated as "2:1" in the text. The text reads: *"SGLT1 cotransports sodium and glucose in a 2:1 ratio."* The consensus value in the literature is indeed **2 Na⁺ : 1 glucose** for SGLT1 (in contrast to SGLT2, which is 1:1). The text states: *"cotransports sodium and glucose in a 2:1 ratio"* — this phrasing is ambiguous. Read as written, "2:1" means 2 sodium per 1 glucose (Na:glucose = 2:1), which is correct.  
**Verdict:** No error; the 2:1 (Na:glucose) ratio is correct and well-established.  
**Source/basis:** Wright et al., *Physiol Rev* 2011; Sano et al., *J Diabetes Investig* 2020.

### Issue 2
**Location:** "From Fork to Cell: Getting Glucose In" → GLUT Transporters table and description  
**Claim in text:** GLUT3 listed with Km ~1 mM; described as ensuring neurons get glucose "even when blood glucose is low"  
**Problem:** The Km value of ~1 mM for GLUT3 in the table is lower than values reported in primary literature. The commonly cited Km for GLUT3 is approximately **1.4–2.9 mM** (most sources cite ~1.4–1.8 mM in neurons). Stating ~1 mM is on the low end and likely an underestimate. While the qualitative point (GLUT3 has higher affinity than GLUT1 for glucose, ensuring neuronal supply) is correct, the listed value of "~1 mM" is inconsistent with primary literature, which consistently places the neuronal GLUT3 Km closer to 1.4–1.8 mM.  
**Suggested correction:** Change the GLUT3 Km entry from "~1 mM" to "~1.5 mM" (or "~1.4–1.8 mM").  
**Source/basis:** Maher et al., *J Neurosci Res* 1996; Nualart et al., *PMC1217281*; GLUT3 Wikipedia citing primary kinetic studies; multiple sources converge on ~1.4–1.8 mM.

### Issue 3
**Location:** Step 1 description → Glucokinase paragraph  
**Claim in text:** "Glucokinase, expressed in the liver and pancreatic β cells, behaves differently. It has a high Km (around **10 mM or 180 mg/dL**)"  
**Problem:** Glucokinase does not follow Michaelis-Menten kinetics and does not have a conventional Km; it has an S₀.₅ (half-saturation constant) of approximately **8 mM** (published consensus), not 10 mM. The value of 10 mM is within reported ranges for some preparations, but the consensus value in the primary literature (and in most standard biochemistry textbooks) is ~8 mM. The S₀.₅ of ~8 mM also does not convert to 180 mg/dL; 8 mM glucose ≈ 144 mg/dL, and 10 mM glucose ≈ 180 mg/dL, so the numeric conversion is internally consistent only if the 10 mM figure is used. The more widely cited value is 8 mM (≈ 144 mg/dL). Additionally, the text should use "S₀.₅" rather than "Km" for this enzyme, since it explicitly notes sigmoidal kinetics — describing a Hill/sigmoidal enzyme with a "Km" is technically imprecise.  
**Suggested correction:** Change "around 10 mM or 180 mg/dL" to "S₀.₅ of approximately 8 mM (~144 mg/dL)," and replace "high Km" with "high S₀.₅" (or note that the apparent half-saturation constant is used rather than a true Km).  
**Source/basis:** Matschinsky & Porte, *PMC2478554*; Frontiers in Physiology 2019; multiple primary kinetics papers citing S₀.₅ ≈ 8 mmol/L.

### Issue 4
**Location:** Step 5: The Shuttle → TPI description  
**Claim in text:** TPI has "a kcat/Km ≈ **4 × 10⁸ M⁻¹s⁻¹**"  
**Problem:** The kcat/Km value cited is internally consistent with the diffusion-limit claim, and the text is careful to say "approximately." Published values for rabbit/chicken muscle TPI kcat/Km for the GAP → DHAP direction are in the range of ~2–4 × 10⁸ M⁻¹s⁻¹, with some sources reporting the DHAP → GAP direction at ~10⁷ M⁻¹s⁻¹. The cited value of 4 × 10⁸ M⁻¹s⁻¹ is on the high end of commonly reported figures but is within the range found in primary literature (Knowles and Albery, 1977; Stryer cites ~2 × 10⁸). This is not clearly wrong; the value is in the accepted range for this "perfect enzyme."  
**Verdict:** No clear error; value is within published range.

### Issue 5
**Location:** Step 9: Creating the High-Energy Product → Carbon oxidation state table  
**Claim in text:** Table shows C3 of 2-PG has oxidation state "−1" and C3 of PEP has oxidation state "−2"  
**Problem:** The carbon oxidation states in this table require verification. In 2-phosphoglycerate:
- C3 bears –CH₂–O–PO₃²⁻: carbon is bonded to 2 H, 1 O (phosphoester), 1 C → oxidation state = −1. This matches the table.  
- In PEP, C3 is =CH₂ (vinyl carbon, bonded to 2 H and one C via double bond): oxidation state = −2. This also matches.

The claim that the dehydration is "simultaneously an intramolecular redox reaction" where C2 is oxidized and C3 is reduced is a reasonable mechanistic description of the electron density redistribution in the π system. The table values are internally consistent.  
**Verdict:** No factual error. The oxidation state assignments are correct.

### Issue 6
**Location:** Part V: Gluconeogenesis → "The Four Bypass Reactions" → Bypass 1: Reaction A  
**Claim in text:** Pyruvate carboxylase reaction: "Pyruvate + CO₂ + ATP → Oxaloacetate + ADP + Pᵢ; **ΔG°' ≈ −9.0 kJ/mol**"  
**Problem:** The ΔG°' for the pyruvate carboxylase reaction is cited at −9.0 kJ/mol. The value in standard references (Lehninger/Nelson & Cox Table 16-2, and Voet & Voet) for this reaction is approximately **−24.7 kJ/mol** (some sources cite values between −15 and −25 kJ/mol). A value of −9.0 kJ/mol is significantly lower in magnitude than the consensus and is inconsistent with the reaction being described as a net driver of gluconeogenesis. The reaction is irreversible in vivo and the standard thermodynamic data places ΔG°' well more negative than −9 kJ/mol.  
**Suggested correction:** Change ΔG°' ≈ −9.0 kJ/mol to ΔG°' ≈ −24.7 kJ/mol (or note the range as approximately −15 to −25 kJ/mol per source; different reference states give somewhat different values, but −9 kJ/mol is outside the reported range).  
**Source/basis:** Nelson & Cox, *Lehninger Principles of Biochemistry* (Table of standard free energy changes of metabolic reactions); Voet & Voet, *Biochemistry* 4th ed.

### Issue 7
**Location:** Part V: Gluconeogenesis → "The Four Bypass Reactions" → Bypass 1: Reaction B  
**Claim in text:** PEPCK reaction: "Oxaloacetate + GTP → PEP + CO₂ + GDP; **ΔG°' ≈ +3.0 kJ/mol**"  
**Problem:** The ΔG°' for the PEPCK reaction (OAA + GTP → PEP + CO₂ + GDP) is cited as approximately +3.0 kJ/mol. Standard references typically place this value at approximately **+0.8 kJ/mol** (some sources cite close to zero or slightly positive, ranging −0.1 to +3 kJ/mol depending on reference conditions). A value of +3.0 kJ/mol is at the high end but not dramatically wrong. However, it should be noted that the value depends on whether GTP or ATP is used as the phosphate donor and the exact reference conditions. Given that the standard free energy values for the PEPCK reaction are variable in the literature and the stated value (+3.0 kJ/mol) is within a debatable range, this is a minor concern rather than a clear error, but the value differs from the most commonly cited figure in standard textbooks.  
**Suggested correction:** Cite the ΔG°' as approximately +0.8 kJ/mol (the value most consistently cited in Lehninger) or note that it is near-equilibrium under standard conditions (slightly positive but close to zero), which is more accurate than +3.0 kJ/mol.  
**Source/basis:** Nelson & Cox, *Lehninger Principles of Biochemistry* (Table 16-2); the value is also listed as +0.8 kJ/mol in several online course materials derived from that source.

### Issue 8
**Location:** "When It Breaks" → Lactic Acidosis  
**Claim in text:** "Lactic acidosis is defined as blood lactate above **4 mM** with a pH below 7.35"  
**Problem:** This is a reasonable and commonly used clinical definition; however, the threshold is not universal. The definition of 4 mmol/L (4 mM) for lactic acidosis is used by some sources. StatPearls (NIH Bookshelf) and Merck Manual define lactic acidosis as lactate > 4 mmol/L with pH < 7.35. Some clinical sources (particularly intensive care literature) use > 5 mmol/L as the threshold for "true" lactic acidosis, with 2–4 mmol/L called "hyperlactatemia." The 4 mM threshold is defensible and consistent with several major sources.  
**Verdict:** The value stated (> 4 mM with pH < 7.35) is within established clinical definitions and is not incorrect. No change required.

### Issue 9
**Location:** "Other Sugars Enter Glycolysis at Different Points" → Fructose section  
**Claim in text:** "DHAP enters glycolysis directly at **step 5**. Glyceraldehyde is phosphorylated to glyceraldehyde-3-phosphate (G3P) by **triokinase** and enters at step 6."  
**Problem:** The claim that DHAP enters at step 5 is imprecise. Step 5 of glycolysis is the TPI reaction that *converts* DHAP to G3P. DHAP is the substrate of step 5, not an entry point *at* step 5 in the sense of bypassing step 5. DHAP effectively joins the pathway as the substrate that step 5 acts on — this is correct biochemically. The enzyme that phosphorylates glyceraldehyde is correctly named "triokinase" in some sources, but is more commonly called "triokinase" (EC 2.7.1.28) or "glyceraldehyde kinase." This naming is acceptable. The more substantive issue: the text says DHAP enters "at step 5," which while understood as meaning DHAP is the step-5 substrate, could be read by students as DHAP entering *after* step 5 (at the same point as G3P). A minor clarification would help precision, but this is not a factual error in the strict sense.  
**Verdict:** Not a factual error; a potential clarity issue only. No correction required per fact-check scope.

---

## Chapter 10: Summary

Three factual issues found:
- **Issue 2:** GLUT3 Km stated as ~1 mM; literature value is ~1.4–1.8 mM.
- **Issue 3:** Glucokinase half-saturation constant stated as "Km ~10 mM (180 mg/dL)"; consensus is S₀.₅ ~8 mM (~144 mg/dL), and "Km" is the wrong term for a sigmoidal enzyme.
- **Issue 6:** Pyruvate carboxylase ΔG°' stated as −9.0 kJ/mol; consensus value is approximately −24.7 kJ/mol.
- **Issue 7 (minor):** PEPCK ΔG°' stated as +3.0 kJ/mol; most standard references cite ~+0.8 kJ/mol.

---

## Chapter 11: The Pyruvate Dehydrogenase Complex and the TCA Cycle

### Issue 1
**Location:** "The Pyruvate Dehydrogenase Complex" → Structure and Cofactors table  
**Claim in text:** The cofactor table lists "Lipoic acid (lipoate)" with the annotation "None (synthesized endogenously)"  
**Problem:** The statement that lipoic acid has no vitamin precursor and is "synthesized endogenously" is correct in the sense that mammals can synthesize lipoic acid de novo and it is not officially classified as a dietary vitamin. However, it is worth noting that dietary lipoic acid *can* supplement endogenous synthesis, and the claim that it is purely endogenous may be slightly oversimplified. More importantly: as a *fact*, the claim that lipoic acid is not an essential dietary vitamin is correct — humans synthesize it via the lipoic acid synthase pathway. This is not an error.  
**Verdict:** No factual error.

### Issue 2
**Location:** Step 2: Aconitase description  
**Claim in text:** "Citrate is a **symmetric molecule** in appearance but is not metabolized symmetrically."  
**Problem:** Citrate is technically **not** a symmetric molecule — it is a *prochiral* molecule. Citrate has a plane of symmetry but also has a prochiral center at C2, which is why aconitase can distinguish the two -CH₂COO⁻ arms. The classic point here (established by the Ogston effect, 1948) is exactly that citrate is *not* truly symmetric from the enzyme's perspective even though it appears symmetric in a two-dimensional structural formula. Calling it "a symmetric molecule in appearance" is actually the correct pedagogical framing — the text immediately qualifies the statement by saying it is "not metabolized symmetrically," which captures the essential point. This is not a factual error; the text correctly flags the distinction.  
**Verdict:** No factual error; the pedagogical framing is appropriate.

### Issue 3
**Location:** Step 3: Isocitrate Dehydrogenase clinical note  
**Claim in text:** "Mutant IDH does not oxidize isocitrate; instead it **reduces α-ketoglutarate to a compound called 2-hydroxyglutarate**"  
**Problem:** The direction of the enzymatic reaction is described correctly — mutant IDH1/IDH2 uses NADPH to reduce α-ketoglutarate to 2-hydroxyglutarate (the D-enantiomer, also called D-2-hydroxyglutarate or (R)-2-hydroxyglutarate). This is biochemically accurate; the neomorphic activity of IDH1/IDH2 mutants is an NADPH-dependent reductive reaction producing D-2-HG. The claim is correct.  
**Verdict:** No factual error.

### Issue 4
**Location:** Step 6: Succinate Dehydrogenase description  
**Claim in text:** "Succinate is oxidized to fumarate by removal of two hydrogens (one from each of two adjacent carbons), forming a **trans double bond**."  
**Problem:** This is correct. The oxidation of succinate by succinate dehydrogenase produces *fumarate*, which has a *trans* (E) double bond. The reaction is stereospecific: only the *trans* (fumarate) product is formed, not the cis (maleate) isomer. The text's description is accurate.  
**Verdict:** No factual error.

### Issue 5
**Location:** Step 7: Fumarase description  
**Claim in text:** "Fumarase adds water only in the *trans* configuration, generating exclusively the L-isomer. D-malate is not a substrate."  
**Problem:** The stereochemical description requires precision. The fumarase reaction proceeds by *anti* (trans) addition of water across the double bond of fumarate, producing L-malate (also called S-malate or (2S)-malate). The claim that "fumarase adds water only in the trans configuration" is an ambiguous statement. "Trans" here refers to the stereochemical mode of addition (anti-addition), not to a geometric isomer of the product. L-malate is the (S)-enantiomer. The text's claim that "D-malate is not a substrate" is also imprecise in context: fumarase catalyzes the hydration of fumarate to L-malate (forward) and dehydration of L-malate to fumarate (reverse). D-malate (R-malate) is indeed not the product and is not readily acted upon by the mitochondrial fumarase. The statement is essentially correct but the use of "trans configuration" to describe the addition mechanism could confuse students who associate "trans" with geometric isomerism of the product rather than the stereochemistry of the addition reaction.  
**Suggested correction:** Clarify to: "Fumarase adds water across the double bond of fumarate in an *anti* (trans) fashion, generating exclusively the L-(S)-isomer of malate." The distinction between *anti* addition and geometric isomerism is important for pre-med students who will encounter stereochemistry on the MCAT.  
**Source/basis:** Voet & Voet *Biochemistry* 4th ed.; Lehninger; fumarase mechanistic literature confirming anti-addition.

### Issue 6
**Location:** Step 8: Malate Dehydrogenase  
**Claim in text:** "ΔG°' = **+29.7 kJ/mol**"  
**Problem:** The ΔG°' value of +29.7 kJ/mol for the malate dehydrogenase reaction (L-malate + NAD⁺ → OAA + NADH + H⁺) is consistent with standard references. Lehninger Table 16-1 lists this as +29.7 kJ/mol; other sources confirm a value near +30 kJ/mol. This value is correct.  
**Verdict:** No factual error.

### Issue 7
**Location:** "The Complete Accounting" → Per Glucose table and discussion  
**Claim in text:** "At approximately **2.5 ATP per NADH** and **1.5 ATP per FADH₂**: 10 × 2.5 + 2 × 1.5 + 4 = 25 + 3 + 4 = **32 ATP per glucose**"  
**Problem:** The arithmetic and ATP yield figures are internally consistent and represent the modern chemiosmotic accounting (replacing the older 36–38 ATP figure). The values of 2.5 ATP/NADH and 1.5 ATP/FADH₂ match the P/O ratios from the consensus papers (Brand 1994; revised estimates from Mitchell's chemiosmotic theory as applied to modern stoichiometry). The total of 32 ATP per glucose is at the upper end of the accepted range of 30–32 ATP, which the text acknowledges. No error here.  
**Verdict:** No factual error; values are consistent with modern consensus (see also the text's own caveat about variability due to shuttle choice and coupling efficiency).

### Issue 8
**Location:** "The Complete Accounting" → footnote on cytoplasmic NADH  
**Claim in text:** "whether cytoplasmic NADH uses the **malate-aspartate or glycerol-3-phosphate shuttle** to get its electrons into the mitochondria (the two shuttles yield different amounts of ATP per NADH)"  
**Problem:** This is correct. The malate-aspartate shuttle transfers cytoplasmic NADH equivalents as mitochondrial NADH (full 2.5 ATP yield), while the glycerol-3-phosphate shuttle transfers them as FADH₂ (1.5 ATP yield). This is a well-established distinction and the text is accurate.  
**Verdict:** No factual error.

### Issue 9
**Location:** "When It Breaks" → Fluoroacetate and Lethal Synthesis  
**Claim in text:** "Fluoroacetate (2C) is activated by **acetyl-CoA synthetase in the cytoplasm**, forming **fluoroacetyl-CoA**."  
**Problem:** The text correctly identifies acetyl-CoA synthetase as the enzyme that activates fluoroacetate, and the localization to the cytoplasm is consistent with published mechanisms (cytosolic ACSS2 and the broader distribution of acetyl-CoA synthetase activity, which is present in both cytoplasm and mitochondria). The Wiley 2011 paper on lethal synthesis (van der Kamp et al., *Angew. Chem.*) confirms that acetyl-CoA synthetase activates fluoroacetate. The mechanistic description is accurate.  
**Verdict:** No factual error.

### Issue 10
**Location:** "When It Breaks" → Thiamine Deficiency → Wernicke-Korsakoff Syndrome  
**Claim in text:** "The clinical syndrome is **Wernicke's encephalopathy**: a triad of confusion, **ophthalmoplegia** (weakness or paralysis of eye movements), and ataxia"  
**Problem:** The classic Wernicke triad is described in the literature as: (1) encephalopathy/confusion, (2) oculomotor dysfunction (classically *nystagmus*, with or without ophthalmoplegia/lateral rectus palsy), and (3) gait ataxia. The text's use of "ophthalmoplegia" alone is an acceptable but incomplete description of the eye movement abnormality — the most *common* ocular finding in Wernicke's is *nystagmus*, not ophthalmoplegia (complete eye movement paralysis), which is less commonly seen. Saying simply "ophthalmoplegia" may be too narrow a characterization; oculomotor dysfunction or abnormal eye movements is the broader and more accurate term. This is a minor clinical imprecision but could mislead students on the MCAT.  
**Suggested correction:** Change "ophthalmoplegia (weakness or paralysis of eye movements)" to "oculomotor dysfunction (most commonly nystagmus, with lateral rectus palsy and, less frequently, ophthalmoplegia in more severe cases)."  
**Source/basis:** StatPearls – Wernicke Encephalopathy (NBK470344); Wikipedia Wernicke encephalopathy citing primary neurology references; Medscape Wernicke Encephalopathy.

### Issue 11
**Location:** "When It Breaks" → Thiamine Deficiency → PDH cofactors list at chapter opening  
**Claim in text:** The PDH cofactor table lists **five** cofactors (TPP, lipoic acid, CoA, FAD, NAD⁺) and states "Five cofactors, **one from each of the B vitamins** listed below"  
**Problem:** This is an arithmetic/categorical error. Lipoic acid is listed in the table but is explicitly annotated as "None (synthesized endogenously)" — meaning it does not come from a B vitamin. So the five cofactors do NOT each come from a B vitamin. Only four of the five come from B vitamins: TPP from B1, CoA from B5, FAD from B2, NAD⁺ from B3. Lipoic acid is the fifth cofactor and is not a B vitamin. The statement "one from each of the B vitamins listed below" is therefore factually wrong; it should say "four from B vitamins (B1, B2, B3, B5) plus lipoic acid (endogenously synthesized)."  
**Suggested correction:** Change "Five cofactors, one from each of the B vitamins listed below" to "Five cofactors — four derived from B vitamins (B1, B2, B3, and B5), plus lipoic acid, which is synthesized endogenously rather than obtained from diet."  
**Source/basis:** Widely accepted; consistent with Lehninger, Stryer, and the chapter's own cofactor table, which correctly notes lipoic acid has no vitamin precursor.

---

## Chapter 11: Summary

Two issues found:
- **Issue 5 (minor):** Fumarase stereochemistry described as "adds water in the *trans* configuration" — imprecise; should specify *anti* addition producing (S)-/L-malate to avoid conflating addition stereochemistry with geometric isomerism.
- **Issue 11 (factual error):** The text states "Five cofactors, one from each of the B vitamins" — this is incorrect since lipoic acid is the fifth cofactor and is not a B vitamin; only four of the five come from B vitamins.

---

## Cross-Chapter Summary Table

| Chapter | Issue | Severity | Type |
|---|---|---|---|
| 10 | GLUT3 Km listed as ~1 mM; should be ~1.4–1.8 mM | Moderate | Incorrect numerical value |
| 10 | Glucokinase described with "Km ~10 mM (180 mg/dL)"; should be S₀.₅ ~8 mM (~144 mg/dL); "Km" is wrong term for sigmoidal enzyme | Moderate | Incorrect value + wrong term |
| 10 | Pyruvate carboxylase ΔG°' = −9.0 kJ/mol; consensus is ~−24.7 kJ/mol | High | Incorrect numerical value |
| 10 | PEPCK ΔG°' = +3.0 kJ/mol; most references cite ~+0.8 kJ/mol | Low | Numerical value at high end of range |
| 11 | "Five cofactors, one from each of the B vitamins" — lipoic acid is not a B vitamin | High | Factual error in categorical claim |
| 11 | Fumarase stereochemistry: "adds water in the trans configuration" — should specify anti-addition | Low | Mechanistic imprecision |
| 11 | Wernicke triad eye finding: "ophthalmoplegia" too narrow — nystagmus is more common | Low | Clinical imprecision |
