# Ambiguity Report: Chapters 01–04

*Scan date: 2026-06-05. Methodology: each chapter was read in sequence with a running glossary of introduced terms. A flag is raised when a term or concept is used in explanatory prose before it has been defined in the current or any prior chapter. Items already tracked in `backlog.md` are noted but not duplicated as new findings.*

---

## Verification Pass, 2026-09-06

Every ambiguity below was re-checked against the current chapter text. **All 32 flagged items are resolved**, including both LARGE ones. Nothing below requires action.

| Chapter | Items | Status |
|---|---|---|
| Ch1 | 1 through 9 | All resolved. Each undefined term now carries an inline gloss or an explicit forward reference, matching the fix suggested in the entry |
| Ch2 | 10 through 18 | All resolved. 14 and 17 were cleared during the original scan. 10 (LARGE) is handled by the central-dogma framing paragraph that now opens Primary Structure |
| Ch3 | 19 through 25 | All resolved. 26 was not a Chapter 3 issue |
| Ch4 | 27 through 34 | All resolved. 29 (LARGE) is handled by the "Background: The Neuromuscular Junction" section now placed ahead of the organophosphate mechanism, which also closes 30 |

Spot notes from the pass:

- **Ambiguity 10 (LARGE, Ch2).** The suggested framing paragraph exists nearly verbatim at the head of Primary Structure. The separate use of "NUCLEOTIDE" in The Big Picture also picked up its own parenthetical.
- **Ambiguity 19 (Ch3).** Both the garbled "called and enzyme" sentence and the "substrtates" misspelling are gone; the sentence now defines substrate and enzyme cleanly on first use.
- **Ambiguity 29 (LARGE, Ch4).** The new background section defines motor neuron, neuromuscular junction, synaptic cleft, acetylcholine, action potential, and both receptor families, which is the full list the entry asked for.

Four defects were created by applying the fixes rather than found by the scan. All were repaired 2026-09-06:

- **Ch1, Ambiguities 1 and 2.** The two glosses inserted into The Big Picture ran 19 and 21 words and smothered the tricolon they landed in. Trimmed to roughly half length. Both definitions and the forward reference survive; the sentence's rhythm now does too.
- **Ch1, Ambiguity 7.** The ketone bodies gloss used an internal colon inside a bullet that already opened with one, so "acetone: weak acids" briefly read as a definition of acetone. Reworded to "and acetone, all weak acids produced from...".
- **Ch2, Ambiguity 18.** The APP gloss left a sentence with three nested appositives between subject and verb. Split in two.
- **Ch2, near Ambiguity 16.** The cystic fibrosis mutation carried an unbalanced parenthesis.

A mechanical check for unbalanced parentheses and punctuation artifacts across all four chapters and the answer key now returns clean, and every gloss insertion point in Chapters 1, 3, and 4 was read individually. Nothing further found. Note for anyone re-running this: the scan is reliable at spotting undefined terms but does not evaluate what its own suggested wording does to the surrounding prose, so the insertion points are worth reading after any future pass.

---

## Chapter 1: Thermodynamic Principles & Why We Exist

### Ambiguity 1 — "catabolic reaction" / "catabolism" — SMALL
**Used at:** The Big Picture section — *"Every catabolic reaction, every ATP hydrolysis, every electron tumbling down the electron transport chain is entropy debt repayment."*
**Issue:** The word "catabolic" is used as though students already know it. It is never defined anywhere in Chapter 1, nor is any prior chapter available. Catabolism (breakdown reactions that release energy) vs. anabolism is a foundational distinction that a first-year pre-med student may not know at this point.
**Suggested fix:** Add a brief parenthetical on first use: *"every catabolic reaction (a reaction that breaks down molecules, releasing stored energy)…"*

---

### Ambiguity 2 — "electron transport chain" — LARGE
**Used at:** The Big Picture — *"every electron tumbling down the electron transport chain is entropy debt repayment."* Also used again in the DNP: Uncoupling the Machine section — *"it worked by punching holes in the thermodynamic machinery … dissipating it as heat instead"* — and in the clinical preview box which explicitly defers it: *"We'll come back to the mechanism in detail once we've introduced the electron transport chain (covered in a later chapter)."*
**Issue:** The term is invoked multiple times in Chapter 1 for illustrative purposes, even while the text acknowledges it has not been introduced. The clinical preview box appropriately signals the forward reference, but the main Big Picture prose uses the term without any caveat and without even a one-line definition. A student encountering this for the first time has no mental model to attach the phrase to.
**Suggested fix:** The forward-reference box handles the DNP mechanism correctly. The Big Picture prose sentence should receive the same treatment: either change *"electron transport chain"* to a plain-language phrase (*"the chain of molecules that passes electrons step-by-step to oxygen"*) or add a brief parenthetical: *"(a series of protein complexes that step electrons down to oxygen, releasing energy — covered in detail in a later chapter)."* This is a LARGE concept; the full treatment belongs later, but a one-sentence orientation here would remove the ambiguity without front-loading material.

---

### Ambiguity 3 — "photosynthesis" — SMALL
**Used at:** Entropy: Universal, Not Local — *"We eat the sun's output, directly (photosynthesis) or indirectly (eating things that photosynthesize)."*
**Issue:** Photosynthesis is used as a known concept. For a biochemistry course it is reasonable background, but the text is positioned as a survey course for pre-med students and the sentence treats photosynthesis as self-evident without even a brief gloss.
**Suggested fix:** This is minor and general biology should cover it, but if the author wants to be safe: *"directly (through photosynthesis — the conversion of sunlight into chemical energy by plants and microorganisms)"*. A one-clause inline definition suffices. Classify as SMALL.

---

### Ambiguity 4 — "oxidation" (in the context of ATP and metabolism) — SMALL
**Used at:** The Big Picture — *"every electron tumbling down the electron transport chain"* implies electron transfer (redox chemistry). More directly, Standard Free Energy vs. Actual Free Energy and DNP section use *"fuel oxidation"* — *"no matter how much glucose or fat is oxidized, none of the energy is captured as ATP."*
**Issue:** "Oxidation" and "oxidized" are used in Chapter 1 without a definition of what oxidation means biochemically. The concept of electron transfer, loss of electrons, and its connection to energy release is not explained. This is flagged as a known backlog item (*Oxidation and Reduction*, resolved in Chapter 9), but Chapter 1 uses the term without any inline gloss or forward reference, unlike the electron transport chain which at least gets a forward-reference box.
**Note:** The backlog records this as RESOLVED in Chapter 9 with a forward reference note that "Chapter 2 still has only a one-line inline definition of redox for disulfide bonds; that is intentional." However, Chapter 1 uses "oxidized/oxidation" without even that one-line definition. The backlog resolution covers Chapter 2 onward. Chapter 1 needs at minimum a brief inline gloss on first use.
**Suggested fix:** On first use of *"oxidized"* in the DNP section: *"no matter how much glucose or fat is oxidized (broken down by losing electrons to oxygen, releasing energy)…"* One clause is sufficient. SMALL.

---

### Ambiguity 5 — "glycolysis" — SMALL
**Used at:** Coupled Reactions — *"The classic example is the phosphorylation of glucose to glucose-6-phosphate, the first step of glycolysis (we'll cover the full pathway in a later chapter)."*
**Issue:** "Glycolysis" is used as a named thing before it is defined. The parenthetical forward reference is correct, but the term appears without even a one-line identification. A student reading linearly does not yet know what glycolysis is or why it matters.
**Suggested fix:** Extend the parenthetical slightly: *"…the first step of glycolysis (the ten-step pathway that breaks glucose down to pyruvate — covered in full in a later chapter)."* SMALL.

---

### Ambiguity 6 — "Bohr effect" (forward reference without definition) — SMALL
**Used at:** pH and the Hydrogen Ion — *"Hemoglobin's oxygen-binding affinity is pH-dependent (the Bohr effect which you'll see this in a later chapter)."*
**Issue:** The Bohr effect is named here as though the reader can parse the name without context, and the forward reference is grammatically awkward (*"which you'll see this"*). The name is used in parentheses as a label for a concept not yet introduced, which is fine, but a student reading this gets a dangling term with no anchor.
**Suggested fix:** Minor rewrite: *"Hemoglobin's oxygen-binding affinity is pH-dependent (the Bohr effect, covered in Chapter 3)."* No definition needed given the explicit forward reference, but the sentence currently has a grammar error that makes it more confusing than it needs to be. SMALL (grammar fix + forward reference cleanup).

---

### Ambiguity 7 — "ketone bodies" — SMALL
**Used at:** Metabolic Acidosis and Alkalosis — *"Diabetic ketoacidosis: accumulation of ketone bodies (weak acids) in uncontrolled diabetes."*
**Issue:** "Ketone bodies" is mentioned but never defined beyond the parenthetical "(weak acids)." What ketone bodies are, why they accumulate in diabetes, and what their chemical nature is goes unexplained. Given that DKA is a major MCAT topic, students are expected to understand this clinical example, but the term is introduced only as a label.
**Suggested fix:** Extend the parenthetical: *"accumulation of ketone bodies (acetoacetate, beta-hydroxybutyrate, and acetone — weak acids produced from fat breakdown when glucose is unavailable — covered in a later chapter)."* SMALL, one sentence.

---

### Ambiguity 8 — "lactate" / "anaerobic glycolysis" — SMALL
**Used at:** Metabolic Acidosis and Alkalosis — *"Lactic acidosis: anaerobic glycolysis producing excess lactate when tissues are oxygen-deprived."*
**Issue:** Both "anaerobic glycolysis" and "lactate" are used. Glycolysis has already been mentioned but not defined. "Anaerobic" has not been introduced at all in Chapter 1. The student is expected to understand that anaerobic glycolysis is a specific variant of glucose metabolism that operates without oxygen and produces lactate — none of which has been established.
**Suggested fix:** Brief gloss: *"Lactic acidosis: excess lactate production when tissues are oxygen-deprived and must run glycolysis without oxygen (anaerobic glycolysis), covered later."* Or a single sentence of context. SMALL.

---

### Ambiguity 9 — "diuretics" — SMALL
**Used at:** Metabolic Acidosis and Alkalosis — *"Certain diuretics that cause loss of H⁺."*
**Issue:** "Diuretics" is used without definition. Pre-med students likely know this from general biology, but it has not appeared earlier in the text.
**Suggested fix:** Brief parenthetical: *"certain diuretics (drugs that increase urine output) that cause loss of H⁺."* SMALL and optional, but worth a one-clause gloss.

---

## Chapter 2: Protein Composition & Structure

### Ambiguity 10 — "nucleotide" / "codon" — SMALL
**Used at:** The Big Picture — *"It is caused by a single NUCLEOTIDE mutation in the gene encoding hemoglobin's beta chain, which changes ONE amino acid out of 147."* The Primary Structure section uses *"each codon maps to one amino acid, and the ribosome strings them together in order."*
**Issue:** "Nucleotide," "codon," and "ribosome" are all used without prior definition in any chapter up to this point. The text is a one-semester biochemistry survey; genetic information flow (DNA→RNA→protein) has not been introduced anywhere in Chapters 1 or 2. The term "codon" is particularly unexplained: a student who does not already know that codons are three-nucleotide sequences in mRNA that specify amino acids cannot follow this sentence.
**Suggested fix:** This is a LARGE gap in context. The chapter uses molecular genetics vocabulary freely, but no chapter has introduced the central dogma, transcription, translation, the ribosome, or codons. At minimum, a brief framing paragraph is needed somewhere in Chapter 2 before the primary structure section: *"Each protein's sequence is determined by the gene that encodes it. The information flows from DNA (the stored sequence) through messenger RNA (mRNA) to protein at the ribosome. The nucleotide sequence of the mRNA is read three bases at a time; each three-base unit (codon) specifies one amino acid. This course covers metabolism and protein biochemistry, not molecular genetics in depth, but the connection matters: a mutation in the DNA changes a codon, changes an amino acid, changes the protein."* LARGE — this warrants either a brief inserted section or a clear forward reference to wherever the course covers the central dogma.

---

### Ambiguity 11 — "AlphaFold" — SMALL
**Used at:** Primary Structure — *"AlphaFold made the same argument computationally: given only a sequence, it predicts structure with near-experimental accuracy."*
**Issue:** AlphaFold is introduced without any explanation of what it is. A pre-med student in 2024 may or may not know this tool. At minimum, a brief descriptor is needed.
**Suggested fix:** *"AlphaFold (an AI system developed by DeepMind that predicts protein structure from sequence alone) made the same argument computationally…"* SMALL.

---

### Ambiguity 12 — "circular dichroism" — SMALL
**Used at:** Worked Problem 3 solution — *"The recovery of secondary structure (alpha helices, beta sheets, as measured by the characteristic circular dichroism signal)…"*
**Issue:** Circular dichroism (CD) spectroscopy has not been introduced anywhere in the text. It is used in a worked problem solution as though students know what it measures.
**Suggested fix:** Brief inline descriptor: *"…as measured by circular dichroism (CD) spectroscopy, a technique that detects the asymmetry in how chiral structures absorb polarized light — alpha helices and beta sheets each give characteristic CD signals."* Alternatively, a footnote. SMALL.

---

### Ambiguity 13 — "ubiquitination" and "acetylation" (as post-translational modifications) — SMALL
**Used at:** Positively Charged (Basic), Lysine section — *"Lysine is also a common site of ubiquitination, acetylation, and other post-translational modifications."*
**Issue:** "Ubiquitination," "acetylation," and "post-translational modifications" are all used without prior definition. Phosphorylation is mentioned one sentence later (for serine/threonine) with a forward reference to signal transduction, which is adequate. Ubiquitination and acetylation receive no such gloss or forward reference.
**Suggested fix:** *"Lysine is also a common site of post-translational modifications — chemical changes made to the protein after it is synthesized — including ubiquitination (tagging for proteasomal degradation) and acetylation (neutralizing the positive charge, often regulating gene expression)."* SMALL.

---

### Ambiguity 14 — "glycosylation" — SMALL
**Used at:** Polar, Uncharged section, Asparagine/Glutamine — *"Asparagine and glutamine are common sites of glycosylation (attachment of carbohydrate chains), particularly on extracellular proteins."*
**Issue:** The parenthetical is present and does the job. This is NOT an ambiguity — the inline definition is included. No flag needed. *[Noted and cleared.]*

---

### Ambiguity 15 — "endoplasmic reticulum" — SMALL
**Used at:** Polar, Uncharged section, Cysteine — *"In oxidizing environments (the endoplasmic reticulum, extracellular space)…"*
**Issue:** The endoplasmic reticulum is mentioned as an example of an oxidizing cellular compartment without prior introduction. This is an organelle that presumably will be covered in a cell biology or anatomy course, but within this text it has not been introduced.
**Suggested fix:** Brief parenthetical: *"(the endoplasmic reticulum — an organelle where secreted proteins are processed and folded)."* SMALL.

---

### Ambiguity 16 — "proteasomal degradation" / "proteasome" — SMALL
**Used at:** When It Breaks, Cystic Fibrosis section — *"it is simply recognized by the cellular quality-control machinery (primarily chaperones of the Hsp70 and Hsp90 families) as having an abnormal conformation, and it is routed to proteasomal degradation before it can reach the plasma membrane."*
**Issue:** The proteasome has not been introduced anywhere in the text. "Proteasomal degradation" is used as a known destination for misfolded proteins. Students learn that CFTR is degraded, but have no model for what does the degrading or how.
**Suggested fix:** *"…routed to proteasomal degradation (destruction by the proteasome, a large cellular complex that breaks down tagged proteins) before it can reach the plasma membrane."* SMALL, one clause.

---

### Ambiguity 17 — "CFTR modulator drugs" ("correctors" and "potentiators") — SMALL
**Used at:** When It Breaks, Cystic Fibrosis — *"This is the rationale for the CFTR modulator drugs (correctors that help the misfolded protein escape quality control, potentiators that improve its function at the membrane)…"*
**Issue:** The terms "correctors" and "potentiators" are introduced inline with brief explanations, which is adequate. However, the phrase *"escape quality control"* implies the reader already has a model of what cellular quality control is and that evading it is desirable in this context. The text does explain the mechanism (Hsp70/Hsp90 recognizing misfolded protein) but may benefit from slightly more context about why "escaping" quality control is the therapeutic goal here rather than a general statement about the mechanism.
**Issue severity:** This is a minor clarity issue rather than a hard undefined term. The paragraph is self-contained enough. Not flagging as an ambiguity, but noting the logical flow could be tightened.

---

### Ambiguity 18 — "APP" (Amyloid Precursor Protein) — SMALL
**Used at:** When It Breaks, Alzheimer's Disease — *"The amyloid-beta peptide, derived by proteolytic cleavage from a normal membrane protein (APP)…"*
**Issue:** APP is given its abbreviation but not its full name in the parenthetical, nor is any context provided about what it does normally. A student reading this has no way to know what APP stands for.
**Suggested fix:** *"…derived by proteolytic cleavage from a normal membrane protein called amyloid precursor protein (APP), whose normal function remains only partially understood."* SMALL.

---

## Chapter 3: Molecular Binding and Hemoglobin

### Ambiguity 19 — "substrates" / "enzyme" (first use, circular definition) — SMALL
**Used at:** The Big Picture — *"Often, proteins can help to chemically transform the things they bind (substrtates in this case) by acting as biological catalysts. This specific class of enzyme is called and enzyme."*
**Issue:** There is a clear typo/error here: *"This specific class of enzyme is called and enzyme"* is garbled — it appears the sentence was intended to say something like *"This specific class of protein is called an enzyme."* In its current form it is both grammatically broken and circular (an enzyme is called an enzyme). The word *"substrtates"* is also misspelled ("substrates").
**Suggested fix:** Correct the sentence to: *"Proteins that chemically transform the molecules they bind (substrates) by acting as biological catalysts are called **enzymes**."* This also gives the term "substrate" a clean first definition. SMALL (editorial correction).

---

### Ambiguity 20 — "porphyrin ring" / "pyrrole rings" / "methine bridges" — SMALL
**Used at:** Myoglobin: Structure and the Heme Group — *"Heme is a porphyrin ring: four pyrrole rings connected by methine bridges in a flat, cyclic arrangement, with a central iron atom."*
**Issue:** While "porphyrin ring" is immediately defined by its components, "pyrrole ring" and "methine bridge" are named but not described. A pre-med student without organic chemistry preparation may not know what a pyrrole ring is (a five-membered aromatic ring containing one nitrogen atom). These are organic chemistry terms used without context.
**Suggested fix:** Add a brief gloss: *"four pyrrole rings (five-membered nitrogen-containing aromatic rings) connected by methine bridges (single carbon links, –CH=) in a flat, cyclic arrangement."* SMALL.

---

### Ambiguity 21 — "coordinate-covalent bond" / "coordination bonds" — SMALL
**Used at:** Myoglobin: Structure and the Heme Group — *"The iron has six coordination bonds: four are occupied by the nitrogen atoms of the porphyrin rings, one is occupied by a histidine residue from the protein (the proximal histidine), and the sixth is the binding site for oxygen."* And later: *"the sixth coordinate-covalent site of the heme iron atom."*
**Issue:** "Coordination bond" (also called a coordinate-covalent bond or dative bond) is a specific type of bond in which both electrons are donated by one atom (here, the nitrogen or the oxygen). This has not been defined in the text. Students who have not taken inorganic chemistry will not know what distinguishes a coordination bond from an ordinary covalent bond or why iron can have six of them.
**Suggested fix:** One sentence of context: *"Iron can form up to six coordinate-covalent bonds — bonds where one atom donates both electrons — which is what allows the iron atom to be simultaneously held by four porphyrin nitrogens, one histidine nitrogen, and one oxygen."* SMALL.

---

### Ambiguity 22 — "superoxide" ($O_2^{\bullet-}$) — SMALL
**Used at:** Myoglobin: Structure and the Heme Group — *"the iron would be left as Fe³⁺: methemoglobin, incapable of binding oxygen. The distal histidine stabilizes the iron-oxygen complex and suppresses this reaction, keeping the iron in a form that can release O₂ rather than O₂^{•-}."* And: *"bound O₂ has partial Fe³⁺–O₂^{•-}(superoxide) character."*
**Issue:** "Superoxide" (a radical anion of oxygen, $O_2^{\bullet-}$) has not been introduced. The superscript notation $O_2^{\bullet-}$ appears without explanation of what the dot (radical) signifies.
**Suggested fix:** Brief inline gloss on first use: *"…partial Fe³⁺–O₂^{•-} (superoxide — a reactive oxygen radical with an extra electron) character."* SMALL.

---

### Ambiguity 23 — "carbonic anhydrase" (used before introduction) — SMALL
**Used at:** Bohr Effect, CO₂ mechanism — *"CO₂ dissolved in plasma and red blood cells is hydrated by carbonic anhydrase to form carbonic acid…"*
**Issue:** Carbonic anhydrase is named here as though already introduced, but its first formal introduction as an enzyme with a defined mechanism occurs in Chapter 4 (How Enzymes Work, Metal Ion Catalysis section). Chapter 3 uses it in an important explanatory role (the third mechanism of the Bohr effect) without any prior definition of what it is.
**Note:** The Big Picture of Chapter 4 also uses it in an example (*"the enzyme carbonic anhydrase completes it in under a millisecond"*), where it is also used without a preceding definition within that chapter (though Chapter 4's Metal Ion Catalysis section defines it adequately later in the same chapter). In Chapter 3, it appears unexplained.
**Suggested fix:** Brief inline introduction: *"CO₂ dissolved in plasma and red blood cells is hydrated by carbonic anhydrase (an enzyme in red blood cells that rapidly interconverts CO₂ and bicarbonate) to form carbonic acid…"* SMALL.

---

### Ambiguity 24 — "2,3-BPG is produced in red blood cells as a byproduct of glycolysis" — SMALL
**Used at:** 2,3-Bisphosphoglycerate: The Molecule and Its Binding Site — *"2,3-Bisphosphoglycerate (2,3-BPG) is a highly charged molecule produced in red blood cells as a byproduct of glycolysis."*
**Issue:** Glycolysis was briefly mentioned in Chapter 1 (as a forward reference with a partial definition added above). Here it is invoked again in a more specific way — as the source of 2,3-BPG — without any explanation of how glycolysis produces this molecule. A student following the text will understand what glycolysis is only in the vaguest terms. The statement is used to explain where 2,3-BPG comes from, but gives the reader no mechanism.
**Suggested fix:** The text already handles this in the Altitude Adaptation section: *"the T-state sequesters 2,3-BPG … signals the cell to produce more."* This is adequate for physiological reasoning. A brief forward reference would be sufficient: *"2,3-BPG is produced in red blood cells as a byproduct of glycolysis (the glucose breakdown pathway covered in a later chapter)."* SMALL.

---

### Ambiguity 25 — "Henry's law" — SMALL
**Used at:** Opener Questions Revisited, Question 1 — *"Hemoglobin does not change the physics of O₂ solubility; it changes the effective capacity by providing a specific, high-affinity binding site that concentrates oxygen chemically (on Hb) rather than physically (dissolved in aqueous plasma)."* The sentence in the Opener Questions Revisited section uses: *"…concentrating oxygen in the binding site far beyond what Henry's law would allow for a simple solution."*
**Issue:** Henry's law has not been introduced anywhere in Chapters 1–3. It is invoked as a known law governing gas solubility in liquids.
**Suggested fix:** *"…far beyond what Henry's law (which states that gas solubility in a liquid is proportional to the partial pressure of that gas) would allow for a simple solution."* SMALL.

---

### Ambiguity 26 — "nicotinic acetylcholine receptors" (used before formal introduction) — SMALL
**Used at:** Chapter 3 does not mention nicotinic receptors. This appears in Chapter 4. *[See Chapter 4 flags below — not a Chapter 3 issue.]*

---

## Chapter 4: Enzymes and Catalysis

### Ambiguity 27 — "Boltzmann distribution" — SMALL
**Used at:** The Activation Energy Problem — *"At physiological temperatures, molecules have thermal energy distributed across a Boltzmann distribution."*
**Issue:** The Boltzmann distribution has not been defined anywhere in Chapters 1–4. It is invoked as a known concept to explain why only a fraction of molecules have enough energy to surmount the activation barrier. A pre-med student may have encountered this in physics or physical chemistry, but it has not been introduced in this text.
**Suggested fix:** Brief inline definition: *"At physiological temperatures, molecules have thermal energy distributed across a Boltzmann distribution — a statistical spread in which most molecules have moderate energy but a small fraction have much higher energy."* SMALL.

---

### Ambiguity 28 — "serine protease" / "trypsin" / "chymotrypsin" / "coagulation factors" (without prior introduction) — SMALL
**Used at:** Catalytic Strategies, Covalent Catalysis — *"Serine proteases (including trypsin, chymotrypsin, and the clinically important coagulation factors) work this way…"*
**Issue:** Serine proteases, trypsin, chymotrypsin, and coagulation factors are all named without prior introduction. The term "serine protease" is used correctly to illustrate covalent catalysis, but students have no prior exposure to what trypsin or chymotrypsin are, nor to coagulation factors. Proteases (enzymes that cleave peptide bonds) were briefly mentioned in Chapter 2 under covalent bonds, so the concept is not entirely new, but the named examples are new.
**Suggested fix:** *"Serine proteases — enzymes that cleave peptide bonds using an active-site serine — include trypsin and chymotrypsin (digestive proteases) and the coagulation factors (blood-clotting enzymes covered in a later chapter)."* SMALL.

---

### Ambiguity 29 — "acetylcholine" / "neuromuscular junction" / "action potential" / "motor end plate" (all used without prior introduction) — LARGE
**Used at:** Putting It Together: Organophosphate Poisoning, Acetylcholinesterase and Synaptic Transmission — *"A motor neuron fires an action potential. The action potential triggers release of acetylcholine (ACh) into the synaptic cleft. ACh diffuses to the motor end plate, binds nicotinic acetylcholine receptors, depolarizes the muscle, and triggers contraction."*
**Issue:** This section introduces an entire body of neuroscience and physiology at once without any prior foundation in the text. None of the following have been defined in Chapters 1–4: the neuromuscular junction (NMJ), action potential, motor neuron, synaptic cleft, motor end plate, acetylcholine as a neurotransmitter, nicotinic vs. muscarinic acetylcholine receptors, membrane depolarization, or membrane repolarization. The clinical through-line of the chapter depends on understanding all of these, and the explanation moves through them rapidly.
**The paragraph effectively requires a functional understanding of synaptic transmission before the enzyme-level story can be followed.** Pre-med students taking biochemistry alongside (but not after) physiology may encounter this chapter before they have seen the NMJ in any course.
**Suggested fix:** This warrants either a dedicated sidebar or a short introductory section titled something like "The Neuromuscular Junction: Background" placed before the organophosphate mechanism section. It should define: motor neuron, synapse/synaptic cleft, neurotransmitter, acetylcholine, ACh receptors (with a brief note that muscarinic and nicotinic subtypes exist on different tissues), action potential as an electrical signal, and membrane depolarization/repolarization as the process a synapse must complete before the next signal. This does not need to be long — five to eight sentences — but these concepts are genuinely undefined in the text and are required to follow the chapter's clinical anchor. LARGE.

---

### Ambiguity 30 — "muscarinic" vs. "nicotinic" receptors — SMALL
**Used at:** The Clinical Consequence: Cholinergic Crisis — *"Muscarinic effects (smooth muscle, glands, heart): bradycardia, bronchospasm…"* and *"Nicotinic effects (neuromuscular junction, autonomic ganglia): muscle fasciculations…"*
**Issue:** The distinction between muscarinic and nicotinic ACh receptors is introduced here for the first time, relying on different anatomy (smooth muscle vs. neuromuscular junction) as the differentiator, but neither receptor type has been defined. The text correctly lists which organs express which receptor type, but the molecular difference (muscarinic = G-protein coupled receptor; nicotinic = ion channel) is not stated, nor is there any prior context.
**Note:** This is partially covered by the LARGE flag in Ambiguity 29 — if a proper NMJ background section is added, this can be handled there. If Ambiguity 29 is addressed, Ambiguity 30 is largely resolved. Flagged here for completeness.
**Suggested fix:** In the proposed background section (Ambiguity 29): *"Acetylcholine receptors come in two families. Nicotinic receptors are ion channels located at the neuromuscular junction and autonomic ganglia; when activated, they directly depolarize the cell. Muscarinic receptors are G-protein coupled receptors on smooth muscle, cardiac muscle, and glands; their downstream effects include slowing the heart, stimulating secretions, and contracting smooth muscle."* SMALL once Ambiguity 29 is resolved.

---

### Ambiguity 31 — "bradycardia" / "bronchospasm" / "miosis" / "fasciculations" (clinical terms used without definition) — SMALL
**Used at:** The Clinical Consequence: Cholinergic Crisis — *"bradycardia, bronchospasm, increased secretions…miosis (pupillary constriction)…muscle fasciculations (initial excessive stimulation)."*
**Issue:** Several clinical terms are used without definition. "Miosis" and "fasciculations" are the only ones given inline glosses (miosis = pupillary constriction; fasciculations = initial excessive stimulation). "Bradycardia" (abnormally slow heart rate) and "bronchospasm" (constriction of the airways) are used without any explanation.
**Suggested fix:** *"bradycardia (abnormally slow heart rate), bronchospasm (constriction of the airways)…"* — brief parentheticals as already used for miosis and fasciculations. SMALL.

---

### Ambiguity 32 — "benzodiazepines" — SMALL
**Used at:** The Antidotes: Two Different Mechanisms — *"The full treatment picture for OP poisoning: atropine to block muscarinic effects immediately, 2-PAM to reactivate AChE before aging occurs, and benzodiazepines to control seizures (since excessive ACh at central synapses causes CNS excitation)."*
**Issue:** Benzodiazepines are mentioned without prior introduction. The parenthetical explains why they are used (to control seizures) but not what they are. Students who have not yet encountered pharmacology may not know this drug class.
**Suggested fix:** *"and benzodiazepines (a class of CNS depressant drugs that enhance GABA signaling and reduce neuronal excitability, used here to control seizures)."* SMALL.

---

### Ambiguity 33 — "protein kinase A" / "epinephrine" / "glycogen phosphorylase" / "glycogen synthase" — SMALL (multiple)
**Used at:** Regulation of Enzyme Activity, Covalent Modification — *"Glycogen phosphorylase (which breaks down glycogen) is activated by phosphorylation; glycogen synthase (which builds glycogen) is inhibited by phosphorylation. Both enzymes are phosphorylated by the same kinase (protein kinase A) in response to epinephrine…"*
**Issue:** Protein kinase A, epinephrine, glycogen phosphorylase, and glycogen synthase are all introduced by name without prior definition in Chapters 1–4. Glycogen itself (a glucose polymer for energy storage) has not been defined. Epinephrine (adrenaline) is used as a hormonal trigger without being introduced. The text provides functional descriptions of phosphorylase and synthase in parentheticals, which is helpful. However, the implicit assumption that students know what glycogen is and where it is stored is unfounded at this point in the text.
**Suggested fix:** Add a brief inline gloss for glycogen and epinephrine: *"Glycogen phosphorylase (which breaks down glycogen — the branched glucose polymer used as short-term energy storage in liver and muscle) is activated by phosphorylation; glycogen synthase (which builds glycogen) is inhibited by phosphorylation. Both are phosphorylated by protein kinase A (a kinase activated by the second messenger cAMP, itself triggered by epinephrine — the 'fight-or-flight' hormone released by the adrenal glands — covered in the signal transduction chapter)."* SMALL.

---

### Ambiguity 34 — "CTP" (cytidine triphosphate) and "pyrimidine biosynthesis" — SMALL
**Used at:** Allosteric Regulation — *"aspartate transcarbamoylase (ATCase) catalyzes the first committed step in pyrimidine biosynthesis. It is inhibited allosterically by CTP, the downstream product of the pathway."*
**Issue:** CTP (cytidine triphosphate) is named without defining what it is. The text identifies it as the downstream product of the pyrimidine biosynthesis pathway, which is adequate context for understanding the feedback regulation example, but "pyrimidines" and "CTP" have not been introduced. A student does not know whether pyrimidines are sugars, lipids, nucleotides, or something else.
**Suggested fix:** *"aspartate transcarbamoylase (ATCase) catalyzes the first committed step in pyrimidine biosynthesis (the pathway that makes the nucleotide building blocks cytosine, uracil, and thymine — required for DNA and RNA synthesis). It is inhibited allosterically by CTP (cytidine triphosphate, one of the end products of this pathway)."* SMALL.

---

## Known Backlog Items Relevant to This Scan

The following items from `backlog.md` were encountered during the scan and represent known issues. They are **not** duplicated as new findings but are noted for cross-reference:

1. **Peptide Bond: Formation and Resonance Diagrams** (backlog, Ch. 2) — The lack of a visual for resonance and planarity makes the explanation in Chapter 2 harder to follow, but the prose does define the partial double-bond character and planarity verbally. Not a term ambiguity, but a pedagogical gap.

2. **Phi/Psi Angles and Ramachandran Plot** (backlog, Ch. 2) — The phi and psi angles are introduced correctly in prose (the phi angle, $\phi$, and psi angle, $\psi$, are defined). The lack of the Ramachandran plot is a missing figure, not an ambiguity per this scan's definition.

3. **Ch. 3: Binding Site Geometry, Specificity, and $K_d$** (backlog) — The gap between the $K_d$ math and the molecular architecture that produces it is noted. The concepts used (shape complementarity, non-covalent contacts) have been defined in Chapter 2 and are not undefined when they appear in Chapter 3; the issue is one of synthesis rather than definition.

4. **Oxidation and Reduction** (backlog, resolved in Ch. 9) — Chapter 1 uses "oxidized" without an inline definition (Ambiguity 4 above). The backlog records this as resolved for Chapter 2 onward, but Chapter 1's usage pre-dates that resolution.

---

*End of report. Total ambiguities flagged: 32 distinct issues (some consolidated). SMALL: 28. LARGE: 2 (Ambiguities 10 and 29). Ambiguity 14 was investigated and cleared (definition present inline).*

*Status as of 2026-09-06: every item in this report is closed. See the Verification Pass table at the top.*
