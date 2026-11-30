# Ambiguity Report: Chapters 05–08

> **Scope:** Terms/concepts used in chapters 05–08 that were not defined or introduced in chapters 01–04 or earlier in the same chapter.
> **Already-known issues** (from `Docs/backlog.md`) are noted where they overlap with findings but are not re-flagged as new ambiguities.

---

## Chapter 5: Carbohydrates

### Ambiguity 1 — "Leloir pathway" — SMALL
**Used at:** "When It Breaks → Galactosemia" section ("the Leloir pathway")
**Issue:** The Leloir pathway is named without prior definition. The text immediately describes the three enzymatic steps in sequence, so the reader can infer what the pathway is, but the name itself is dropped without introduction. No prior chapter mentions it.
**Suggested fix:** Add a parenthetical inline: "...the **Leloir pathway** (the three-enzyme sequence that converts galactose to glucose-1-phosphate for entry into glycolysis)…"

---

### Ambiguity 2 — "Aldose reductase" — SMALL
**Used at:** "When It Breaks → Galactosemia" ("galactitol, a sugar alcohol formed by aldose reductase acting on galactose")
**Issue:** Aldose reductase is referenced as a named enzyme without any prior introduction. Its chemical function (reduction of aldoses to their corresponding polyol/sugar alcohol) is implied but never explained. The reader may not know what class of reaction this enzyme performs or what cofactor it uses.
**Suggested fix:** Add a brief inline explanation on first use: "…aldose reductase (an NADPH-dependent enzyme that reduces aldose sugars to their corresponding sugar alcohols)…"

---

### Ambiguity 3 — "NADPH" (as cofactor) — LARGE
**Used at:** "When It Breaks → Galactosemia" (aldose reductase uses NADPH) and "Monosaccharide Derivatives → Uronic acids" context implies redox chemistry
**Issue:** NADPH is used as a cofactor name without any prior definition. Chapters 01–04 never introduce NAD⁺, NADH, NADP⁺, or NADPH as biochemical entities. The backlog notes that NADPH is given "full quantitative treatment" in Chapter 9, and that "Chapter 2 has only a one-line inline definition of redox for disulfide bonds." That one-line mention in Ch. 02 covers only the reduction of disulfide bonds and does not introduce NADPH by name. Students reading Chapter 5 have no framework for what NADPH is.
**Suggested fix (LARGE):** The backlog confirms this is a resolved issue for Chapter 9, but Chapter 5 uses NADPH before Chapter 9 exists in the reading sequence. Add a brief bridging definition the first time NADPH appears in Chapter 5: "…aldose reductase (which uses **NADPH**, a reduced electron carrier introduced in detail in Chapter 9, as its reducing cofactor)…" This is sufficient for Chapter 5's purpose without pre-empting Chapter 9's full treatment. Placement: inline in the galactosemia section.

---

### Ambiguity 4 — "Lysosomal storage disorders" / "lysosomes" — SMALL
**Used at:** "Glycosaminoglycans" section ("accumulate in lysosomes") and "When It Breaks → Mucopolysaccharidoses" ("lysosomal storage disorders," "degradation fails and these polymers accumulate in lysosomes")
**Issue:** Lysosomes are referenced as a known organelle without any prior introduction. Chapters 01–04 cover protein structure, thermodynamics, hemoglobin binding, and enzyme kinetics, but no chapter introduces cell organelles (ER, lysosomes, Golgi, etc.). The term "lysosomal storage disorder" is used as if the reader knows what a lysosome does. Chapter 6 later introduces the ER in the context of lipid/protein processing, but lysosomes specifically are never defined anywhere in ch. 01–08 aside from these uses.
**Suggested fix:** Add one sentence on first use in Chapter 5: "Lysosomes are membrane-bound organelles in eukaryotic cells that contain acid hydrolases — enzymes active at low pH that degrade macromolecules delivered to them by the cell's trafficking machinery."

---

### Ambiguity 5 — "UDP-glucose" / "UDP-galactose" — SMALL
**Used at:** "When It Breaks → Galactosemia" ("swaps the phosphate for a UDP group from UDP-glucose, producing UDP-galactose")
**Issue:** UDP (uridine diphosphate) is used as a known entity — "a UDP group from UDP-glucose" — without any introduction. Nucleotides (ATP aside) have not been introduced in this textbook at this point. ATP was introduced in Chapter 1, so students know phosphate transfer chemistry in principle, but the specific chemistry of nucleotide-sugars (why a UDP group rather than, e.g., a phosphate group is transferred) is unexplained. The reader can follow the overall pathway from context, but the mechanistic logic of why UDP is involved is invisible.
**Suggested fix:** Add a brief inline explanation: "…a UDP group (uridine diphosphate, a nucleotide carrier that activates sugars for transfer reactions) from UDP-glucose…" This positions the concept without requiring a full treatment of nucleotide chemistry.

---

### Ambiguity 6 — "Hexokinase" — SMALL
**Used at:** "Monosaccharide Derivatives → Phosphorylation" ("essentially every glucose that enters a cell is immediately phosphorylated at C6 by hexokinase")
**Issue:** Hexokinase was mentioned in Chapter 1 (as the enzyme catalyzing glucose + ATP → glucose-6-phosphate + ADP in the coupled-reaction example). Chapter 4 covers enzyme kinetics in detail, including an allusion to glucokinase (though it names only hexokinase in Chapter 1). The name is therefore established from Chapter 1, but the description of hexokinase as trapping glucose in the cell is new information not covered previously and could generate confusion about whether this was already supposed to be known. This is a **borderline** ambiguity — the name was introduced; the membrane-trapping function was not. Since the function is explained inline in Chapter 5, this is adequately handled.
**Suggested fix:** No change needed — adequate inline explanation exists.

---

### Ambiguity 7 — "Glucokinase" — SMALL
**Used at:** "Polysaccharides → Starch" section ("absorbed by intestinal epithelial cells via sodium-glucose cotransporters (SGLT1)")
**Issue:** SGLT1 is used as a known entity at the end of the starch section. It was never introduced in chapters 01–04. While Chapter 7 provides a full treatment of SGLT1 as a cotransporter, Chapter 5 uses it without definition and a forward reference is absent. This is a forward-use ambiguity.
**Suggested fix:** Add a brief inline parenthetical: "…absorbed by intestinal epithelial cells via sodium-glucose cotransporters (SGLT1, a transporter discussed in detail in Chapter 7) entering circulation and the liver."

---

### Ambiguity 8 — "Glycolysis" (as a known pathway) — LARGE
**Used at:** Multiple locations: "When It Breaks → Galactosemia" ("once we move into Glycolysis in a future chapter"), "Polysaccharides → Glycogen" ("enters glycolysis"), and "2,3-BPG" mentions in Chapter 3 ("a byproduct of glycolysis").
**Issue:** Chapter 3 already introduced glycolysis as the source of 2,3-BPG ("2,3-Bisphosphoglycerate (2,3-BPG) is a highly charged molecule produced in red blood cells as a byproduct of glycolysis"). This established glycolysis as a named concept by Chapter 3. Chapter 5 uses it as an assumed term as well ("enters glycolysis"), which is consistent with the Chapter 3 introduction. Chapter 1 also uses "glycolysis" explicitly as a named future-covered pathway.

This is **not an ambiguity** — glycolysis as a term is introduced, if not explained, in Chapter 1, and Chapter 5 itself acknowledges it will be covered in a future chapter. Adequate forward-reference scaffolding exists.
**Status:** No change needed.

---

## Chapter 6: Lipids and Membranes

### Ambiguity 1 — "Electron transport chain (ETC)" and oxidation states of carbon — SMALL
**Used at:** "Triacylglycerols: Storage Lipids → Why Lipids Are Better Energy Storage Than Glycogen" ("Recall that oxidation state measures the degree of reduction (or oxidation) of carbon. Carbohydrate carbons are partially oxidized already...fatty acid carbons are almost fully reduced...more electrons per carbon means more energy released per carbon when those electrons are transferred to oxygen in the ETC.")
**Issue:** The electron transport chain (ETC) is invoked by name without prior definition. Chapter 1 mentions it once, in a clinical preview about DNP: "if you uncouple the cellular machinery that captures thermodynamic work" and "electrons tumbling down the electron transport chain." That single passing mention establishes the phrase but does not define what the ETC is or what it does. The Chapter 6 usage assumes students understand that the ETC is where electrons from fuel oxidation are ultimately used to generate ATP, which has never been explained. Furthermore, the concept of "oxidation state" of carbon atoms in biomolecules is introduced here without any prior treatment in chapters 01–04.
**Suggested fix:** For "oxidation state," add one sentence: "Oxidation state of a carbon reflects how many bonds it has to electronegative atoms (primarily oxygen): more oxygen bonds = more oxidized = less chemical energy remaining in that carbon." For ETC, either add "(the mitochondrial machinery that transfers electrons from fuel molecules to oxygen, covered in a later chapter)" or treat this as a forward reference consistent with the book's style.

---

### Ambiguity 2 — "Second messengers" — SMALL
**Used at:** "Fatty Acids → What a Fatty Acid Is" ("lipid derivatives act as components of cell signaling pathways, often acting as what are known as **second messengers**, as we will see in the cell signaling chapter.")
**Issue:** The term "second messengers" is used and bolded as if being introduced for the first time, and it is — it appears nowhere in chapters 01–04. Chapter 6 itself introduces it correctly here and refers forward to the signaling chapter. However, the term is used again in the same chapter ("Phosphatidylinositol (PI)... $IP_3$, which opens calcium channels in the ER... diacylglycerol (DAG, which activates protein kinase C). The lipid itself is the signaling precursor.") without the reader having yet read the signaling chapter. Within Chapter 6 alone, IP3 and DAG are called second messengers implicitly before the term is formally treated. The initial bolding and forward reference are technically adequate — the issue is whether a student reading Chapter 6 in isolation can make sense of IP3/DAG as second messengers with only a one-sentence definition.
**Suggested fix (SMALL):** The initial introduction is sufficient. Add one clarifying sentence after the first use: "A second messenger is a small intracellular signaling molecule generated in response to an extracellular signal, which then triggers a cascade of intracellular responses." This is minimal and prepares the reader for the PI/PIP2 discussion later in the same chapter.

---

### Ambiguity 3 — "Protein kinase C (PKC)" — SMALL
**Used at:** "Phospholipids → Head Groups → Phosphatidylinositol" ("diacylglycerol (DAG, which activates protein kinase C)")
**Issue:** Protein kinase C is introduced by name here without any prior definition of what a "protein kinase" is in this context. Chapter 4 introduced the concept of protein kinases briefly: "the most common covalent modification in signaling is phosphorylation...catalyzed by a **protein kinase**." So the class "protein kinase" is defined in Chapter 4. PKC by name, however, is new. The use here is acceptable given the Chapter 4 foundation.
**Suggested fix:** No change needed — Chapter 4 provides adequate foundation for the class; PKC is introduced inline.

---

### Ambiguity 4 — "Clathrin-coated vesicle" — SMALL
**Used at:** "When It Breaks → Familial Hypercholesterolemia" ("the receptor-LDL complex is internalized in a clathrin-coated vesicle, the vesicle fuses with a lysosome")
**Issue:** Clathrin-coated vesicles and the receptor-mediated endocytosis mechanism are described without any prior introduction of vesicular trafficking or endocytosis. The secretory/endocytic pathway is never introduced in chapters 01–07 within this textbook. While the text gives enough description to understand what is happening in the FH case, the reader has no conceptual framework for why a "clathrin-coated vesicle" is the mechanism of internalization.
**Suggested fix:** Add a brief inline gloss: "…internalized by **receptor-mediated endocytosis**: the receptor-LDL complex clusters in membrane pits coated on the cytoplasmic face by the protein clathrin, which drives membrane invagination and pinches off a vesicle carrying the receptor-ligand complex into the cell interior."

---

### Ambiguity 5 — "SREBP pathway" / "SREBP" — SMALL
**Used at:** "When It Breaks → Familial Hypercholesterolemia" ("Suppresses LDL receptor synthesis by reducing transcription through the SREBP pathway")
**Issue:** SREBP (sterol regulatory element-binding protein) is mentioned as a named pathway without any prior introduction. The concept of transcription factor regulation is not covered anywhere in chapters 01–08 of this book outside of the Chapter 8 nuclear receptor section, which comes after Chapter 6. The reader at this point has no framework for transcription-factor-mediated gene regulation.
**Suggested fix:** Add a brief inline: "…through the SREBP (sterol regulatory element-binding protein) pathway — a transcription factor that is activated when intracellular cholesterol falls and drives expression of the LDL receptor gene and cholesterol biosynthetic genes."

---

### Ambiguity 6 — "Sarcoplasmic reticulum" / "ER" for calcium — SMALL
**Used at:** "When It Breaks" section is not applicable here, but see Chapter 7 and 8 note. In Chapter 6, "Phosphatidylinositol (PI)" section: "$IP_3$, which opens calcium channels in the **ER**."
**Issue:** The endoplasmic reticulum (ER) as an intracellular calcium store is referenced without prior definition. While "ER" appears in a few places in the text (Chapter 2 briefly mentions the "endoplasmic reticulum" as the oxidizing environment for disulfide bond formation), no chapter has explained the ER as a calcium-sequestering compartment. The concept that IP3 mobilizes calcium from the ER is introduced here without the underlying cell biology being established.
**Suggested fix:** Add one sentence on first use in the IP3 context: "The ER (endoplasmic reticulum) serves as an intracellular calcium store; its lumenal calcium concentration (~0.1–1 mM) is much higher than the resting cytoplasmic calcium (~100 nM), creating a large gradient that IP3-gated channels rapidly discharge."

---

### Ambiguity 7 — "Apoptosis" — SMALL
**Used at:** "Membrane Asymmetry" section ("Externalization of PS to the outer leaflet is a signal for apoptosis (programmed cell death)")
**Issue:** "Apoptosis" is parenthetically defined as "programmed cell death" immediately on first use, which is adequate. This is not an ambiguity.
**Status:** No change needed.

---

### Ambiguity 8 — "GPI anchor" / "glycophosphatidylinositol" chemistry — SMALL
**Used at:** "Membrane Proteins → Lipid-anchored proteins → GPI-anchored proteins"
**Issue:** The GPI anchor is defined as "a phospholipid similar to phosphatidylinositol but whose head group is a short glycan chain linked to the C-terminus of the protein." This is self-contained and adequate given that phosphatidylinositol was just defined earlier in Chapter 6. No ambiguity.
**Status:** No change needed.

---

### Ambiguity 9 — "Myelin" as a lipid material — SMALL
**Used at:** "Sphingolipids → Sphingomyelin" ("abundant in the myelin sheath of nerve cells")
**Issue:** Myelin is mentioned as a known context for sphingomyelin. Chapter 7 provides a full treatment of myelin and myelination. Chapter 6 uses it as an assumed anatomical context without definition. This is a forward-reference issue.
**Suggested fix:** Add parenthetically on first use: "…in the myelin sheath of nerve cells (the lipid-rich insulating wrapping around axons discussed in Chapter 7)…"

---

## Chapter 7: Membrane Channels and Pumps

### Ambiguity 1 — "CFTR" introduced in Chapter 8 forward reference, not in Chapter 7 — LARGE
**Used at:** Chapter 8, "When It Breaks → Cholera" section: "Intestinal epithelial cells normally control fluid secretion partly through the **CFTR chloride channel** (Chapter 7)."
**Issue:** This is the exact ambiguity flagged in `Docs/backlog.md` under "Ch. 7: CFTR as a Worked Example of a Regulated Ion Channel." Chapter 8 refers back to Chapter 7 for CFTR, but CFTR is never introduced in Chapter 7. The backlog notes: "CFTR is never actually introduced in Chapter 7. The reference is currently a forward promise with no anchor."
**Status:** Already known (backlog item). No new finding, but confirmed present and unresolved.

---

### Ambiguity 2 — "Born energy" — SMALL
**Used at:** "Why the Bilayer Is a Barrier to Ions" ("the **Born energy** of transfer, the cost of moving a charge from a high-dielectric environment (water, ε ≈ 80) to a low-dielectric environment (hydrocarbon, ε ≈ 2)")
**Issue:** "Born energy" is introduced as a named concept but without adequate background. The concept of dielectric constant is assumed to be known. Chapter 2 mentions "dielectric constant" once in the context of salt bridges: "ionic interaction strength depends critically on the local dielectric constant." This establishes the concept but does not define dielectric constant formally. "Born energy" as a named physical quantity is not established anywhere prior. The reader can follow the logic from the surrounding explanation, but the named concept appears to be introduced properly here — it is bolded and defined inline. Borderline ambiguity.
**Suggested fix:** The inline definition provided ("the cost of moving a charge from a high-dielectric environment to a low-dielectric environment") is sufficient for the pre-med audience. No change needed if the context is clear, but the term "dielectric constant" could benefit from a one-phrase definition on its first use in this chapter: "…the **dielectric constant** (a measure of a medium's ability to shield charges from each other; water ε ≈ 80 is highly shielding; hydrocarbon ε ≈ 2 is nearly non-shielding)…"

---

### Ambiguity 3 — "Faraday's constant" — SMALL
**Used at:** "Electrochemical Gradients → Two Forces, One Ion" (the electrochemical gradient equation: "F is Faraday's constant (96.5 kJ/mol·V)")
**Issue:** Faraday's constant is defined inline with its value and units. However, its physical meaning (the charge per mole of electrons, or equivalently per mole of singly charged ions, linking electrical charge to moles) is not given. Students using the equation may not understand what Faraday's constant physically represents, which matters when deriving the sign of the electrochemical gradient.
**Suggested fix:** Expand the definition inline: "F is Faraday's constant (96.5 kJ/mol·V, representing the electrical charge carried by one mole of singly charged ions — it converts between chemical amounts in moles and electrical charge)."

---

### Ambiguity 4 — "Oligodendrocytes" and "Schwann cells" — SMALL
**Used at:** "Propagation → Myelination" ("Myelin is a lipid-rich wrapping provided by Schwann cells (peripheral nervous system) or oligodendrocytes (central nervous system)")
**Issue:** Schwann cells and oligodendrocytes are introduced as named cells providing myelin. This is a first introduction of these glial cell types anywhere in the text. They are named and correctly assigned (PNS vs. CNS) but no prior chapter has introduced glial cells as a category. This is a cell-biology concept with no prior anchor.
**Suggested fix:** Add a brief parenthetical: "Myelin is a lipid-rich wrapping provided by **Schwann cells** (specialized glial cells of the peripheral nervous system) or **oligodendrocytes** (glial cells of the central nervous system); both are non-neuronal cells whose primary role is to insulate axons."

---

### Ambiguity 5 — "SNARE complex" components (synaptobrevin, syntaxin, SNAP-25) — SMALL
**Used at:** "Synaptic Transmission → Presynaptic Release" ("Synaptotagmin interacts with the SNARE complex (synaptobrevin on the vesicle with syntaxin and SNAP-25 on the target membrane)")
**Issue:** SNARE proteins are named and their roles described inline. "SNARE" as an acronym is not expanded. The mechanism is adequately described functionally ("catalyzes vesicle fusion"), but students may be confused by the unexpanded acronym and three new protein names in rapid succession. This is a minor issue since the functional description is clear, but the acronym expansion would help.
**Suggested fix:** Add the expansion on first use: "…the **SNARE complex** (Soluble NSF Attachment protein REceptor; synaptobrevin on the vesicle membrane pairs with syntaxin and SNAP-25 on the target membrane to catalyze fusion)…"

---

### Ambiguity 6 — "Depolarization block" (at end of MCAT Angle) — SMALL
**Used at:** "The MCAT Angle" section: "sustained elevation produces desensitization of nAChR (receptors become unresponsive) and a **depolarization block**, which is actually inhibitory at high doses."
**Issue:** "Depolarization block" is introduced without prior explanation of the concept. While "depolarization" has been thoroughly defined throughout Chapter 7, the specific mechanism of depolarization block (where sustained depolarization inactivates voltage-gated Na+ channels and prevents further action potential generation) was not explicitly named or explained earlier. A student seeing this term for the first time needs to understand that a persistently depolarized membrane has all its Na+ channels in the inactivated state, making the muscle unexcitable.
**Suggested fix:** Add inline: "…a **depolarization block** (the endplate is locked in a depolarized state, voltage-gated Na⁺ channels remain inactivated and cannot generate action potentials, producing paradoxical flaccid paralysis despite ACh excess)…"

---

### Ambiguity 7 — "Caspase" — SMALL
**Used at:** This term does not appear in Chapter 7 directly. (It was used in Chapter 6 in the flippase/apoptosis context: "through caspase inactivation.") Chapter 6 uses "caspase" without definition. Caspases are proteases central to apoptosis; they are mentioned without any introduction.
**Used at (exact location):** Chapter 6, "Membrane Asymmetry → Flippase" sentence: "its failure in apoptotic cells (through caspase inactivation) allows PS to appear on the outer surface."
**Issue:** Caspase is used as a known entity. It has no prior introduction anywhere in chapters 01–07.
**Suggested fix:** Add a brief parenthetical in Chapter 6's apoptosis context: "…(through inactivation by **caspases**, the proteases that execute the apoptotic program)…"

---

## Chapter 8: Signal Transduction

### Ambiguity 1 — "CFTR" used as established term, but never defined in Chapter 7 — LARGE
**Used at:** "When It Breaks → Cholera": "Intestinal epithelial cells normally control fluid secretion partly through the **CFTR chloride channel** (Chapter 7). One of the signals that drives CFTR opening is cAMP, which activates PKA, which phosphorylates CFTR and keeps it open."
**Issue:** Chapter 8 cross-references Chapter 7 for CFTR, but Chapter 7 never introduces or defines CFTR. The backlog confirms this is a known unresolved issue. The parenthetical "(Chapter 7)" implies CFTR was covered there, which it was not. Any student reading Chapter 8 who looks back at Chapter 7 for context will not find it.
**Status:** Confirmed backlog item. Needs resolution in Chapter 7 as the backlog describes.

---

### Ambiguity 2 — "NAD⁺" used in the cholera mechanism — SMALL
**Used at:** "When It Breaks → Cholera" ("it catalyzes the **ADP-ribosylation** of G_αs. ADP-ribosylation is the covalent attachment of an ADP-ribose group, cleaved from **NAD⁺**, onto a residue of the target protein.")
**Issue:** NAD⁺ (nicotinamide adenine dinucleotide) is used as the donor molecule for ADP-ribosylation without any prior definition. Chapters 01–04 do not introduce NAD⁺. Chapter 3 mentions "NADH as a reducing agent" in the context of methemoglobin reductase ("methemoglobin reductase (which uses NADH as a reducing agent, more on NADH in a future chapter)"). That is the only mention of NAD⁺/NADH in chapters 01–07, and it is explicitly flagged as future content. Using NAD⁺ as the ADP-ribose donor in Chapter 8 without defining what NAD⁺ is puts students in the position of either knowing it already or accepting a black box.
**Suggested fix:** Add a brief inline definition: "…cleaved from **NAD⁺** (nicotinamide adenine dinucleotide, a metabolic coenzyme introduced in detail in a later chapter; for now, note that it carries an ADP-ribose group that can be transferred to modify target proteins)…"

---

### Ambiguity 3 — "Calmodulin" — SMALL
**Used at:** "G_q Pathway" section: "cytoplasmic Ca²⁺ activates many downstream targets, including the Ca²⁺-binding protein **calmodulin**, which in turn activates calmodulin-dependent kinases."
**Issue:** Calmodulin is introduced as "the Ca²⁺-binding protein calmodulin" with inline description. This is adequate for a first introduction. However, "calmodulin-dependent kinases" (CaM kinases) are mentioned as downstream targets without any elaboration. These kinases are a functional class not previously introduced. Given the survey level of the course, the inline description is sufficient, but students may want to know what these kinases phosphorylate.
**Suggested fix:** Acceptable as written for a survey course. No change needed unless the course covers Ca²⁺/CaM signaling in more depth elsewhere.

---

### Ambiguity 4 — "Pleckstrin homology (PH) domain" — SMALL
**Used at:** "Receptor Tyrosine Kinases → The Insulin Receptor and the PI3K/Akt Pathway": "Two kinases that carry a **pleckstrin homology (PH) domain** recognize PIP₃ and are recruited to the membrane together."
**Issue:** Pleckstrin homology domain is introduced with its expansion. "Pleckstrin" itself is not defined (it is a platelet protein after which the domain was named, but the name is incidental to understanding the function). The functional role — a domain that binds specific phosphoinositides — is adequately described by context. This is a new structural domain name without prior context, but the functional description is clear enough for a pre-med survey course.
**Suggested fix:** Add one clause: "…a **pleckstrin homology (PH) domain** (a protein module that specifically binds phosphoinositide lipids like PIP₃, anchoring the kinase to the membrane wherever PIP₃ is present)…"

---

### Ambiguity 5 — "SH2 domain" / "SH3 domain" — SMALL
**Used at:** "RTKs → Ras" section: "**Grb2:** An adapter protein with an **SH2 domain** that binds a specific phosphotyrosine on the activated RTK, and two **SH3 domains** that constitutively bind a proline-rich sequence on a second adapter, Sos."
**Issue:** SH2 and SH3 domains are introduced for the first time. SH2 domain is defined later in the same paragraph as recognizing "specific phosphotyrosine-containing sequences." SH3 domains are not explicitly defined; their function ("bind proline-rich sequences") is mentioned without explaining that this is a second protein-interaction module distinct from SH2. Both are new terms introduced simultaneously without adequate differentiation.
**Suggested fix:** Add one sentence clarifying both: "SH2 domains (Src Homology 2) recognize phosphotyrosine-containing peptide sequences; SH3 domains (Src Homology 3) recognize proline-rich peptide sequences. Together they allow adapter proteins like Grb2 to link phosphorylated receptors to downstream effectors."

---

### Ambiguity 6 — "FOXO transcription factors" — SMALL
**Used at:** "Insulin Receptor → PI3K/Akt Pathway" bullet: "**Gluconeogenesis suppression:** Akt phosphorylates **FOXO transcription factors**, excluding them from the nucleus and suppressing expression of gluconeogenic enzymes in the liver."
**Issue:** FOXO transcription factors are named without prior introduction. While the function is stated inline (they are transcription factors that drive gluconeogenic enzyme expression), gluconeogenesis itself has not been introduced in any chapter prior to Chapter 8. The term "transcription factor" also appears here for the first time in a non-nuclear-receptor context without definition.
**Suggested fix:** Add parenthetical: "…**FOXO transcription factors** (a family of nuclear proteins that, when active, drive expression of gluconeogenic enzymes; their exclusion from the nucleus suppresses glucose production by the liver)…" Add a brief note that transcription factors are regulatory proteins that bind DNA and control gene expression, if this has not been defined elsewhere at this point in the text.

---

### Ambiguity 7 — "mTOR" — SMALL
**Used at:** "Insulin Receptor → PI3K/Akt Pathway" bullet: "**mTOR activation:** Akt activates the **mTOR complex**, a master regulator of protein synthesis and cell growth."
**Issue:** mTOR (mechanistic target of rapamycin) is introduced as a named entity. The inline description ("a master regulator of protein synthesis and cell growth") is functional but the name "mTOR" is not expanded, and the name carries no intuitive meaning without the expansion or context. The connection between mTOR, the drug rapamycin, and its clinical relevance is absent.
**Suggested fix:** Add expansion: "…the **mTOR complex** (mechanistic Target Of Rapamycin — named after the immunosuppressive drug rapamycin that inhibits it), a master regulator of protein synthesis and cell growth that integrates nutrient and growth factor signals…"

---

### Ambiguity 8 — "TNF-α" and "IL-6" (inflammatory cytokines) — SMALL
**Used at:** "Insulin Receptor → Type 2 Diabetes and Insulin Resistance": "adipose tissue and the liver release elevated levels of free fatty acids and **inflammatory cytokines such as TNF-α and IL-6**."
**Issue:** TNF-α (tumor necrosis factor alpha) and IL-6 (interleukin-6) are named as cytokines without any prior definition of cytokines as a class, or of the specific proteins. Chapters 01–07 contain no introduction of cytokines, interleukins, or inflammatory signaling. The concept that adipose tissue secretes signaling proteins that affect distant cells is not previously established.
**Suggested fix:** Add one clause: "…**inflammatory cytokines** (secreted signaling proteins that mediate immune and metabolic responses between cells) **such as TNF-α (tumor necrosis factor alpha) and IL-6 (interleukin-6)**…"

---

### Ambiguity 9 — "JNK and IKK" (inflammatory kinases) — SMALL
**Used at:** "Type 2 Diabetes" section: "activate inflammatory kinases inside insulin-target cells, particularly **JNK and IKK**."
**Issue:** JNK (c-Jun N-terminal kinase) and IKK (IκB kinase) are named without any prior context. They are described functionally as inflammatory kinases that phosphorylate IRS-1 on serine, which is the relevant action. The names themselves are unexplained.
**Suggested fix:** Either expand the acronyms inline or drop the specific names in favor of the functional description: "…activate inflammatory kinases inside insulin-target cells (serine/threonine kinases that are turned on by inflammatory signals, particularly JNK and IKK)…" Alternatively, simply add the expansions: "…**JNK** (c-Jun N-terminal kinase) **and IKK** (IκB kinase)…" for completeness.

---

### Ambiguity 10 — "Gluconeogenesis" — LARGE
**Used at:** "Insulin Receptor → PI3K/Akt" bullet point: "Gluconeogenesis suppression: Akt phosphorylates FOXO transcription factors...suppressing expression of **gluconeogenic enzymes** in the liver."
**Issue:** Gluconeogenesis is used as a known concept in Chapter 8. It was not introduced in chapters 01–07. Chapter 1 mentions it in passing as part of the discussion of lactic acidosis ("Lactic acidosis: anaerobic glycolysis producing excess lactate"), but gluconeogenesis as a named pathway is never introduced. Chapter 7 and 8 both assume it is known. Chapter 8 specifically refers to "gluconeogenic enzymes" and suppression of hepatic glucose production, which requires understanding that gluconeogenesis is the pathway that makes glucose from non-carbohydrate precursors. For a student reading sequentially, this is a major undefined concept.
**Suggested fix:** Add a brief inline definition on first use: "…suppressing expression of **gluconeogenic enzymes** (the enzymes of **gluconeogenesis**, the metabolic pathway by which the liver synthesizes glucose from non-carbohydrate precursors such as amino acids, glycerol, and lactate — covered in detail in a later chapter)…"

---

### Ambiguity 11 — "Hormone response elements (HREs)" — SMALL
**Used at:** "Nuclear Receptors" section: "binding specific DNA sequences called **hormone response elements (HREs)**."
**Issue:** HREs are introduced and adequately named/described inline ("specific DNA sequences" that nuclear receptors bind). The concept of DNA sequences controlling gene expression is implied but not previously established in chapters 01–08 for the student reader. For a pre-med biochemistry course this level of description is likely sufficient, but students who have not taken genetics may find the concept of "DNA sequences that a protein binds to control gene transcription" unexplained.
**Suggested fix:** Add one clause: "…binding specific DNA sequences called **hormone response elements (HREs)** — short regulatory sequences in the promoter regions of target genes that, when bound by an activated nuclear receptor, either increase or decrease transcription of that gene."

---

### Ambiguity 12 — "Corepressor / Coactivator complexes" — SMALL
**Used at:** "Nuclear Receptors" section: "held to DNA but associated with corepressor complexes that silence gene expression...exchanges corepressors for coactivators."
**Issue:** Corepressors and coactivators are introduced as named entities without prior context. They are functional descriptions (corepressors silence, coactivators activate) that would benefit from one additional sentence of explanation.
**Suggested fix:** Add: "Corepressors are proteins that associate with transcription factors and recruit histone deacetylases and other machinery that compacts chromatin and silences gene expression; coactivators do the opposite, loosening chromatin and facilitating RNA polymerase assembly." For a survey course, a one-phrase description in a parenthetical would also suffice.

---

## Cross-Chapter Note: "Oxidation and Reduction" (redox reactions broadly)

The backlog entry "Oxidation and Reduction" notes that full treatment is placed in Chapter 9 and that earlier chapters have only a one-line inline definition for disulfide bonds. Chapters 6 uses "oxidation state" and references "electrons transferred to oxygen in the ETC" without any prior formal treatment of redox chemistry. Chapter 7 and 8 are not significantly affected. The LARGE ambiguity flagged in Chapter 6 (Ambiguity 1 above) addresses the most significant instance of this. The overall pattern is a known design choice and is flagged in the backlog as resolved at Chapter 9. No additional flagging is needed beyond what is noted above.

---

*Report generated by ambiguity scan of chapters 05–08 against defined knowledge base from chapters 01–04.*
*Backlog items confirmed present: CFTR in Ch. 7 (referenced by Ch. 8 but not defined in Ch. 7).*
