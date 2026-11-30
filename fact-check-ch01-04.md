# Fact-Check Report: Chapters 01–04

Checked against accepted biochemical values, consensus textbooks (Lehninger, Stryer, Berg/Tymoczko), and primary literature where noted. Items already listed in `Docs/backlog.md` are excluded. Intentional pedagogical simplifications that are explicitly acknowledged in the text are not flagged.

---

## Verification Pass, 2026-09-06

Every item in this report was re-checked against the current chapter text. **All flagged issues are resolved.** Nothing below requires action.

| Item | Status |
|---|---|
| Ch1 | No issues were found in the original scan |
| Ch2 Issue 1 | Not a defect. RNase A at 124 residues confirmed correct |
| Ch2 Issue 1 (actual) | Resolved. Histidine protonation direction corrected in the worked problem |
| Ch2 Issue 2 | Resolved. Text now uses mRNA notation, GAG to GUG |
| Ch2 Issue 3 | Resolved 2026-09-06. Answer key reason 2 replaced with the steric argument |
| Ch2 Issue 4 | Resolved 2026-09-06. Phi clause demoted, "eliminates" softened |
| Ch3 Issue 1 | Not a defect. Self-cleared in the original scan |
| Ch3 Issue 2 | Resolved. Myoglobin section now reads 25 to 50 times |
| Ch3 Issue 3 | Not a defect |
| Ch3 Issue 4 | Resolved. Val1 N-terminal amino group now named, so the count of eight is consistent |
| Ch3 Issue 5 | Not a defect |
| Ch3 Issue 6 | Not a defect |
| Ch4 Issue 1 | Resolved. Now 40 to 100 kJ/mol paired with $10^{6}$ to $10^{17}$ |
| Ch4 Issue 2 | Not a defect |
| Ch4 Issue 3 | Not a defect |
| Ch4 Issue 4 | Resolved. Platelet lifespan now 8 to 10 days |
| Ch4 Issue 5 | Resolved. Reframed as an aging half-life rather than near-complete aging |

Two defects in this report itself, left in place but flagged so they are not acted on:

1. **Ch2 Issue 2, suggested correction.** It offers the alternative wording "the DNA coding-strand codon changes from GTG to GAG." That is reversed: GAG codes the normal glutamate and GTG the mutant valine. The other option it gives is correct, and is what the chapter now uses.
2. **Ch3 Issue 1.** It opens by calling the stated P50 range "slightly low," then cites 2 to 3 mmHg as the accepted value, which is the same range it flagged. It self-clears at the bottom, so the whole entry is a false positive that was never removed.

---

## Chapter 1: Thermodynamic Principles & Why We Exist

No issues found.

---

## Chapter 2: Protein Composition & Structure

### Issue 1
**Location:** Anfinsen Experiment section — "His experimental subject was ribonuclease A (RNase A), a small enzyme of 124 amino acids..."

**Claim in text:** RNase A is described as having 124 amino acids.

**Problem:** Bovine pancreatic RNase A has 124 amino acids. This is actually correct. No error here — confirmed against multiple sources including PDB-101 and the Worthington Enzyme Manual. *(Self-check passed; no flag needed.)*

---

### Issue 1 (actual)
**Location:** Worked Problems, Problem 1, Part (c) — solution paragraph for pH 5.0 effect on histidine

**Claim in text:** "However, the H residue was above its pKa value of 6.0 at pH 7.4 and so was mostly deprotonated (+1) while at pH 5.0 (now below the pKa value of 6.0) it loses its ionizable proton adopting the neutral structure."

**Problem:** The logic is inverted and the charge assignments are internally inconsistent. The solution correctly establishes that histidine is mostly *deprotonated* (neutral imidazole, no charge on the side chain) at pH 7.4. It then states that at pH 5.0, histidine "loses its ionizable proton adopting the neutral structure." This is the opposite of what happens: at pH 5.0 (below the pKa of 6.0), histidine's imidazole is *more protonated*, not less. The protonated (positively charged, +1) imidazolium form dominates at pH 5. The parenthetical "(+1)" in the description of the pH 7.4 state is also wrong — the deprotonated (neutral) imidazole at pH 7.4 carries no charge on the side chain. Stated plainly: at pH 7.4 > pKa 6.0, histidine side chain is predominantly *neutral*; at pH 5.0 < pKa 6.0, histidine side chain is predominantly *positively charged* (+1). The solution has the direction of the pH change backwards.

**Suggested correction:** Revise part (c) to read: "...the H residue was above its pKa value of 6.0 at pH 7.4 and so was mostly deprotonated (neutral side chain), while at pH 5.0 (now below the pKa value of 6.0) it gains a proton, adopting the positively charged (+1) imidazolium form. The segment therefore gains a positive charge as pH drops from 7.4 to 5.0."

**Source/basis:** Henderson-Hasselbalch equation; widely accepted value. Confirmed by multiple biochemistry references: at pH < pKa, the protonated (charged) form dominates.

---

### Issue 2
**Location:** The Twenty Amino Acids — beta chain description in the sickle cell discussion

**Claim in text:** "In sickle hemoglobin (HbS), the codon for Glu6 (GAG) is mutated to a codon for Val (GTG)."

**Problem:** GTG is a DNA codon. At the mRNA level the codon is GUG (uracil replaces thymine). The text elsewhere correctly refers to "one NUCLEOTIDE mutation" but then gives the DNA codon without clarifying this. For a biochemistry text aimed at pre-med students this is a minor but potentially confusing conflation of DNA and mRNA codon notation. Most biochemistry textbooks write the mRNA codon (GUG). The DNA template strand would be CAC, and the coding strand GTG. Stating "GTG" without specifying "DNA coding strand" is technically imprecise for mRNA codon notation.

**Suggested correction:** Either write "the mRNA codon for Glu6 (GAG) is mutated to GUG (coding for Val)" or specify "the DNA coding-strand codon changes from GTG to GAG" — keeping DNA and mRNA notation distinct.

**Source/basis:** Standard molecular biology convention; all major biochemistry textbooks write the mRNA codon (e.g., Lehninger 7th ed., Chapter 5 sickle cell discussion).

---

### Issue 3
**Location:** `answer-key-ch01-04.md`, Chapter 2 problem set, part (c) "Effect of proline insertion in the middle of an alpha helix", reason 2

**Claim in text:** "The pyrrolidine ring rigidly fixes the $\phi$ backbone dihedral angle to approximately $-60°$, which is incompatible with the regular $\phi/\psi$ angles required for a right-handed alpha helix."

**Problem:** The sentence contradicts itself. The right-handed alpha helix requires $\phi \approx -57°$ to $-60°$, which is the same value the sentence gives for proline. Proline's constrained $\phi$ is therefore *compatible* with helical geometry, not incompatible. A residue-specific Ramachandran plot for proline confirms this directly: it shows a well-populated cluster sitting at the alpha position, meaning proline routinely does adopt helical backbone angles in real structures.

What proline actually cannot do is (1) donate the backbone N-H hydrogen bond, because its nitrogen carries no hydrogen, and (2) avoid a steric clash between its pyrrolidine ring and the backbone of the *preceding* residue ($i-1$). Reason 1 of the same answer already states the hydrogen bonding argument correctly and is sufficient on its own; reason 2 as written will mislead any student who later compares it against the proline Ramachandran plot now printed in Chapter 2.

**Suggested correction:** Replace reason 2 with: "2. The pyrrolidine ring is sterically bulky and clashes with the backbone of the preceding residue, distorting the local helical geometry. Note that proline's constrained $\phi$ of about $-60°$ is *not* itself the problem, since that is essentially the helical value; the problem is the missing N-H and the ring's bulk."

Consider also softening "disrupt and terminate the helix," since a proline mid-helix more typically produces a pronounced kink than a clean termination. The final paragraph of that answer already says "kink or break," so the opening line is the only inconsistency.

**Source/basis:** Richardson, *Adv Protein Chem* 1981 (helix N-cap and proline distribution); MacArthur & Thornton, *J Mol Biol* 1991, "Influence of proline residues on protein conformation"; residue-specific Ramachandran distributions per Lovell et al., *Proteins* 2003.

---

### Issue 4
**Location:** `02-protein-structure.md`, The Twenty Amino Acids, Nonpolar and Aliphatic, proline entry

**Claim in text:** "The result is that proline has no backbone N-H group and therefore cannot donate a hydrogen bond from the backbone. This eliminates proline from most regular secondary structures. **More critically**, the ring rigidly constrains the phi angle, introducing a fixed kink into the polypeptide chain."

**Problem:** Two things, both minor relative to Issue 3 but sharing its root.

First, "more critically" inverts the causal ranking. The missing backbone N-H is the primary reason proline disrupts alpha helices. The $\phi$ constraint is secondary and, on its own, is not disqualifying at all, for the reason given in Issue 3. This sentence stops short of the outright error in the answer key because it never claims incompatibility, only a kink, but it still points a student toward the wrong cause.

Second, "eliminates proline from most regular secondary structures" is too strong. Polyproline II is a regular secondary structure built largely from proline, and it is the dominant conformation in collagen and common in interdomain linkers. Proline is also statistically enriched at the N1 position of alpha helices, where the first turn has no $i-4$ partner and the absent N-H therefore costs nothing.

**Suggested correction:** Demote the $\phi$ clause, roughly: "...cannot donate a hydrogen bond from the backbone, which is the main reason proline is scarce inside alpha helices and beta sheets. The ring also constrains the phi angle and introduces a fixed kink into the chain." Optionally add that proline is common at helix N-termini and in polyproline II, which the new Ramachandran section already covers.

**Already corrected (2026-09-06):** The Alpha Helix section previously read "Proline cannot [adopt the required phi/psi angles], which is why proline breaks helices." That was the same error as Issue 3 and has been fixed in the chapter text; it is recorded here only so the three instances are traceable to one another.

**Source/basis:** As Issue 3. See also `Docs/backlog.md`, "Phi/Psi Angles and Ramachandran Plot" (resolved), which records how the proline plot surfaced all three instances.

---

## Chapter 3: Molecular Binding and Hemoglobin

### Issue 1
**Location:** Myoglobin section — "The Myoglobin Binding Curve"

**Claim in text:** "For myoglobin, P50 ≈ 2 to 3 mmHg."

**Problem:** This range is slightly low. The widely cited P50 for human myoglobin is approximately 2.8 to 3.0 mmHg, which falls within the stated range, so 2–3 mmHg is defensible as an approximate range. However, some standard references (including Lehninger and multiple physiology sources) cite the value closer to 2–3 mmHg. This is borderline; the value is within the acceptable range for a survey course.

**Verdict:** No flag — value is within accepted range.

---

### Issue 2
**Location:** Myoglobin section — heme group and CO discrimination

**Claim in text:** "CO binds free iron with roughly 25,000 times the affinity of O2, but in the protein, the distal histidine interferes sterically with CO's preferred linear orientation, reducing CO's relative affinity at the heme to 'only' about 200 to 250 times that of O2."

**Problem:** The figure of 25,000-fold for free heme is a commonly cited value and is well-supported (e.g., Antonini & Brunori, *Hemoglobin and Myoglobin in Their Reactions with Ligands*, 1971; widely cited in Stryer). The protein-bound ratio of ~200–250 is also correct for whole hemoglobin (the Haldane constant M ≈ 200–250). However, the ratio for myoglobin specifically is cited in the primary literature as approximately 25–50 (not 200–250), while the hemoglobin value is higher (~200–250). Because the text is discussing myoglobin's heme in this section, stating that the distal histidine reduces CO's relative affinity "to only about 200 to 250 times" conflates the hemoglobin value with the myoglobin context. For the myoglobin heme pocket specifically, the M value is considerably lower (~25–50). The 200–250 value is correct for hemoglobin and is properly applied in the later CO poisoning section (where it should remain).

**Suggested correction:** In the myoglobin section, state the reduction as "to roughly 25 to 50 times that of O2 in myoglobin." Retain the 200–250 figure in the hemoglobin and CO poisoning sections where it correctly applies.

**Source/basis:** Springer JBIC 1999 (Quillin et al.); Lehninger Principles of Biochemistry; widely accepted that Mb M-value ≈ 25–50, Hb M-value ≈ 200–250.

---

### Issue 3
**Location:** Fetal Hemoglobin section

**Claim in text:** "HbF has a higher oxygen affinity than HbA at the same 2,3-BPG concentration: its P50 is about 19 mmHg, versus 26 mmHg for adult hemoglobin."

**Problem:** The P50 of HbF (approximately 19–20 mmHg) and HbA (approximately 26–27 mmHg) are both well-supported. No error on the numerical values. *(Self-check passed.)*

---

### Issue 4
**Location:** 2,3-Bisphosphoglycerate section — "The Molecule and Its Binding Site"

**Claim in text:** "The binding site is lined with positively charged residues: His2, Lys82, and His143 from each beta chain contribute eight positive charges that embrace the four negatively charged phosphate groups of 2,3-BPG."

**Problem:** The count of "eight positive charges" is arithmetically inconsistent with the residues named. The text lists three residue types (His2, Lys82, His143) from each of the two beta chains, which would be 3 × 2 = 6 residues. Even granting that each contributes one positive charge, that is six charges, not eight. Additionally, the N-terminal amino group of Val1 of each beta chain (two additional positive charges) is also a key electrostatic contributor to 2,3-BPG binding, which some sources count as part of the binding site. If the N-termini of both beta chains are included, the total could reach eight charges (His2 × 2 + Lys82 × 2 + His143 × 2 + N-term × 2 = 8), but the N-terminal contribution is not mentioned in the text, making the number "eight" unexplained and internally inconsistent with the three residues listed.

**Suggested correction:** Either name all four contributing positive sites per chain (His2, Lys82, His143, and the N-terminal amino group of Val1), which together from both chains give eight positive charges; or reduce the stated count to "six positive charges from His2, Lys82, and His143 of each beta chain." The former is more accurate per structural data.

**Source/basis:** Arnone 1972 (Nature); Stryer Biochemistry 8th ed., Chapter 7; structural data confirm Val1 N-terminus participates in 2,3-BPG binding.

---

### Issue 5
**Location:** Opener Questions Revisited — Question 2 (CO poisoning pulse oximeter)

**Claim in text:** "A patient with 40% HbCO and 58% HbO2 reads as 98% 'saturated' on a standard pulse oximeter"

**Problem:** 40% + 58% = 98%, which is mathematically consistent, and the explanation is correct. *(Self-check passed — no error.)*

---

### Issue 6
**Location:** Carbon Monoxide Poisoning section — treatment paragraph

**Claim in text:** "...shortening the half-life of HbCO from roughly 5 hours in room air to about 60 to 90 minutes. Hyperbaric oxygen (100% O2 at 2 to 3 atmospheres) reduces the HbCO half-life to about 20 to 30 minutes..."

**Problem:** These values are widely cited and consistent with clinical toxicology literature (Weaver 2009, *NEJM*; Hampson & Thom 2001). No error. *(Self-check passed.)*

---

## Chapter 4: Enzymology

### Issue 1
**Location:** "Why Life Needs Catalysts" — the activation energy and rate enhancement section

**Claim in text:** "Enzymes typically lower activation energies by 10 to 30 kJ/mol, which corresponds to rate enhancements of 10^6 to 10^12 over the uncatalyzed reaction."

**Problem:** The correspondence between 10–30 kJ/mol reduction and 10^6–10^12 rate enhancement is internally inconsistent. Using the Arrhenius relationship at 37°C (310 K): a 10 kJ/mol reduction gives a rate enhancement of approximately e^(10,000/8.314/310) ≈ e^3.88 ≈ 48-fold (roughly 10^1.7). A 30 kJ/mol reduction gives e^(30,000/8.314/310) ≈ e^11.64 ≈ 114,000-fold (roughly 10^5.1). The range of 10–30 kJ/mol therefore corresponds to rate enhancements of roughly 10^2 to 10^5, not 10^6 to 10^12. Actual enzymatic rate enhancements of 10^6 to 10^17 are observed, but these require activation energy reductions on the order of 40–100+ kJ/mol. The text has paired an underestimate of ΔEa with the correct range for observed rate enhancements.

**Suggested correction:** Either change the activation energy reduction range to "40 to 100+ kJ/mol" to match the stated rate enhancement range of 10^6 to 10^12, or change the rate enhancement range to "10^2 to 10^5" to match the stated 10–30 kJ/mol range. Given that the chapter's purpose is to convey the dramatic power of enzymes, the most accurate approach is: "Enzymes typically lower activation energies by 40 to 100 kJ/mol or more, which corresponds to observed rate enhancements of 10^6 to 10^17 over the uncatalyzed reaction."

**Source/basis:** Arrhenius equation; Wolfenden & Snider (2001) *Acc. Chem. Res.* on enzymatic rate enhancements; Lehninger Biochemistry, Chapter 6.

---

### Issue 2
**Location:** Enzyme Kinetics — kcat values table

**Claim in text:** "Acetylcholinesterase: ~10^4 s^-1"

**Problem:** The reported kcat for acetylcholinesterase hydrolyzing acetylcholine is approximately 1.4 × 10^4 s^-1 (14,000 per second), which is consistent with the "~10^4 s^-1" figure. This is correct. *(Self-check passed.)*

---

### Issue 3
**Location:** Enzyme Kinetics — kcat values table

**Claim in text:** "Carbonic anhydrase: ~10^6 s^-1"

**Problem:** This value (10^6 s^-1) is the standard widely cited figure for carbonic anhydrase II and is correct. *(Self-check passed.)*

---

### Issue 4
**Location:** Irreversible Inhibition — aspirin mechanism

**Claim in text:** "Since platelets lack a nucleus and cannot synthesize new COX protein, aspirin's antiplatelet effect lasts for the entire lifespan of the platelet (7 to 10 days)."

**Problem:** The stated platelet lifespan of 7–10 days is slightly off. The well-accepted mean platelet lifespan in humans is 8–10 days (some sources say approximately 10 days; others 8–10 days). A range of "7–10 days" slightly underestimates the lower bound; most clinical pharmacology references cite 8–10 days, and the range 8–12 days is sometimes given for individual variation. "7–10 days" is not egregiously wrong but nudges the lower bound too low.

**Suggested correction:** Change to "8 to 10 days" (the most widely cited range in clinical pharmacology literature).

**Source/basis:** Harker & Finch (1969); Patrono et al. (2004) *NEJM*; UpToDate on antiplatelet therapy — all cite 8–10 days as the mean platelet lifespan.

---

### Issue 5
**Location:** Organophosphate — Aging section

**Claim in text:** "For tabun (a nerve agent), aging is nearly complete within 14 hours."

**Problem:** The aging half-life for tabun-inhibited AChE is generally cited as approximately 14–46 hours depending on the source, making "nearly complete within 14 hours" potentially misleading (14 hours would be approximately one half-life, meaning ~50% aged, not "nearly complete"). However, some sources do cite shorter aging times for tabun. This value is less certain than for soman, and stating "nearly complete within 14 hours" overstates the speed of aging for tabun at one half-life. The pedagogical point (that there is a finite and variable time window) remains valid, but the specific claim about tabun aging being "nearly complete within 14 hours" is not well-supported and may be based on confusing half-life with completion.

**Suggested correction:** "For tabun (a nerve agent), the aging half-life is on the order of 14 hours, meaning significant but not complete aging occurs within a day of exposure." This is more accurate and still contrasts well with soman (minutes) and agricultural OPs (days).

**Source/basis:** Marrs (1993) *Pharmacol. Ther.*; Worek et al. (2004) *Toxicology*; CHEMM (Chemical Hazards Emergency Medical Management) guidelines.

---

*End of report. Five confirmed factual issues flagged across Chapters 2–4. Chapter 1 has no factual errors.*

*Addendum, 2026-09-06: Chapter 2 Issues 3 and 4 were added after the Ramachandran plot section was written. Both trace to a single misconception, that proline's constrained $\phi$ angle is incompatible with alpha-helical geometry. It is not; $\phi \approx -60°$ is the helical value. All three instances of that misconception have now been corrected: the Chapter 2 Alpha Helix section, the proline entry in The Twenty Amino Acids, and the answer key. The answer key's expected answer was additionally reframed so the kink, not helix termination, is the primary result students are asked to give.*

*Status as of 2026-09-06: every item in this report is closed. See the Verification Pass table at the top.*
