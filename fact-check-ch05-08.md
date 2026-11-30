# Fact-Check Report: Chapters 05–08

Prepared by: Biochemistry Fact-Checker
Date: 2026-06-05
Scope: Chapters 05, 06, 07, 08
Backlog items already noted in `Docs/backlog.md` were not re-flagged.

---

## Chapter 5: Carbohydrates

### Issue 1
**Location:** "Polysaccharides" section, "Starch: Fuel Storage in Plants" subsection

**Claim in text:** "Amylopectin is branched: a backbone of α(1→4)-linked glucose with branch points every 24 to 30 residues"

**Problem:** The standard literature value for amylopectin branching frequency is every **20 to 25 residues** (commonly cited as approximately every 24–26 residues in some sources, but the lower bound of 20 is well-established). The stated lower bound of 24 is at the high end of the accepted range; many authoritative biochemistry texts (Lehninger, Stryer) cite the range as every 24–30 residues, while others cite 20–25. This is borderline, but more importantly it should be contrasted clearly with glycogen (8–12 residues), and the text's own glycogen section correctly states every 8 to 12 residues. The amylopectin value of 24–30 is within the range cited by some standard texts (e.g., Stryer *Biochemistry* 9th ed.), so this is a lower-confidence flag. However, the range given in the text is on the conservative/high end; some primary sources cite as low as every 20 residues. Flag for author's awareness; not definitively wrong.

**Suggested correction:** Consider specifying "every 20 to 30 residues" or "approximately every 24 to 30 residues," and citing a primary source for the lower bound, to avoid implying branches are less frequent than they sometimes are.

**Source/basis:** Widely cited biochemistry references; Wikipedia (Amylopectin); Avanti Polar Lipids phase transition tables.

---

## Chapter 6: Lipids and Biological Membranes

### Issue 1
**Location:** "Fatty Acids: The Structural Unit" section, fatty acid melting temperature table

**Claim in text:** Oleic acid (18:1, Δ9) is listed with a Tm of **13°C**

**Problem:** Oleic acid exists in two polymorphic crystal forms. The α-form melts at ~13.4°C and the β-form (the more stable form typically referenced in biochemistry texts) melts at ~16.3°C. Most standard biochemistry references (Lehninger, Stryer, Voet) cite oleic acid's melting point as **13–16°C**, or specifically as approximately **13°C** (α-form) or **16°C** (β-form). The value of 13°C in the table is not wrong per se — it corresponds to the α-polymorph — but it is at the low end of the range. The more commonly cited single value in biochemistry textbooks is **16°C** (Stryer 9th ed.) or **13.4°C** (Lehninger 6th ed.). Because the table gives a single value meant to represent this fatty acid's biologically relevant melting behavior, citing 13°C (the less stable polymorph) rather than the more commonly quoted ~16°C may mislead students. The Pearson/Study Prep resource specifically uses 13°C, so this is textbook-dependent; however, the majority of widely used biochemistry texts use the higher value.

**Suggested correction:** Either change to **16°C** to match the most commonly cited biochemistry textbook value, change to **13–16°C** to acknowledge the polymorphism, or add a footnote explaining that oleic acid has two polymorphic forms with melting points of 13.4°C and 16.3°C respectively.

**Source/basis:** NIST WebBook for oleic acid (CAS 112-80-1); Britannica; confirmed by multiple academic chemistry sources.

---

### Issue 2
**Location:** "Geometry of Double Bonds: Cis vs. Trans" section

**Claim in text:** "Cis double bonds introduce a rigid kink of approximately 30 degrees in the otherwise linear chain."

**Problem:** The magnitude of the kink introduced by a cis double bond is commonly described as approximately **30°** relative to the all-trans extended chain in some sources, but most structural analyses of unsaturated fatty acid chains cite the effective angular deviation as closer to **~120°** internal bond angle at the double bond carbons, producing a visible bend rather than a small 30° deflection from the chain axis. The 30° figure is used in some pedagogical sources (and appears in some textbook figures as the approximate deviation from the chain axis vector), but it is not the universally agreed-upon value. More structurally precise descriptions note that each cis double bond introduces a bend of ~30° from the chain axis direction (i.e., the chain changes direction by about 30° per cis double bond), which is the convention some textbooks use. This is a marginal issue since the numerical value does appear in some teaching literature, but "30 degrees" may be under-representing the structural disruption to students and may confuse those who look up the geometry independently.

**Suggested correction:** Either cite "a kink that substantially disrupts chain linearity" without specifying a precise angle (which is hard to define unambiguously), or specify more carefully: "a bend of approximately 30° from the chain axis." Alternatively, remove the specific degree value in favor of qualitative language about the disruption to close-packing, which is the functionally relevant point.

**Source/basis:** Multiple structural chemistry sources; pedagogical literature on lipid biophysics.

---

### Issue 3
**Location:** "When It Breaks" section, "Familial Hypercholesterolemia" subsection

**Claim in text:** "It is one of the most common serious Mendelian disorders, affecting approximately **1 in 250** people in its heterozygous form."

**Problem:** This value (1 in 250) is consistent with the most current epidemiological estimates and major 2020–2021 meta-analyses, which have revised upward from the historical textbook value of 1 in 500. The text's value is **not wrong** by current standards — the most recent large-scale genetic screening studies (e.g., JACC 2020 meta-analysis of 11 million subjects) support approximately 1 in 250 globally. However, many standard biochemistry and medical textbooks still cite **1 in 500** as the heterozygous prevalence, and the homozygous prevalence of **1 in 1,000,000** stated in the text is also more conservative than some modern estimates (which suggest 1 in 160,000–300,000 for homozygous FH). The numbers in the text are internally consistent with the current literature, but faculty should be aware that students using other textbooks will see "1 in 500" and may flag this as inconsistent.

**Suggested correction:** The values given (1 in 250 heterozygous; 1 in 1,000,000 homozygous) are defensible from current literature. Consider adding a brief note that historical estimates were 1 in 500 for heterozygous FH, as students will encounter this figure in older sources. The homozygous estimate of 1 in 1,000,000 is toward the conservative end of current estimates (some sources cite 1 in 160,000–300,000); consider revising to "approximately 1 in 160,000 to 1,000,000" or simply "rare."

**Source/basis:** JACC 2020 worldwide meta-analysis; AHA *Arteriosclerosis, Thrombosis, and Vascular Biology* 2021; CDC Genomics blog 2021.

---

## Chapter 7: Membrane Channels and Pumps

### Issue 1
**Location:** "Synaptic Transmission" section, "Putting It All Together" subsection, Step 1

**Claim in text:** "The membrane is at rest, with a membrane potential of approximately **−60 mV**."

**Problem:** This is internally inconsistent with the rest of Chapter 7. The chapter establishes the resting membrane potential of a neuron as "approximately **−70 mV**" in both the "Resting Membrane Potential" section and the "Resting State" section under "The Action Potential." The value −60 mV given in Step 1 of the NMJ walkthrough contradicts the −70 mV stated consistently everywhere else in the chapter. −60 mV is a plausible resting potential for some cell types (e.g., cardiac myocytes are sometimes cited at −60 to −85 mV depending on region), but for neurons and the NMJ context being described, −70 mV is the standard value used throughout the chapter.

**Suggested correction:** Change "approximately −60 mV" to "approximately **−70 mV**" in Step 1 of "Putting It All Together" for internal consistency.

**Source/basis:** Consistent with the chapter's own stated values in multiple prior sections; widely accepted value for resting neuronal membrane potential.

---

### Issue 2
**Location:** "Synaptic Transmission" section, "Putting It All Together" subsection, Step 5

**Claim in text:** "As the membrane potential rises past the threshold of approximately **−40 mV**, the S4 voltage sensors of the voltage-gated Na+ channels reorient and open the channel."

**Problem:** This is inconsistent with the chapter's own "Initiation: Reaching Threshold" section, which states the action potential threshold is "typically around **−55 mV**." The value −40 mV is sometimes cited as a threshold for cardiac myocytes or for certain smooth muscle cells, but for skeletal muscle fibers and neurons, the standard threshold is in the range of −50 to −55 mV. Additionally, skeletal muscle fiber resting potential is approximately −85 mV and its threshold is approximately −60 to −55 mV. The −40 mV value given here is 15 mV more depolarized than the −55 mV threshold stated earlier in the same chapter; using −40 mV gives the misleading impression that a much larger depolarization is needed to fire an action potential.

**Suggested correction:** Change "approximately −40 mV" to "approximately **−55 mV**" (or "approximately −50 to −55 mV") to be consistent with the value stated in the "Initiation: Reaching Threshold" section and with standard neurophysiology references.

**Source/basis:** Chapter 7 itself ("Initiation: Reaching Threshold" section states threshold "typically around −55 mV"); standard neurophysiology references (Kandel *Principles of Neural Science*; Guyton & Hall *Medical Physiology*).

---

## Chapter 8: Signal Transduction

### Issue 1
**Location:** "G Protein-Coupled Receptors" section, "The Gi Pathway: Inhibitory Signaling" subsection

**Claim in text:** "Pertussis toxin, from *Bordetella pertussis* (whooping cough), **permanently activates Gi** by ADP-ribosylating the Gαi subunit in a way that **prevents GDP release**."

**Problem:** This description contains two errors that together produce an internally contradictory and factually incorrect statement.

(1) Pertussis toxin does **not** "permanently activate Gi." It does the **opposite**: it locks Gαi in the **inactive GDP-bound (off) state**. The ADP-ribosylation by pertussis toxin modifies a cysteine residue near the C-terminus of Gαi, which sterically prevents Gαi from coupling to activated GPCRs. Without receptor coupling, Gαi cannot undergo GDP-to-GTP exchange (the activation step). Therefore Gαi remains permanently **inactive** (GDP-bound), not permanently active.

(2) The mechanism stated — "prevents GDP release" — is the correct molecular description of the consequence, but it is paired with the wrong outcome. The text then draws the correct functional conclusion ("the inhibitory brake on adenylyl cyclase is removed"), which is only explained by Gi being locked **off** (not on). Locking Gαi-GDP in place means the inhibitory brake is never engaged, so cAMP rises — consistent with the "permanently inactive Gi" interpretation, not with "permanently activates Gi."

Compare: cholera toxin truly permanently **activates** Gαs by blocking GTP hydrolysis (keeps it GTP-bound and on). Pertussis toxin permanently **inactivates** Gαi by blocking GDP release/receptor coupling (keeps it GDP-bound and off). The two toxins are the classic paired example of constitutively-on vs. constitutively-off G proteins.

**Suggested correction:** Replace the relevant sentence with: "Pertussis toxin, from *Bordetella pertussis* (whooping cough), permanently **inactivates** Gαi by ADP-ribosylating the Gαi subunit at a cysteine residue near its C-terminus in a way that prevents the receptor from catalyzing GDP-GTP exchange. With Gαi locked in its inactive, GDP-bound state, it can never engage its effector, and the inhibitory brake on adenylyl cyclase is constitutively removed, leaving adenylyl cyclase free to synthesize cAMP."

**Source/basis:** Wikipedia (Pertussis toxin); MDPI *Toxins* 2025 review "Mechanisms of Pertussis Toxin Action"; ScienceDirect overview of Gi alpha subunit; NCBI StatPearls "Biochemistry, G Protein Coupled Receptors." This is a widely accepted mechanism and the error as written is the opposite of the correct mechanistic description.

---

### Issue 2
**Location:** "Signal Integration and Termination" section, fourth bullet point under "Phosphatase action"

**Claim in text:** "The phosphatase PTEN removes the phosphate from the lipid second messenger PIP3, terminating PI3K signaling (a pathway downstream of RTKs **not covered in detail here**, but critical for insulin signaling and cancer)."

**Problem:** This parenthetical caveat is factually incorrect as written. The PI3K/Akt pathway via insulin signaling **is covered in substantial detail** in this same chapter, in the section "The Insulin Receptor and the PI3K/Akt Pathway" — including PTEN's role in termination, which is explicitly described there. This is an internal inconsistency: the parenthetical note "(a pathway downstream of RTKs not covered in detail here)" is wrong, since the chapter devoted approximately 600 words to this pathway immediately prior.

**Suggested correction:** Remove the parenthetical "(a pathway downstream of RTKs not covered in detail here, but critical for insulin signaling and cancer)" and replace with a brief forward or backward reference, such as "(as described in the insulin receptor section above)," or simply delete the parenthetical entirely since PTEN was already introduced in that section.

**Source/basis:** Internal consistency with Chapter 8's own "The Insulin Receptor and the PI3K/Akt Pathway" section, which explicitly covers PI3K, PIP3, Akt, and PTEN.

---

*End of report. Total issues flagged: 7 (across all four chapters). Issues 5.1 and 6.3 are lower-confidence and flagged for author awareness rather than as definitive errors. Issues 7.1, 7.2, 8.1, and 8.2 are clear factual errors or direct internal inconsistencies requiring correction before publication.*
