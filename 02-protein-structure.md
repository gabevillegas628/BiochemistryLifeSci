# Chapter 2: Protein Composition & Structure

![Chapter 2 banner: Energy Funnel](Assets/Ch02/EnergyFunnel.png)

---

## Opener Questions

Think about these before you read. Come back to them at the end and see if your answer changed.

1. A protein is denatured by heating, then slowly cooled. Under what conditions would you expect it to refold correctly, and what does that tell you about where the structural information is stored?

2. Sickle cell disease is caused by a single amino acid substitution in hemoglobin: glutamate is replaced by valine at position 6 of the beta chain. Glutamate carries a negative charge at physiological pH; valine is nonpolar and hydrophobic. Without knowing anything else about the molecular mechanism, predict what this substitution might do to the protein's behavior and explain your reasoning.

---

## The Big Picture

There is one principle that organizes all of biochemistry: **structure determines function**. The shape of something determines what it can do. Imagine a bottle opener: its shape lets it grab onto the lip of a bottle and get leverage on the cap, and it's made of metal, so it's rigid enough to give you leverage, so when you lift it up, it deforms the cap and pops it off. Its shape and what it's made of are ideally suited to opening bottles. While it's very good at that job, it would be very bad for trying to change a car tire. The same is true for proteins: they have a particular shape, and that shape is ideally suited for one job, and it does that job remarkably well. That's also why we have tens of thousands of different proteins being expressed in our cells (humans can create about 100,000 different proteins): each has a unique shape well suited for one, or maybe a couple of, specific jobs.

Sickle cell disease will be the through-line for this chapter. It is caused by a single NUCLEOTIDE (the individual building block of DNA and RNA) mutation in the gene encoding hemoglobin's beta chain, which changes ONE amino acid out of 146, which changes the surface chemistry of the protein in a small but specific region, which causes hemoglobin molecules to polymerize under low-oxygen conditions, which distorts red blood cells into rigid crescents that clog small vessels and rupture prematurely. That sounds like a lot, but it will make perfect sense by the end of this chapter.

---

## Forces That Shape Proteins

Before we talk about amino acids or protein structure, we need to establish the vocabulary of forces. These forces are obviously not unique to proteins, but understanding them is critical for understanding how proteins get their shapes, as mentioned above. You've more than likely seen these before, so if you're confident in your ability to identify and understand these forces, feel free to skip ahead.

### Covalent Bonds

Covalent bonds are the strongest forces in a protein. They provide the backbone, and every protein chain is a polymer called a **polypeptide**. Individual amino acids are held together via simple covalent bonds (which we refer to specifically as **peptide bonds**, which we'll look at in more detail a little later). Peptide bonds are the strongest protein-involved force with a bond energy of roughly 350 kJ/mol (about 10 ATPs' worth of energy).

A point worth making explicitly, because it connects directly to Chapter 1: peptide bond hydrolysis is thermodynamically favorable ($\Delta G^{\circ'} \approx -10$ to $-20$ kJ/mol). Proteins are NOT thermodynamically stable in water; they are metastable. Left alone, each and every peptide bond (there might be hundreds of them) in a protein in solution will break via hydrolysis. So the question is: how can proteins exist at all? Remember the point that $\Delta G^{\circ\prime}$ doesn't tell you anything about the time frame in which a process will happen, just that it **will** happen. That's what metastable means here: the bonds themselves are thermodynamically unstable, and they WILL break, but left to their own devices, it will take hundreds of years for that to happen, so they're **kinetically** stable. The mismatch between thermodynamic and kinetic stability is what **metastable** means (the meta here just means "ish," so literally "stable-ish").

The one interesting exception is the **disulfide bond**, formed between two cysteine residues when their sulfhydryl groups (-SH) are oxidized. Disulfide bonds have a bond energy of about 200 kJ/mol and are reversible: they can be broken by reducing agents (such as $\beta$-mercaptoethanol or dithiothreitol) and reformed under oxidizing conditions. Disulfide bonds are common in extracellular proteins and in proteins secreted into oxidizing environments. Inside most cells, the cytoplasm is reducing, and disulfide bonds are rare. This distinction matters for the Anfinsen experiment, which we will cover shortly.

### Hydrogen Bonds

Hydrogen bonds always sounded scary to me at first: they're not covalent, they're not ionic. Truth is, they're very simply an ionic bond which is able to form in specific circumstances. Consider an -NH bond. The nitrogen is considerably more electronegative than the hydrogen, so in reality, what you have is a $-^{\delta -}\text{N}-\text{H}^{\delta +}$. If the partially positive hydrogen happens to be near another electronegative atom, say an O or N, what you have is a hydrogen bond. Just a specialized kind of ionic bond (positive attracts negative).

$$\underbrace{C=O^{\delta -}}_{\text{acceptor}} \;\cdots\; \underbrace{^{\delta +}H-N}_{\text{donor}}$$

Individual hydrogen bonds are moderately weak: 2 to 30 kJ/mol, compared to 350 kJ/mol for a covalent bond. The weakness is a feature, not a bug, though. Hydrogen bonds are strong enough to provide structural stability but weak enough to be broken and reformed, which is necessary for protein function and for the folding process itself. A hydrogen bond is also directional: the donor, hydrogen, and acceptor must be approximately linear for the interaction to be strong. In the example above, the donor, hydrogen, and acceptor appear from right to left, NHO. This directionality is what makes hydrogen bonds so useful for building the precise, repeating geometries of secondary structures.

The collective power of hydrogen bonds is easy to underestimate. A typical protein has hundreds of backbone hydrogen bonds. Each one contributes modestly; together they provide substantial stability. More importantly, hydrogen bonds with water compete with intramolecular hydrogen bonds: an unfolded protein forms hydrogen bonds with surrounding water molecules, and folding requires displacing those water-protein hydrogen bonds and replacing them with intramolecular ones. The net stability gain from folding is actually quite small (often only 20 to 60 kJ/mol total for the entire protein), which is why proteins are surprisingly fragile and easily denatured.

### Ionic Interactions

I'm sure we've all had that friend. Opposites attract. While the mechanism of human attraction may be hopelessly complex and well beyond the scope of this course, we must not lose sight of the fact that we're scientists! We quantify things, and luckily for us, there exists a very simple way to quantify the attractive force between two oppositely charged entities. When two oppositely charged groups are in close proximity, they form a **salt bridge**, contributing 4 to 80 kJ/mol depending on the local environment. You can use this figure with your significant other; that's a free one on me. I imagine a dinner out is worth at least 60 kJ/mol, and you have to figure the two of you weigh at least 200 kg combined, so that's quite a bit of attractive force... This may be more applicable in the spring semester than in the fall, but there we have it.

Continuing on with my hamfisted analogy, the magnitude of attraction (or repulsion, should we be unlucky) is inversely proportional to distance. The closer we are, the greater the effect (attractive or repulsive), and it is given (thankfully) by a very simple equation:

$$\text{E}=\text{k}\frac{q_{1}q_{2}}{\text{D}\cdot r}$$

Where $\text{k}=1389$, the charge values (q) are in charge units (i.e., $\text{Na}^{+}=+1; \text{Cl}^{-}=-1$), and r is the distance between the charges **in Å.** Using these constants, the value of E will be in $\frac{\text{kJ}}{\text{mol}}$. $\text{D}$ is the **dielectric constant**. This accounts for the "stuff" in between the two charges getting in the way, decreasing the energy between them whether it's positive or negative. For water D=80 (unitless) and is what we'll be using as a rule (for reference D=1 in a vacuum since there's *nothing* in the way).

### Hydrophobic Interactions

Hydrophobic interactions are interesting in that they're not really a "force" on their own; it's an illusion arising from a much more interesting phenomenon.

Consider two non-polar molecules in solution. Since they're non-polar, they can't form H-bonds with water, so what's the water to do? Its best option is to form a cage around each non-polar molecule, so the waters can keep H-bonding with each other. Let's say it takes 10 water molecules to make a cage around 1 of these non-polar molecules. Two of them in solution means 20 water molecules are tied up in cages, and so water molecules order around them, so the entropy (S) of the system is low compared to if those same 20 water molecules were out making bonds and having a nicer time than you, spinning around and bumping into other molecules like a toddler (which is not possible if you're now responsible for creating a cage around a non-polar molecule).

Now bring those two non-polar molecules really close together, close enough that they act almost like one non-polar region. One shared cage might only take 14 waters, so 6 are now free to spin and bump into everyone. That increases S, so ΔS is positive, and as we saw in Chapter 1, a positive ΔS makes ΔG more negative. And so non-polar regions tend to cluster together, away from water, while polar regions tend to stay on the outside where they can interact with it. This is the major driving force for protein folding.

### Van der Waals Forces

Van der Waals forces are one step removed from black magic. Imagine you have two completely neutral atoms near each other. Ostensibly there should be no attraction OR repulsion between them. Perfectly logical, no notes. However, we live in a world that thoroughly enjoys (apparently) making our lives more difficult. At any given instant, the electron distribution around an atom strays from "perfect", giving it a momentary dipole. That momentary dipole then induces a momentary dipole in any atom near enough to it, creating a tiny electrostatic attraction for an infinitesimal amount of time. It might sound insignificant, but given enough of these interactions you have something measurable.

How measurable? Each one is only worth about 0.4 to 4 kJ/mol, but a folded protein has thousands of them. The catch is distance: too far apart and the attraction vanishes (it falls off as $\frac{1}{r^6}$), too close and the electron clouds repel each other. So the atoms have to fit together snugly, which is why the inside of a protein is tightly packed and not a loose blob of grease.

### Summary

| Force | Strength (kJ/mol) | Reversible? | Primary role |
|---|---|---|---|
| Covalent (peptide bond) | ~350 | No | Backbone scaffold |
| Disulfide bond | ~200 | Yes (reduction) | Tertiary stabilization, extracellular proteins |
| Hydrogen bond | 2-30 | Yes | Secondary structure, active sites |
| Ionic interaction | 4-80 | Yes | Salt bridges, active sites, DNA binding |
| Hydrophobic interaction | variable | Yes | Primary driving force for folding |
| Van der Waals | ~0.4 each | Yes | Core packing precision |

No single force explains protein structure.

1. The covalent backbone defines the sequence.
2. Hydrophobic interactions drive collapse.
3. Hydrogen bonds enforce geometry.
4. Ionic interactions and van der Waals forces provide specificity and stability.

Everything else in this chapter is an elaboration of how these forces cooperate to do useful things.

---

## The Amino Acids

### General Structure

<figure class="fig-left">
<img src="Assets/Ch02/aminoacid-db97eb.png" alt="" width="240">
<figcaption><strong>Figure 2.1: The general structure for an α-amino acid</strong></figcaption>
</figure>

An amino acid is more correctly an $\alpha$-amino carboxylic acid, with the general structure shown in Figure 2.1. Every amino acid shares the same core: a central **alpha-carbon** bonded to four groups at pH 7: an amino group ($-\text{NH}_{3}^{+}$), a carboxyl group ($-\text{COO}^{-}$), a hydrogen atom, and a variable **side chain** (also called the R group). The side chain is what makes each amino acid chemically distinct. In the twenty standard amino acids found in proteins, the R group ranges from a single hydrogen atom (glycine) to a large aromatic ring system (tryptophan).

The $\text{pK}_a$ values for the carboxyl and amino groups are roughly 3 and 9, respectively (it varies slightly from amino acid to amino acid depending on the R group). This means at physiological pH (7.4), the amino group is protonated and the carboxyl is deprotonated, as shown, so they exist as **zwitterions**: they carry both a positive and a negative charge simultaneously but are electrically neutral overall. If you can't tell why this is the case at pH 7.4, go back and review the Henderson-Hasselbalch section from Chapter 1.

All amino acids used in proteins (except glycine) have four chemically distinct groups bonded to the alpha-carbon, making it a **chiral center**. All amino acids in proteins are the L-configuration.

An aside: why are all amino acids in proteins the L-configuration? This is one of the many unsatisfying answers you will encounter in biochemistry: because that is the way it is, and we are stuck with it. Using both L- and D-amino acids would have required a completely parallel set of stereospecific enzymes such as the ribosome, the aminoacyl-tRNA synthetases, etc. Virtually every metabolic enzyme is L-specific. Once L-amino acids became established early in the history of life, the entire enzymatic machinery organized around them, making any change prohibitively costly. This is what biologists call a **frozen accident**: locked in not because it was optimal, but because it was good enough, and the cost of changing it exceeded any conceivable benefit. That is the real lesson of Darwin's natural selection, more so than Herbert Spencer's "survival of the fittest": evolution doesn't produce the best solution; it produces a solution that was "fit enough" to survive.

### The Peptide Bond

Amino acids are linked into chains by **peptide bonds**, formed when the carboxyl group of one amino acid reacts with the amino group of the next in a condensation reaction that releases water. The resulting chain is a **polypeptide**.

<figure>
<img src="Assets/Ch02/molecule-1106af.svg" alt="">
<figcaption><strong>Figure 2.2</strong> Peptide bond formation</figcaption>
</figure>

<figure class="fig-left">
<img src="Assets/Ch02/PBResonance-8bccba.svg" alt="" width="240">
<figcaption><strong>Figure 2.3</strong> Resonance of the peptide bond gives it partial double bond characteristics and so a peptide bond is planar.</figcaption>
</figure>

What makes the peptide bond remarkable is its partial double-bond character. Resonance delocalization allows the nitrogen's lone pair to be shared with the adjacent carbonyl carbon, which gives the C-N bond about 40% double-bond character. The consequence is that the six atoms involved in the peptide bond unit ($\text{C}_\alpha-\text{CO}-\text{NH}-\text{C}_\alpha$) are locked into a single plane. Rotation around the peptide bond itself is severely restricted.

This has a structural implication that cannot be overstated: the rigid planarity of the peptide bond limits where the backbone can go. The only free rotations in the backbone are around the bond from the alpha-carbon to the nitrogen (the phi angle, $\phi$) and from the alpha-carbon to the carbonyl carbon (the psi angle, $\psi$); see Fig 2.3. Not all combinations of phi and psi are sterically allowed, and the handful that are turn out to account for the entire catalog of secondary structure.

Because the peptide bond has partial double-bond character, it can be *cis* or *trans*, though as it happens virtually every peptide bond is in the *trans* configuration, with the two alpha-carbons on opposite sides of the C-N bond. The *cis* configuration places the side chains of adjacent residues close together, which creates steric clash that costs roughly 8 kJ/mol. The exception is proline, where *cis* and *trans* isomers are nearly equal in energy because proline's cyclic structure creates steric strain in both configurations anyway.

The chain always has a free amino group at one end (the **N-terminus**) and a free carboxyl group at the other (the **C-terminus**). By convention, sequences are written and numbered from N to C. Notice that while each amino acid will have at least two ionizable groups (the carboxyl and amino groups), once they're in a peptide bond, they are no longer ionizable. As an example in Fig 2.3, there are two amino acid residues shown. On their own, they would have 4 ionizable groups between them, but once the dipeptide shown in Fig 2.3 is formed, there are now only 2 ionizable groups: the terminal carboxyl and amino groups.

### The Twenty Amino Acids

Rather than listing all twenty alphabetically, which is how every student memorizes them and forgets them by the next week, we group them by side chain chemistry. The chemistry of the side chain determines where an amino acid ends up in a folded protein, how it behaves at physiological pH, and what role it can play.

<figure>
<img src="Assets/Ch02/ProteinogenicAminoAcids-38c6e3.svg" alt="">
<figcaption><strong>Figure 2.4: The twenty common amino acids grouped by properties</strong> Credit: By TungstenEinsteinium - Own work, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/Special:Redirect/page/117005436</figcaption>
</figure>

#### Nonpolar/Hydrophobic

**Glycine (Gly, G):** The smallest amino acid; its side chain is a single hydrogen atom. Because glycine has no real side chain, it has the most conformational flexibility of any amino acid. It is also the only amino acid that is not chiral since the alpha carbon is a methylene ($-\text{CH}_{2}-$). Glycine is found wherever the backbone needs to make a tight turn that would be sterically blocked by any larger side chain.

**Alanine (Ala, A):** A methyl group. Small, nonpolar, and ubiquitous. Alanine is the "default" nonpolar residue; when protein chemists want to eliminate a side chain without dramatically changing the backbone, they often substitute alanine since it's relatively stable and boring.

**Valine (Val, V), Leucine (Leu, L), Isoleucine (Ile, I):** Branched aliphatic chains of increasing size. All three are strongly hydrophobic and are the primary residents of the hydrophobic core. Leucine is the most commonly occurring amino acid in protein cores. Valine is the amino acid that replaces glutamate in sickle hemoglobin; its hydrophobicity is the entire problem, as we'll see.

**Proline (Pro, P):** Unique in that its side chain loops back and forms a covalent bond with the backbone nitrogen, incorporating the nitrogen into a five-membered ring. The result is that proline has no backbone N-H group and therefore cannot donate a hydrogen bond from the backbone. That missing hydrogen bond is the main reason proline is scarce inside alpha helices and beta sheets. The ring also constrains the phi angle and puts a fixed kink in the chain. Proline is a helix breaker and a chain-direction changer. It is commonly found at the start of helices and at turns between secondary structure elements.

**Methionine (Met, M):** Contains a sulfur atom in its side chain but is overall nonpolar and mildly hydrophobic. Methionine is also notable as the initiator amino acid: all proteins in eukaryotes begin synthesis with methionine, though this first residue is often cleaved after translation.

#### Aromatic

**Phenylalanine (Phe, F):** This one's easy to remember: **phenyl**alanine, it's just alanine with a benzene ring. Purely hydrophobic, large, and a common core resident. Aromatic rings can also engage in pi-stacking interactions (favorable face-to-face or edge-to-face arrangements of ring systems), which contribute to stability at protein-protein and protein-ligand interfaces.

<figure class="fig-right">
<img src="Assets/Ch02/Protein-Stuff-3-fae5ca.svg" alt="" width="240">
<figcaption><strong>Figure 2.5.</strong> Phosphorylation of tyrosine</figcaption>
</figure>

**Tyrosine (Tyr, Y):** Another simple one: this is just phenylalanine + an $-\text{OH}$. The hydroxyl group makes tyrosine capable of hydrogen bonding, so it can appear on protein surfaces as well as in the core. Tyrosine has a pKa around 10 for its hydroxyl group, so it is protonated (neutral) at physiological pH but can donate protons in enzyme active sites under the right conditions. Tyrosine is also a common site of phosphorylation in signal transduction pathways.

**Tryptophan (Trp, W):** The largest amino acid, with a bicyclic indole ring system. Tryptophan can both hydrogen bond (via the N-H of the indole) and engage in pi-stacking. It is strongly hydrophobic overall. Tryptophan absorbs ultraviolet light at 280 nm, which is why protein concentration is routinely measured at A$_{280}$.

#### Polar, Uncharged

<figure class="fig-right">
<img src="Assets/Ch02/Protein-Stuff-5-613729.svg" alt="" width="240">
<figcaption><strong>Figure 2.6.</strong> Phosphorylation of serine</figcaption>
</figure>

**Serine (Ser, S) and Threonine (Thr, T):** Both carry a hydroxyl group: the side chain is a small alcohol. Both can hydrogen bond, and both are common sites of **phosphorylation** by protein **kinases** (covered in a later chapter on signal transduction).

**Cysteine (Cys, C):** The sulfhydryl group (-SH) makes cysteine chemically unusual. In reducing environments (the cytoplasm), cysteine exists as the free thiol (-SH). In oxidizing environments (the endoplasmic reticulum, an organelle where secreted proteins are processed and folded, and the extracellular space), two cysteine residues can be oxidized to form a disulfide bond (-S-S-). Disulfide bonds dramatically stabilize proteins that are secreted from cells and must function in environments less controlled than the cytoplasm. Cysteine is also a nucleophile and metal-binding ligand in many enzyme active sites.

**Asparagine (Asn, N) and Glutamine (Gln, Q):** Both carry amide groups, which can donate and accept hydrogen bonds but do not ionize at any physiological pH. Asparagine is a common site for **glycosylation** (attachment of carbohydrate chains), particularly on extracellular proteins. We'll revisit why this modification using sugar matters when we look at carbohydrates more closely. They can be thought of as the non-ionizing versions of aspartate and glutamate.

#### Positively Charged (Basic)

**Lysine (Lys, K):** The epsilon-amino group on a long, flexible four-carbon chain has a pKa of about 10.5. At physiological pH 7.4, it is fully protonated and carries a positive charge. Lysine is strongly hydrophilic and almost always on the protein surface. Its positive charge makes it an ideal binding partner for negatively charged molecules: DNA phosphate groups, acidic lipids, phosphorylated substrates. Lysine is also a common site of post-translational modifications: chemical changes made to the protein after it is synthesized, including ubiquitination (tagging the protein for destruction by the proteasome, a large cellular complex that breaks down tagged proteins) and acetylation (neutralizing the positive charge, often regulating gene expression).

**Arginine (Arg, R):** The guanidinium group has a pKa above 12. Arginine is essentially always positively charged at any biological pH. The guanidinium group is planar and can form multiple hydrogen bonds simultaneously, making arginine an especially effective binder of phosphate groups and carboxylate groups. Where lysine is a single positive charge on a flexible tether, arginine is a flat, multi-dentate positive group. Many enzyme active sites use arginine specifically to grip phosphate-containing substrates.

**Histidine (His, H):** The imidazole side chain has a pKa of approximately 6.0 in free solution, and this is what makes histidine biochemically unique. In many situations, such as in the active site of a protein where catalysis occurs, the $\text{pK}_a$ of His is very close to 7. This means that, at pH 7.4, these histidines sit just above their pKa, close to the 50/50 boundary between protonated (positively charged, His$^+$) and deprotonated (neutral, His) forms. A small shift in local pH or a change in nearby electrostatic environment (as discussed in Chapter 1) can push histidine from one form to the other. This makes histidine the only amino acid that can act as both an acid and a base at physiological pH, which is why it appears in the active site of an enormous fraction of all enzymes. When you encounter an enzyme mechanism in a later chapter and there is a histidine doing the proton-shuffling, this is why.

#### Negatively Charged (Acidic)

**Aspartate (Asp, D) and Glutamate (Glu, E):** Both carry a carboxylate group with a pKa around 3.5 to 4.5. At physiological pH 7.4, both are fully deprotonated and carry a negative charge. Both are strongly hydrophilic and almost always at the protein surface or in enzyme active sites. The difference between them is one methylene group: aspartate has a two-carbon side chain, glutamate has a three-carbon side chain. This difference in reach matters in specific binding and catalytic contexts. Glutamate is the amino acid at position 6 in normal hemoglobin beta chains; its negative charge is what keeps hemoglobin molecules from sticking to each other.

### Ionizable Side Chains: Connecting Back to Chapter 1

The side chain pKa values listed above are measured in free solution. As discussed at the end of Chapter 1, local electrostatic environments inside proteins can shift apparent pKa values substantially, sometimes by 2 to 3 units. The histidine in a given enzyme active site might have an apparent pKa of 7.5 rather than 6.0 because a nearby negative charge stabilizes the protonated form. The cysteine that acts as a nucleophile in a different enzyme might have its apparent pKa shifted from 8.3 down to 4 or lower by nearby positive charges and hydrogen bond donors, making it a much better nucleophile at physiological pH than a free cysteine in solution.

The Henderson-Hasselbalch equation applies directly:

$$\text{pH} = pK_a + \log\frac{[A^-]}{[HA]}$$

Given a side chain's apparent pKa and the local pH, you can determine its protonation state. The entire logic from Chapter 1 transfers here intact. What changes in proteins is that the pKa is usually not the free solution value, since the environment can vary so wildly, but the standard values are still a useful measure, since they can tell you the rough properties (acidic or basic) of a given residue.

**Reference table: all twenty amino acids**

| Amino Acid | 3-letter | 1-letter | Group | Charge at pH 7.4 | Ionizable Side Chain | Side Chain pKa |
|---|---|---|---|---|---|---|
| Glycine | Gly | G | Nonpolar, aliphatic | Neutral | No | — |
| Alanine | Ala | A | Nonpolar, aliphatic | Neutral | No | — |
| Valine | Val | V | Nonpolar, aliphatic | Neutral | No | — |
| Leucine | Leu | L | Nonpolar, aliphatic | Neutral | No | — |
| Isoleucine | Ile | I | Nonpolar, aliphatic | Neutral | No | — |
| Proline | Pro | P | Nonpolar, aliphatic | Neutral | No | — |
| Methionine | Met | M | Nonpolar, aliphatic | Neutral | No | — |
| Phenylalanine | Phe | F | Aromatic | Neutral | No | — |
| Tyrosine | Tyr | Y | Aromatic | Neutral | Yes | ~10.5 |
| Tryptophan | Trp | W | Aromatic | Neutral | No | — |
| Serine | Ser | S | Polar, uncharged | Neutral | No | — |
| Threonine | Thr | T | Polar, uncharged | Neutral | No | — |
| Cysteine | Cys | C | Polar, uncharged | Neutral | Yes | ~8.3 |
| Asparagine | Asn | N | Polar, uncharged | Neutral | No | — |
| Glutamine | Gln | Q | Polar, uncharged | Neutral | No | — |
| Lysine | Lys | K | Basic | Positive (+1) | Yes | ~10.5 |
| Arginine | Arg | R | Basic | Positive (+1) | Yes | ~12.5 |
| Histidine | His | H | Basic | Mostly neutral* | Yes | ~6.0 |
| Aspartate | Asp | D | Acidic | Negative (−1) | Yes | ~3.9 |
| Glutamate | Glu | E | Acidic | Negative (−1) | Yes | ~4.1 |

*Histidine is ~96% deprotonated (neutral) at pH 7.4 given its pKa of 6.0, but sits close enough to physiological pH that small environmental shifts can push it either way. This is what makes it uniquely useful in enzyme active sites.

---

## Levels of Protein Structure

The three-dimensional organization of a protein is described at four levels, each building on the one below: primary, secondary, tertiary, and quaternary.

### Primary Structure

<figure class="fig-left">
<img src="Assets/Ch02/Aminoacids_table-532fe5.svg" alt="">
<figcaption><strong>Figure 2.7.</strong> Genetic code wheel. Codon is read from inside to outside. Credit By Mouagip - Codons aminoacids table.png, Public Domain, https://commons.wikimedia.org/wiki/Special:Redirect/page/5986132</figcaption>
</figure>

A brief note on where protein sequences come from, because this chapter uses genetic vocabulary throughout. Each protein's amino acid sequence is determined by the gene that encodes it. The flow of information goes: DNA (the stored sequence in the nucleus) is copied into messenger RNA (mRNA), which is then read by the **ribosome**, a large molecular machine that synthesizes the protein. The ribosome reads the mRNA in three-nucleotide chunks called **codons**, and each codon specifies one amino acid, according to the chart shown in Fig 2.7. A mutation in the DNA changes a codon, which can change an amino acid in the protein, though not always; notice that most amino acids can be coded for by multiple codons. This course covers metabolism and protein biochemistry rather than molecular genetics in depth, but the connection is central to understanding how a single DNA change produces a disease like sickle cell anemia.

The **primary structure** of a protein is its amino acid sequence, written from the N-terminus to the C-terminus (this is a convention which comes from the fact that proteins are synthesized in the cell in the N→C direction). It is the only level of structure *directly* specified in the genetic code: each codon maps to one amino acid, and the ribosome strings them together in order, held together by peptide bonds. But "directly" is doing a lot of work in that sentence. One of the seminal experiments in biochemistry was performed by Christian B. Anfinsen in the 1950s and 60s, which demonstrated that the amino acid sequence of a protein *alone* is sufficient to determine how a protein folds, which means all higher-order structure is ultimately encoded in DNA too, just indirectly. AlphaFold (an AI system developed by DeepMind that predicts protein structure from sequence alone) made the same argument computationally: given only a sequence, it predicts structure with near-experimental accuracy. We'll take a close look at Anfinsen's experiment in a bit.

$$
\underbrace{\text{H}_3\text{N}^{+}}_{\text{N-terminus}}-\overset{\substack{R_1 \\ |}}{C_\alpha} - CO - NH - \overset{\substack{R_2 \\ |}}{C_\alpha} - CO - NH - \cdots - NH - \overset{\substack{R_n \\ |}}{C_\alpha} - \underbrace{\text{COO}^{-}}_{\text{C-terminus}}
$$

Primary structure is where the sickle cell mutation lives. In normal hemoglobin (HbA), positions 1 to 7 of the $\beta$ chain read: VHLTPEE (if you can't read that, you need to practice your single letter codes more). Sickle cell disease occurs when the *HBB* gene, which codes for $\beta$ globin, acquires one single A>T mutation. This changes the 6th codon from GAG, which codes for glutamate, to GTG, which codes for valine. The resulting amino acid sequence is then VHLTPVE. A mutation like this is written as "E6V", meaning an E at position 6 has been replaced with a V. Everything that follows from it, the polymerization, the sickling, the symptoms, is a consequence of that single change in primary structure.

### Secondary Structure

**Secondary structure** refers to regular, repeating local structures stabilized by hydrogen bonds between backbone groups. Note what is not involved: side chains. Secondary structure is purely a backbone phenomenon, driven by the geometry of the polypeptide chain and the hydrogen bonding potential of backbone C=O and N-H groups.

#### The Ramachandran Plot

Go back to the peptide bond for a moment, and remember that each residue has exactly two adjustable angles: $\phi$, the rotation about the $N-C_\alpha$ bond, and $\psi$, the rotation about the $C_\alpha-C$ bond (Fig 2.3), while the peptide bond itself is planar. So the entire shape of a polypeptide backbone, every fold it could ever adopt, comes down to a list of $\phi$/$\psi$ pairs.

So which pairs does the backbone actually use? G. N. Ramachandran asked that question in 1963 and answered it with hard-sphere geometry rather than a database of structures, mostly because in 1963 there were almost no structures to look at. He worked out which combinations force two atoms to occupy the same space, threw those out, and plotted what was left over. The plot of the remaining "allowed" $\phi$ and $\psi$ angles carries his name, the **Ramachandran Plot**.

<figure class="fig-right">
<img src="Assets/Ch02/Ramachandran_Generic2.jpg" alt="Ramachandran plot for a generic amino acid residue">
<figcaption><strong>Figure 2.8.</strong> Ramachandran plot for a general residue, meaning any amino acid other than glycine or proline, plotted from roughly 100,000 residues in high-resolution crystal structures. Image by Dcrjsr, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Ramachandran_plot_general_100K.jpg">Wikimedia Commons</a>. Underlying data from Lovell et al. 2003.</figcaption>
</figure>

Each axis runs from $-180°$ to $+180°$, so the square covers every conformation you could physically ask the backbone for. Each dot is one residue from one real, solved structure. The inner contours enclose the favored regions, the outer contours the merely allowed ones.

Notice that most of the plot is actually empty. Those conformations are not rare, or strained, or energetically expensive; they are impossible. At most $\phi$/$\psi$ combinations, backbone atoms and the first side chain carbon (the $C_\beta$) would have to sit on top of each other, and obviously two atoms can't occupy the same space (at least in our universe). In real structures from actual structural experiments, about 98% of residues land inside the favored regions.

There are two crowded regions which are most favored, both in the left half of the plot. The lower one, near $\phi = -60°$, $\psi = -45°$, is the $\alpha$ helix. The upper one, near $\phi = -120°$, $\psi = +130°$, is the $\beta$ sheet. There is a third, much thinner cluster over in the right half, the left-handed alpha helix, which is strained for most residues and correspondingly uncommon, which is why the region isn't as large as the other two; it's not as favored.

So what are these helices and sheets and why do they exist? What's interesting here is that this is not a case of evolution arriving at a solution that's "fit enough" like we saw with the L-amino acid question. Here the answer is even sillier. After you rule out all of the disallowed $\phi/\psi$ pairs, the pictured regions are just what's left over. It so happens that if you take a bunch of amino acid residues in a row and apply $\phi/\psi$ in the $\alpha$ region, that stretch of amino acids forms a coil or helix. Same for the $\beta$ region of the plot. It's not some clever solution that evolution came up with; it just exists because everything else is impossible.

#### Glycine and Proline: The Two Exceptions

<figure class="fig-left">
<img src="Assets/Ch02/Ramachandran_plot_Gly.jpg" alt="Ramachandran plot for glycine" width="380">
<figcaption><strong>Figure 2.9.</strong> Ramachandran plot for glycine alone, from 500 proteins solved at 1.7 Angstrom resolution. Compare the populated right half against the generic plot above. Image by Dcrjsr, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Ramachandran_plot_Gly.jpg">Wikimedia Commons</a>. Underlying data from Lovell et al. 2003.</figcaption>
</figure>

That plot in Fig 2.8 leaves out glycine and proline, and for good reason.

Glycine's side chain is a single hydrogen atom, so glycine has no $\text{C}_\beta$ at all. The $\text{C}_\beta$ clash that emptied most of the generic plot doesn't apply to glycine. Notice also that the whole plot for Gly is nearly symmetric about the origin. That is not a coincidence: glycine is the only amino acid that is *achiral*. Since there's no side chain to distinguish them, $(\phi, \psi)$ and $(-\phi, -\psi)$ look the same to a glycine.

Because glycine has more "allowed" $\phi/\psi$ combinations, it's quite useful in a tight spot (literally). You find Gly very often when you need a tight turn in the backbone since it's the only amino acid that can adopt those angles at all.

<figure class="fig-right">
<img src="Assets/Ch02/Ramachandran_plot_Pro.jpg" alt="Ramachandran plot for proline" width="380">
<figcaption><strong>Figure 2.10.</strong> Ramachandran plot for proline alone. The pyrrolidine ring confines the entire distribution to a narrow vertical stripe. Image by Dcrjsr, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Ramachandran_plot_Pro.jpg">Wikimedia Commons</a>. Underlying data from Lovell et al. 2003.</figcaption>
</figure>

Proline has the opposite problem. Its side chain loops back onto its own backbone nitrogen, and that ring physically blocks rotation about the $N-C_\alpha$ bond. $\phi$ is stuck near $-60°$, and the whole plot collapses into a narrow vertical stripe. $\psi$ is still free, which is why the stripe has structure to it: one cluster low, near $\psi = -35°$, and a larger one high, near $\psi = +150°$, called the **polyproline II** conformation. The upper ppII cluster is critical since it represents Pro in the backbone conformation of collagen, the most abundant protein in your body, and it shows up throughout the flexible linkers that connect protein domains.

Interestingly, there's also an $\alpha$ cluster in the proline plot. Pro is generally referred to as a "helix breaker," meaning that you don't find it in $\alpha$ helices, but the plot clearly shows that's not the case. Yes, its $\phi$ angle is restricted, but it's restricted at around $-60^{\circ}$, which would allow it to form a helix. So why is Pro usually thought of as a helix breaker? Two reasons, and neither one is $\phi$.

1. It has no backbone N-H, so it cannot donate the hydrogen bond that holds a helix together, as we'll see in the next section.
2. Its ring runs into the backbone of the residue just before it.

The result is that a proline in the middle of a helix produces a hard kink rather than a clean stop, while a proline in the *first* turn of a helix is perfectly comfortable. That is exactly where you tend to find them, and if you think about which hydrogen bonds exist at the start of a helix, you can work out why: the first few residues have no $i-4$ partner to bond with in the first place, so the missing N-H costs nothing.

#### The Alpha Helix

The **alpha helix** is a right-handed coil in which the backbone spirals around a central axis (Fig 2.11A). Each residue advances the helix 1.5 Angstroms along the axis and rotates it 100 degrees (Fig 2.11B), giving 3.6 residues per complete turn. The stabilizing hydrogen bonds run parallel to the helix axis, connecting the carbonyl oxygen of residue $i$ to the amide nitrogen of residue $i+4$. Every backbone C=O and every backbone N-H in the interior of the helix is hydrogen bonded.

<figure>
<img src="Assets/Ch02/alpha-helix-bd5cad.svg" alt="">
<figcaption><strong>Figure 2.11.</strong> Anatomy of an alpha helix</figcaption>
</figure>

The side chains project outward and downward from the helix axis, away from the core of the helix. This means side chains do not determine whether a helix forms; what matters is whether the backbone can adopt the phi/psi angles required ($\phi \approx -60^{\circ}$, $\psi \approx -45^{\circ}$), which is to say the alpha basin of the Ramachandran plot. Very large side chains may introduce steric clash between adjacent residues and destabilize helical geometry, and proline disrupts helices for the hydrogen bonding and packing reasons described above.

A useful property of some helices is the **amphipathic helix**, in which hydrophobic residues cluster on one face and hydrophilic residues on the other. This organization is common in membrane-spanning helices (the hydrophobic face contacts the lipid bilayer) and in helices that form coiled-coil structures at protein-protein interfaces.

#### The Beta Sheet

The **beta sheet** consists of extended polypeptide strands (beta strands) laid side by side, held together by hydrogen bonds between the backbone groups of adjacent strands. In a beta strand, the backbone is nearly fully extended, and the side chains alternate above and below the plane of the sheet on successive residues (Fig 2.12 A and B; notice how R groups are alternating towards and away from you). Interestingly, this means that one side of a sheet could have different properties than the other side. One face of a sheet could be polar and the other side non-polar, for example, which is a real pattern we see in proteins like porins.

<figure>
<img src="Assets/Ch02/beta-sheet-b41851.svg" alt="">
<figcaption><strong>Figure 2.12.</strong> Anatomy of a β sheet</figcaption>
</figure>

Beta sheets come in two flavors. In an **antiparallel** beta sheet, adjacent strands run in opposite directions (one N-to-C, the next C-to-N). The hydrogen bonds are linear and strong. In a **parallel** beta sheet, adjacent strands run in the same direction. The hydrogen bonds are slightly angled and somewhat weaker. Antiparallel sheets are more stable and more common, but both are found in proteins.

Beta sheets are not flat; they are pleated. The alternating side chains project above and below the plane, and the backbone alternates slightly above and below as well. Looking at a beta sheet edge-on, it has a gentle corrugated appearance.

#### Loops and Turns

The secondary structure elements that connect helices and strands are **loops** (irregular regions) and **turns** (short, defined reversals of chain direction).

<figure class="fig-left">
<img src="Assets/Ch02/7275-a01123.png" alt="" width="380">
<figcaption><strong>Figure 2.13.</strong> Fv fragment of antibody D1.3 bound to its antigen, hen egg white lysozyme. PDB: 1VFB, T.N. Bhat et al., https://doi.org/10.1073/pnas.91.3.1089 (1994).</figcaption>
</figure>

Since loops are described as "irregular," it sounds like they're just waving in the breeze, but while there's no single structure which defines a loop, any given loop **does** have a defined structure stabilized by hydrogen bonding. Figure 2.13 shows a lysozyme antibody; the loops are shown in blue. Because they're stabilized by H-bonding, the same loops will look identical in another one of these antibodies. But notice how none of the loops, even in this single protein, look the same. So loops don't have a defined pattern the way helices or strands do, but they do have *A* structure. Loops are very common at binding sites and active sites, where their flexibility and surface exposure make them ideal for molecular recognition, as is the case here in Fig 2.13: the six loops circled in the figure are the actual antigen-binding site of this antibody.

A specific type of turn, the **beta turn**, uses four residues to reverse the chain direction by 180 degrees. Beta turns often connect the two strands of an antiparallel beta sheet and commonly contain glycine (for flexibility) or proline (for its fixed phi angle, which helps enforce the turn geometry).

### Tertiary Structure

**Tertiary structure** is the complete three-dimensional arrangement of all atoms in a single polypeptide chain: how the helices, sheets, turns, and loops are packed together in three-dimensional space. This is the level of structure at which proteins become individual molecular machines with specific shapes, specific surfaces, and specific functions.

The organizing principle of tertiary structure is the **hydrophobic core**. As a polypeptide folds, the dominant thermodynamic force is the hydrophobic effect: nonpolar side chains are driven to the interior, away from water, while charged and polar side chains are pushed to the surface. The result is a protein with a densely packed, nonpolar interior and a hydrophilic exterior in contact with aqueous solvent. Van der Waals interactions fine-tune the packing of the core while hydrogen bonds and ionic interactions provide additional stability and precision.

Many large proteins are organized into **domains**: discrete structural units that fold independently and often have distinct functions. A single polypeptide might contain a DNA-binding domain, a catalytic domain, and a regulatory domain, each folding into its own compact structure and connected by flexible linker regions. Domains can sometimes be swapped between proteins, mixed and matched, which has been an important mechanism of evolutionary diversification.

Now the sickle cell mechanism is clear. At position 6 of the beta chain, glutamate (negatively charged, polar) normally sits on the surface, in contact with water. In HbS, valine (nonpolar, hydrophobic) sits at the same position (Fig 2.14A below). A hydrophobic residue on a protein's surface is exposed to water, which it dislikes thermodynamically (remember the cages from earlier in this chapter). The protein cannot bury it internally without a major conformational rearrangement, so it remains exposed. This creates a small **hydrophobic patch** on the surface of HbS that isn't normally there in HbA (wildtype hemoglobin). There is a complementary hydrophobic pocket on another part of the hemoglobin molecule, and in the deoxygenated conformation of HbS, that pocket is exposed. The sticky patch on one HbS molecule fits into the exposed pocket of another, and polymerization begins (Fig 2.14B). The full clinical consequences are covered in the section on pathology below.

### The Anfinsen Experiment: Sequence Determines Structure

In the 1950s and 1960s, Christian B. Anfinsen at the NIH asked a simple question: where is the information for protein folding stored? Is it in the amino acid sequence, or does it require some biological secret sauce?

His experimental subject was ribonuclease A (RNase A), a small enzyme of 124 amino acids that cleaves RNA and whose structure is stabilized by four disulfide bonds.

Anfinsen denatured RNase A completely using two reagents simultaneously: urea at high concentration (which disrupts hydrogen bonds, ionic interactions, and hydrophobic interactions, unfolding the protein) and beta-mercaptoethanol (which reduces the four disulfide bonds to free thiols, thus breaking the S-S bridges). The result was a fully unfolded (or **denatured**), enzymatically inactive protein with eight free cysteine residues.

He then removed both denaturants by dialysis, allowing the protein to experience physiological conditions again.

RNase A refolded spontaneously. Enzymatic activity returned to essentially 100%. The four disulfide bonds reformed, and crucially, they reformed in exactly the correct pairing of the eight cysteines (only when he removed the urea first though, *why might that be?*). There are 105 ($7\times 5\times 3\times 1$) possible ways to pair eight cysteines into four disulfide bonds, but only one of those pairings is correct; any of the other 104 arrangements would have covalently locked RNase into the wrong shape (**scrambled**, which is, hilariously, the correct scientific term for when this happens).

The conclusion was as unambiguous as it was surprising: **the three-dimensional structure of a protein is determined entirely by its amino acid sequence**. He was able to make this conclusion since he destroyed *all* of the protein's structure except for its sequence (the primary structure). This is sometimes called the thermodynamic hypothesis of protein folding: that the native state is the conformation of minimum Gibbs free energy, and folding is simply the thermodynamically mandatory descent to that minimum.

This is Chapter 1 again. Folding is spontaneous because $\Delta G < 0$ for the transition from unfolded to native state under physiological conditions. The native state is not merely preferred; it is thermodynamically inevitable.

### Why Doesn't Folding Take Forever? The Energy Funnel

The Anfinsen experiment raises a question that took decades to answer. If the native state is determined by a thermodynamic minimum, and the protein must find that minimum among an astronomical number of possible conformations ($\phi/\psi$ angles), why does folding happen in microseconds to seconds rather than the lifetime of the universe?

That's **Levinthal's paradox**, posed by Cyrus Levinthal in 1969. Consider a protein of 100 amino acids. If each residue can adopt three backbone conformations (a dramatic simplification: the number is much larger), there are $3^{100} \approx 5 \times 10^{47}$ possible conformations. Molecular motions occur on the timescale of $10^{-13}$ seconds, so the protein can sample conformations at roughly $10^{13}$ per second. To search all conformations randomly would take:

$$\frac{5 \times 10^{47}}{10^{13}} = 5 \times 10^{34} \text{ seconds} \approx 10^{27} \text{ years}$$

The universe is only about $1.4 \times 10^{10}$ years old, so clearly, random search can't work.

<figure class="fig-right">
<img src="Assets/Ch02/energy-funnel-e8761a.svg" alt="" width="560">
<figcaption><strong>Figure 2.15.</strong> The energy funnel. Not taken from any real data but instead is just a schematic representation.</figcaption>
</figure>

The solution here is known as the **energy funnel**. Protein folding is not a random search of conformational space. It's instead a biased, progressive descent toward lower free energy. The funnel metaphor: imagine a wide, irregular funnel. How wide the funnel is (cross-sectional area) represents entropy (widest at the top) and the height from the bottom represents free energy (low at the bottom, highest at the top). At the top of the funnel, it's both wide and far from the bottom, so high entropy (lots of possible states, which is usually favored), but it's also far from the bottom, so it's high in free energy, which is generally disfavored and the only thing that really matters. The protein does not wander randomly across the rim looking for the drain. It slides downhill because the energy is lower there, so it must.

The key early event is **hydrophobic collapse**: within microseconds of encountering physiological conditions, hydrophobic residues aggregate together to minimize water contact. This collapses the chain from an extended random coil to a compact, partially structured globule, immediately reducing the accessible conformational space from astronomical to manageable. The chain has not found the native state yet, but it is in the right neighborhood.

From this compact intermediate, secondary structure forms progressively, and tertiary contacts develop. Each stabilizing interaction constrains the remaining degrees of freedom, further narrowing the search. Notice at this point, non-covalent bonds have formed, so energy has been released, and so we're further down the funnel, even though the funnel is narrowing. This continues until eventually a protein finds itself at the bottom of the funnel, at its lowest energy state, which happens to also have very little entropy. This is a bit concerning (or at least it should be) since $\Delta\text{S}_{sys}<0$, clearly, since the chain is now more ordered, but remember the only thing that matters is that $\Delta\text{S}_{univ}>0$. How can we square the circle then? Remember all the water molecules that were forming cages around all the non-polar amino acids? Those water molecules are now free to go and hang out with their other water molecule buddies, forming H-bonds, moving around, *entropically*. The entropy we lost in the chain was more than made up for by the entropy gained by the surroundings, **from the freed water and from the energy released as those bonds formed**! That always seemed very cool to me.

The funnel is not perfectly smooth, however. Notice the "kinetic trap" shown in Fig 2.15. If a protein happens to arrive there, the energy necessary to climb back up out of it is too large, and the protein gets "stuck" in something other than its native, lowest energy state. This is where **chaperone proteins** become important. They help provide that extra bit of energy (from ATP) needed to bring the protein up and out of the trap.

In rare and catastrophic cases, a protein can settle into an alternative stable conformation that is thermodynamically competitive with the native state but biologically useless or actively toxic. Prion diseases are the most striking example: the misfolded prion protein ($PrP^{Sc}$) is nearly as stable as the normal form, resists all normal degradation, and templates the conversion of normal protein to the misfolded state. We will return to prions in detail in the misfolding section below.

### Quaternary Structure

Many functional proteins consist of more than one polypeptide chain. The arrangement of multiple folded **subunits** into a functional complex is **quaternary structure**. The subunits are held together by the same non-covalent forces that stabilize tertiary structure: hydrophobic interactions, hydrogen bonds, ionic interactions, and van der Waals contacts at the interfaces between chains. Quaternary structure does not require covalent bonds between subunits, though some complexes are additionally stabilized by disulfide bonds.

Proteins with identical subunits are **homomers** (a homodimer, homotrimer, etc.). Proteins with different subunits are **heteromers**. Hemoglobin is a classic example of a heteromer, more specifically a heterotetramer: two alpha chains and two beta chains, assembled as an $\alpha_2\beta_2$ complex (Fig 2.14 below).

Why evolve quaternary structure rather than simply making a larger single polypeptide? Several reasons.

1. Large structures can be built from smaller, independently folding units, each of which has a lower error rate during synthesis and folding.
2. Subunit interfaces create new surfaces and cavities that do not exist in any individual subunit, enabling new functions.
3. Most importantly for biochemistry: **subunit interactions enable cooperativity and allosteric regulation**.

When subunits communicate through conformational changes, binding an effector molecule at one site can change the properties of a distant site on another subunit. Hemoglobin is again a canonical example: binding oxygen to one subunit changes the conformation of all four subunits, increasing the affinity of the remaining sites for oxygen. When the second oxygen binds, it again makes the remaining unbound subunits have higher affinity for the next oxygen, and so on. This cooperativity allows hemoglobin to load oxygen efficiently in the lungs and unload it efficiently in peripheral tissues, a feat that no monomeric oxygen-binding protein can achieve, as we'll see when we examine molecular binding in detail.

---

## When It Breaks

### Sickle Cell Disease: One Amino Acid, One Disease

The complete molecular account of sickle cell disease is at hand!

<figure>
<img src="Assets/Ch02/hbs-e6v-957d38.svg" alt="">
<figcaption><strong>Figure 2.14.</strong> Sickle hemoglobin (HbS) with the E6V mutation in red. (A) One tetramer. (B) Two deoxygenated tetramers in contact. α-globins in pink; β-globins in teal PDB: 2HBS, Harrington et al., https://doi.org/10.1006/jmbi.1997.1253 (1997).</figcaption>
</figure>

Remember the mutation that causes sickle cell (E6V) that was introduced in the "primary structure" section above. This created a hydrophobic patch on the protein surface which we call "sticky" since it allows other non-polar regions to form hydrophobic interactions with the valine that now occupies that region (we first saw this in the "tertiary structure" section).

In normal $\beta$ globin there is a Phe/Leu pair on the surface at positions 85 and 88 (the Phe/Leu pair is not a mutation, but is unusual in that generally you don't see many non-polar residues on a proteins surface). These Phe/Leu are harmless *unless* they're able to interact with V6 and "stick" to it causing two Hemoglobins to stick together. Typically this is impossible since there *is* no V6 but we have it in HbS. This partnering leaves another V6 available to form more interactions and so on. The effect is that while in Fig 2.14B we see two hemoglobin heterotetramers sticking together, the remaining exposed V6 allows the process to occurr again, and then again until eventually we have a polymer of hemoglobin molecules.

The nastiest part of this is that the cooperativity we saw in the "quartenary structure" section is achieved via an actual structural change in Hemoglobin. The V6 and Phe/Leu patches only line up properly in the **deoxy**hemoglobin (hemoglobin not bound to oxygen) conformation so polymerization can only start when oxygen levels are low and once it occurs, hemoglobin can no longer bind oxygen as efficiently since in order to do so it would have to break the polymer (breaking interactions requires energy recall).

These long polymers of hemoglobin now fill the erythrocyte (red blood cell) and turn it from a friendly little dimpled disk into an angry crescent shape which can eventually snag each other and phsycially clog/occlude small vessels further exacerbating the situation: now we are worse at binding oxygen AND can't deliver the little oxygen we have. Additionally these blockages cause pain and organ damage. To top off this Greek tragedy, the sickle shaped cells themselves are fragile and so burst, further decreasing our oxygen carrying capacity. Truly not a great situation.

**2. Why only without oxygen?**

- Losing oxygen changes hemoglobin's shape (just covered in Quaternary Structure)
- In the deoxy shape, a neighbor's patch fits the pocket. In the oxy shape, it doesn't
- Point to Fig 2.14B

**3. From two molecules to a fiber**

- Patch meets pocket, then another molecule joins, and another
- Long, stiff fibers fill the red cell
- Flexible disc becomes a rigid sickle

**4. From cell to patient**

- Rigid cells block small vessels: pain crises, organ damage
- Fragile cells burst early: anemia
- What sets it off: altitude, hard exercise, lung infection (all low oxygen)

**5. Why is the mutation still around?**

- Two copies: disease. One copy: usually healthy, with protection against severe malaria
- So it persists where malaria is common

**6. Closer**

- One DNA letter → one amino acid → patch → fiber → cell → patient

Normal adult hemoglobin (HbA) is an $\alpha_2\beta_2$ tetramer. The beta chain carries glutamate at position 6 (Glu6) which appears on the surface once folded (Fig 2.14). This is perfectly normal, a polar charged amino acid on the protein surface, making hydrogen bonds with water, everyone is happy, the world hums along happily.

In sickle hemoglobin (HbS), the mRNA codon for Glu6 (GAG) is mutated to GUG (coding for Val) as mentioned above. Valine is nonpolar and hydrophobic. On the surface of the protein, exposed to aqueous solvent, valine is thermodynamically out of place. It creates a small hydrophobic sticky patch at position 6 of each beta chain.

Complementary to this patch is a hydrophobic pocket on the surface of another hemoglobin subunit. In oxygenated HbS, that pocket is occupied by a side chain from within the same molecule; the patch and the pocket cannot interact. In deoxygenated HbS, a conformational change (the T-state transition that normally accompanies oxygen release) exposes the hydrophobic pocket.

Now the sticky patch on one HbS molecule can insert into the exposed pocket of a neighboring HbS molecule. This nucleates a growing polymer: each molecule added exposes its own pocket at the end, ready to accept the next molecule's sticky patch. The result is long, rigid fibers of polymerized HbS that span the interior of the red blood cell, distorting it from a flexible biconcave disc into a stiff, crescent-shaped sickle.

The clinical consequences follow directly from the structural properties of sickled cells. Rigid cells cannot deform to squeeze through capillaries, so they obstruct small vessels: this causes the excruciating vaso-occlusive pain crises characteristic of the disease, and over time, ischemic damage to any organ with a microvascular supply (spleen, kidney, brain, bone). Sickled cells are also mechanically fragile and rupture prematurely, causing hemolytic anemia.

The molecular logic also explains the epidemiology. Sickling occurs specifically in deoxygenated conditions: in tissues with high metabolic demand, at altitude, during exertion, or in the low-oxygen environment that the malaria parasite creates inside red blood cells as it completes its lifecycle. Individuals with sickle cell trait (one normal and one sickle beta-globin gene, HbA/HbS) have enough HbA to prevent significant sickling under most conditions but enough HbS to create hostile conditions for malaria. In regions of sub-Saharan Africa where malaria is endemic, carrying one copy of the sickle mutation confers a survival advantage. The mutation persists in the population because heterozygotes survive malaria at higher rates than normal homozygotes, even though HbS homozygotes suffer from a severe disease.

### Protein Misfolding Diseases

The Anfinsen experiment shows that the native state is the thermodynamic minimum. But "thermodynamic minimum" means the most stable accessible state under physiological conditions, not the most stable state that could possibly exist. Some proteins can become trapped in alternative stable conformations that are not the native state but are too stable to spontaneously correct. These misfolded states can be not just non-functional but actively destructive.

**Prion diseases** are the most conceptually disturbing example. The prion protein (PrP) has a normal, functional form ($PrP^{C}$) that is predominantly alpha-helical. It also has a misfolded form ($PrP^{Sc}$) that is predominantly beta-sheet rich. $PrP^{Sc}$ is extremely stable: resistant to proteases, heat, radiation, and most conventional sterilization procedures. More disturbingly, $PrP^{Sc}$ acts as a template. When $PrP^{Sc}$ contacts $PrP^C$, it catalyzes the conversion of the normal protein to the misfolded form. This conversion propagates. No new genetic information is involved; the infectious agent is entirely protein. The misfolded protein is self-replicating.

The diseases caused by prion propagation include Creutzfeldt-Jakob disease in humans, scrapie in sheep, and bovine spongiform encephalopathy (BSE, "mad cow disease") in cattle. All are fatal and characterized by progressive neurodegeneration. From the energy funnel perspective, $PrP^{Sc}$ represents a deep local minimum that is thermodynamically stable but biologically catastrophic. Once a protein enters this well, it does not spontaneously escape, and it drags neighboring molecules in after it.

**Alzheimer's disease** involves a different misfolding problem with a similar structural logic. The amyloid-beta peptide is normally soluble. It is produced by proteolytic cleavage of a normal membrane protein called amyloid precursor protein (APP), whose own function remains only partially understood. Under pathological conditions (which are not yet completely understood), amyloid-beta misfolds into a structure rich in cross-beta sheet, in which the beta strands from multiple peptide molecules run perpendicular to the long axis of the growing fibril. These amyloid fibrils are thermodynamically stable and aggregate into the senile plaques found in Alzheimer's brain tissue. A similar cross-beta architecture characterizes tau protein aggregates, which form the neurofibrillary tangles characteristic of Alzheimer's and other tauopathies. Both represent proteins that have found a thermodynamically stable but biologically useless (and toxic) alternative conformation.

**Cystic fibrosis** presents a different failure mode. The most common cystic fibrosis mutation (${\Delta}F508$, a deletion of phenylalanine at position 508) causes the CFTR chloride channel to misfold. The misfolded CFTR is not aggregated or toxic; it is simply recognized by the cellular quality-control machinery (primarily chaperones of the Hsp70 and Hsp90 families) as having an abnormal conformation, and it is routed to proteasomal degradation (destruction by the proteasome, a large cellular protein complex that breaks down tagged proteins) before it can reach the plasma membrane.

The cruelty of this mechanism is that deltaF508 CFTR retains partial function: if it could reach the cell surface, it would transport chloride at reduced but potentially meaningful rates. The protein is not broken beyond all utility; it is being destroyed before it gets a chance. This is the rationale for the CFTR modulator drugs (correctors that help the misfolded protein escape quality control, potentiators that improve its function at the membrane) that have transformed CF treatment in recent years. The therapy is thermodynamic and kinetic: shift the folding equilibrium toward a conformation that passes quality control, then improve the function of whatever reaches the surface.

---

## The MCAT Angle

Protein structure is heavily tested on the MCAT, and the questions cluster around a few recurring reasoning patterns.

**Side chain charge at physiological pH.** You will be given a pKa and asked for the protonation state at pH 7.4. Apply Henderson-Hasselbalch: if pH > pKa, the group is predominantly deprotonated; if pH < pKa, it is predominantly protonated. Know the approximate pKa values for the ionizable groups: alpha-carboxyl (~2), aspartate/glutamate (~3.5-4.5), histidine imidazole (~6), alpha-amino (~9-10), cysteine thiol (~8.3), tyrosine hydroxyl (~10), lysine epsilon-amino (~10.5), arginine guanidinium (~12.5).

**Surface versus core.** Hydrophobic residues (Phe, Val, Leu, Ile, Met, Ala) belong in the core. Charged residues (Asp, Glu, Lys, Arg) belong on the surface. Histidine, Tyr, and Trp can appear in either location. If a question asks what happens when you mutate a charged residue to a nonpolar one in the interior of a protein, the answer depends on context: replacing a buried charged residue (which is already destabilizing) with a nonpolar one might actually increase stability.

**Mutation analysis.** The sickle cell question pattern: given a substitution, predict the structural and functional consequence using side chain chemistry. A hydrophobic residue on the surface creates a sticky patch. A charged residue buried in the core is destabilizing. A proline inserted mid-helix breaks the helix.

**Anfinsen reasoning.** What does spontaneous refolding prove? That the sequence contains all the structural information. What does failure to refold prove? That some factor required for the native state is absent (a cofactor, a disulfide-bonding environment, a specific post-translational modification). What does refolding to a non-native conformation prove? That the incorrect conformation is the thermodynamic minimum under the given conditions.

**Denaturing conditions.** Urea and guanidinium chloride at high concentration disrupt non-covalent interactions but do not break covalent bonds. Heat does the same (and eventually begins to disrupt covalent bonds at extreme temperatures). Reducing agents (BME, DTT) break disulfide bonds specifically. Extreme pH changes ionization states, disrupting ionic interactions and potentially changing the shape of the hydrophobic core by altering where charged residues prefer to sit.

---

## Worked Problems

### Problem 1: Side Chain Chemistry and Protein Location

A protein has a region of its sequence that reads: Lys-Phe-His-Asp-Ile-Arg-Leu. The protein is correctly folded at pH 7.4.

(a) Which residues in this segment carry a net positive charge? Which carry a net negative charge?

(b) Where would you expect the hydrophobic residues in this segment to be located in the folded protein? What about the charged residues?

(c) The protein is placed in a solution at pH 5.0. Predict qualitatively what happens to the charge distribution of this segment and what effect this might have on protein stability.

**Solution:**

(a) At pH 7.4, lysine (pKa ~10.5) is protonated: positive charge. Arginine (pKa ~12.5) is protonated: positive charge. Aspartate (pKa ~3.9) is deprotonated: negative charge. Phenylalanine, alanine, isoleucine, and leucine have no ionizable side chains: no charge.

(b) Phe, Ala, Ile, and Leu are nonpolar and hydrophobic. They are likely in the hydrophobic core of the protein, away from water. Lys, Asp, and Arg are charged at pH 7.4 and strongly hydrophilic. They are almost certainly on the surface of the protein in contact with solvent.

(c) We have 3 residues which contain ionizable functional groups in this peptide K, D and H with $Pk_{a}^{R}$ values of 10.5, 3.9 and 6.0 respectively. (Recall the $\alpha$ amino and carboxyl groups are no longer ionizable when they form a peptide bond). Changing the pH from 7.4 to 5.0 will not affect the K or D residues since K will still be at a pH below its $pK_a$ remaining protonated and D will still be above it's $pK_a$ remaining deprotonated. However, the H residue was above its $pK_a$ value of 6.0 at pH 7.4 and so was mostly deprotonated (neutral side chain), while at pH 5.0 (now below the pKa value of 6.0) it gains a proton, adopting the positively charged (+1) imidazolium form. The segment therefore gains a positive charge as pH drops from 7.4 to 5.0.

### Problem 2: Mutation Analysis

A point mutation in an enzyme changes leucine-47 to aspartate. Position 47 is located in the hydrophobic core of the protein, surrounded by several other nonpolar residues. Predict the effect of this mutation on protein stability and explain the thermodynamic reasoning.

**Solution:**

This mutation is expected to destabilize the protein substantially.

Leucine at position 47 is nonpolar and belongs in the hydrophobic core: burying it costs nothing thermodynamically and contributes to the favorable hydrophobic effect that drives folding. Aspartate carries a negative charge at physiological pH (pKa ~3.9, so fully deprotonated at pH 7.4).

Introducing a charged residue into the hydrophobic core creates several destabilizing problems. First, the charged carboxylate is surrounded by low-dielectric, nonpolar environment rather than high-dielectric water. Charged groups in low-dielectric environments are strongly destabilized: the electrostatic energy is much higher than in water, because there is no solvent to shield the charge. Second, the aspartate brings with it the thermodynamic cost of desolvation: a charged residue prefers to be in water, and burying it requires paying the energy cost of removing it from solvent without the compensating gain from hydrophobic burial. Third, the core geometry was shaped by evolution to pack nonpolar side chains tightly; the introduction of a larger, polar, charged residue will disrupt van der Waals packing.

The net $\Delta G$ of folding becomes less negative, and the protein is less stable. Depending on the magnitude of the destabilization, the protein may still fold (at reduced stability) or may not fold correctly at all, in which case it would likely be degraded by cellular quality-control machinery.

### Problem 3: Anfinsen Reasoning

A newly discovered enzyme has three disulfide bonds and 200 amino acids. It is denatured with urea plus beta-mercaptoethanol, then the denaturants are removed by dialysis in the presence of an oxidizing agent. The protein regains its correct secondary structure (verified by circular dichroism) but only 3% of enzymatic activity.

(a) What does the recovery of secondary structure tell you?

(b) What does the failure to recover enzymatic activity tell you about the role of the disulfide bonds in this protein?

(c) Propose an experiment to test whether the protein can find its correct disulfide bonds given enough time and the right conditions.

**Solution:**

(a) The recovery of secondary structure (alpha helices, beta sheets, as measured by circular dichroism (CD) spectroscopy, a technique that detects how chiral structures absorb polarized light, with alpha helices and beta sheets each giving characteristic signals) tells you that the polypeptide backbone can adopt its correct local geometry. The primary structure contains the information for secondary structure formation, and removing the denaturants allows the backbone to return to its thermodynamically preferred phi/psi angles. This part of the Anfinsen result holds.

(b) The failure to recover enzymatic activity, despite correct secondary structure, tells you that the protein is not in its correct tertiary conformation, and the most likely reason is incorrect disulfide bond pairing. With three disulfide bonds and six cysteines, there are 15 possible pairings. If the protein refolds backbone-first and then traps disulfide bonds in the first oxidized configuration it encounters (rather than the thermodynamically correct one), most molecules will have scrambled disulfide bonds. Incorrect disulfide bonds can hold the protein in a non-native tertiary structure, preventing correct active site assembly. Only the 3% that happened to form the correct disulfide bonds by chance regain activity.

(c) Remove the oxidizing agent from the incorrectly folded, disulfide-scrambled protein, add a small amount of a thiol reagent (such as a small amount of beta-mercaptoethanol or DTT, enough to allow disulfide shuffling without fully reducing all bonds), and incubate. This allows the disulfide bonds to break and reform repeatedly (shuffling), exploring different pairings. If the correct disulfide bonds are the thermodynamically stable ones (as in the Anfinsen result), the protein should progressively find its correct native structure, and enzymatic activity should increase toward 100% over time. This is the direct analog of Anfinsen's scrambled ribonuclease control experiment.

---

## Opener Questions Revisited

**Question 1:** A protein is denatured by heating, then slowly cooled. Under what conditions would you expect it to refold correctly, and what does that tell you about where the structural information is stored?

Correct refolding requires conditions under which the native state is thermodynamically stable: physiological pH, physiological salt concentration, the presence of any required cofactors, and (for disulfide-containing proteins) an appropriate redox environment. If these conditions are met and no irreversible damage occurred during denaturation (aggregation, covalent modification, disulfide scrambling without opportunity to reshuffle), the protein should refold because the native state is the free energy minimum and folding is thermodynamically mandatory.

This tells you that the structural information is entirely in the amino acid sequence: the same conclusion as Anfinsen. No cellular machinery, no external template, and no additional biological information is required. The sequence encodes the fold; the fold is the function.

**Question 2:** A glutamate-to-valine substitution at position 6 of the hemoglobin beta chain. Predict the consequence.

Glutamate is negatively charged and hydrophilic at pH 7.4. Valine is nonpolar and hydrophobic. On the surface of a protein, a nonpolar residue is thermodynamically unfavorable: it prefers to be buried away from water. The valine at position 6 creates a hydrophobic patch on the surface of the HbS subunit. If a complementary hydrophobic surface exists elsewhere on the molecule (which in hemoglobin it does, specifically in the deoxygenated conformation), the sticky patch can insert into that pocket on a neighboring molecule, initiating polymerization. Polymerization distorts the red blood cell and causes the clinical disease.

The key reasoning step is: a hydrophobic residue on the protein surface is out of its preferred thermodynamic environment, and the way the protein can relieve that thermodynamic frustration is by burying the hydrophobic patch in contact with a complementary surface on another molecule. What looks like a molecular interaction problem is, at its core, a thermodynamics problem: the system is seeking a lower-energy state.

---

---

## Problem Set

**Problem 1.**
Consider the following short peptide segment at pH 7.4: Asp–Trp–Lys–Pro–Glu–His

(a) Assign the net charge on each ionizable side chain at pH 7.4. What is the overall net charge of this segment (side chains only; assume the segment is in the interior of a larger polypeptide so the backbone termini are peptide bonds)?

(b) Which residue in this segment would you expect to find in the hydrophobic core of the folded protein? Which residues would be expected on the protein surface? Justify your placements.

(c) This segment is part of a longer alpha helix. Predict how inserting a proline into the middle of this segment would affect the helix. Explain the structural reason.

---

**Problem 2.** *(Synthesis)*
A researcher performs the following experiment. She takes a small, single-domain protein with two cysteine residues that form one disulfide bond. She denatures the protein completely using urea alone (no reducing agent) and then removes the urea by dialysis.

(a) Predict whether the protein will regain enzymatic activity after dialysis. Explain your reasoning using the Anfinsen framework.

(b) She repeats the experiment but this time denatures the protein with urea plus beta-mercaptoethanol, then removes both by dialysis under oxidizing conditions. The protein regains full activity. What does this result confirm, and what does it rule out?

(c) Now she takes a different protein that has four disulfide bonds. After complete denaturation with urea plus beta-mercaptoethanol and subsequent dialysis under oxidizing conditions, only 5% of enzymatic activity is recovered, even though circular dichroism shows that secondary structure has fully recovered. Propose a specific molecular explanation for the discrepancy between secondary structure recovery and activity recovery.

---

**Problem 3.**
Protein folding is commonly described as being "driven by the hydrophobic effect."

(a) Explain why the hydrophobic effect is fundamentally an entropic phenomenon. In your answer, describe what happens to water molecules when a nonpolar solute is dissolved in water, and what happens to those same water molecules when two nonpolar groups come together.

(b) Given that the hydrophobic effect is entropy-driven, explain why the term $T\Delta S$ in the Gibbs equation connects the magnitude of the hydrophobic driving force to temperature. What does this predict about protein stability at elevated (but sub-denaturing) temperatures?

(c) Hydrogen bonds between backbone groups are abundant in folded proteins and contribute to stability. Yet a student argues: "Hydrogen bonds can't be the main driving force for folding because an unfolded protein also makes hydrogen bonds, just with water." Evaluate this argument.

---

**Problem 4.** *(Synthesis)*
Sickle cell disease is caused by a single Glu→Val substitution at position 6 of the hemoglobin beta chain.

(a) Glutamate has a pKa of approximately 4.1. At pH 7.4, what is the charge on glutamate's side chain? At pH 7.4, what is the charge on valine's side chain? Explain.

(b) Glutamate at position 6 sits on the surface of the HbA subunit. Using thermodynamic reasoning about where different amino acid types prefer to reside, explain why valine at this position is thermodynamically "frustrated."

(c) Sickle cell crises are triggered by conditions that lower blood oxygen tension, including high altitude, pulmonary infection, and strenuous exercise. Using what you know about protein structure and surface chemistry, explain at the molecular level why deoxygenation is the specific trigger for polymerization rather than some other perturbation.

---

**Problem 5.**
An enzyme's active site contains a histidine residue whose function depends on its ability to act as a proton donor at physiological pH. In free solution, histidine's side chain pKa is approximately 6.0.

(a) At pH 7.4, what fraction of free histidine residues are protonated? Use the Henderson-Hasselbalch equation to calculate the ratio $[His^+H]/[His]$.

(b) Inside the active site, a nearby lysine residue (pKa ~10.5, always positively charged at pH 7.4) is held in close proximity to the histidine. Predict whether this neighboring positive charge will raise or lower the apparent pKa of the histidine. Explain the electrostatic reasoning.

(c) As a result of this shift, the active-site histidine ends up with an apparent pKa of approximately 7.4. What fraction of these histidines are now protonated at physiological pH? Why is this shift functionally important for the enzyme?

---

**Problem 6.** *(Synthesis)*
The most common mutation in cystic fibrosis ($\Delta$F508) deletes phenylalanine at position 508 of the CFTR protein. The resulting protein is misfolded, recognized by chaperones, and routed to proteasomal degradation before it reaches the plasma membrane. A newer class of drugs called "correctors" helps the $\Delta$F508 protein escape quality control by stabilizing a near-native conformation.

(a) Phenylalanine is a large, nonpolar aromatic residue. Position 508 is in the interior of a structural domain. Using your knowledge of protein folding forces, explain why deleting phenylalanine at this position would disrupt the protein's tertiary structure.

(b) The chaperone Hsp70 binds to exposed hydrophobic patches on partially folded proteins. Why does a misfolded CFTR present a substrate for Hsp70? What does Hsp70 binding prevent, and how does it achieve this?

(c) A corrector drug stabilizes the near-native conformation by binding to the partially folded intermediate and shifting the folding equilibrium toward a conformation that passes quality control. This is a thermodynamic intervention, not a covalent repair. Explain this distinction: what exactly is the drug changing, and what is it not changing?

---

**Problem 7.**
You are given two peptides of identical length and amino acid composition, but with scrambled sequences. Peptide A folds into a compact, stable globular structure. Peptide B remains largely unfolded in aqueous solution.

(a) What does the difference in folding behavior tell you about the relationship between amino acid sequence and protein structure?

(b) You treat Peptide A with 8 M urea. Circular dichroism shows complete loss of secondary structure. You then remove the urea by dialysis. Peptide A regains its original structure and function. What does this result tell you about where the folding information is stored? What does it rule out?

(c) You perform the same urea denaturation experiment on Peptide A, but this time you also add beta-mercaptoethanol before dialysis. After removing both agents under non-oxidizing conditions, the protein does not refold correctly. However, if you add a small amount of reducing agent to the refolded, inactive protein (allowing disulfide bond shuffling) and incubate, activity returns to 90% over 24 hours. Interpret these results in terms of the Anfinsen framework.

---

## References

1. Berg JM, Tymoczko JL, Gatto GJ, Stryer L. *Biochemistry*, 9th ed. W.H. Freeman; 2019.
2. Nelson DL, Cox MM. *Lehninger Principles of Biochemistry*, 8th ed. W.H. Freeman; 2021.
3. Anfinsen CB. Principles that govern the folding of protein chains. *Science*. 1973;181(4096):223–230. doi:10.1126/science.181.4096.223
4. Pauling L, Corey RB, Branson HR. The structure of proteins: two hydrogen-bonded helical configurations of the polypeptide chain. *Proc Natl Acad Sci USA*. 1951;37(4):205–211. doi:10.1073/pnas.37.4.205
5. Ramachandran GN, Ramakrishnan C, Sasisekharan V. Stereochemistry of polypeptide chain configurations. *J Mol Biol*. 1963;7:95–99. doi:10.1016/S0022-2836(63)80023-6
6. Lovell SC, Davis IW, Arendall WB 3rd, et al. Structure validation by C-alpha geometry: phi, psi and C-beta deviation. *Proteins*. 2003;50(3):437–450. doi:10.1002/prot.10286
7. Pauling L, Itano HA, Singer SJ, Wells IC. Sickle cell anemia, a molecular disease. *Science*. 1949;110(2865):543–548. doi:10.1126/science.110.2865.543
8. Ingram VM. Gene mutations in human haemoglobin: the chemical difference between normal and sickle cell haemoglobin. *Nature*. 1957;180(4581):326–328. doi:10.1038/180326a0
9. Jumper J, Evans R, Pritzel A, et al. Highly accurate protein structure prediction with AlphaFold. *Nature*. 2021;596(7873):583–589. doi:10.1038/s41586-021-03819-2
10. Hartl FU, Bracher A, Hayer-Hartl M. Molecular chaperones in protein folding and proteostasis. *Nature*. 2011;475(7356):324–332. doi:10.1038/nature10317
11. Levinthal C. How to fold graciously. In: DeBrunner JTP, Münck E, eds. *Mössbauer Spectroscopy in Biological Systems: Proceedings of a Meeting held at Allerton House, Monticello, Illinois*. University of Illinois Press; 1969:22–24.
12. Dobson CM. Protein folding and misfolding. *Nature*. 2003;426(6968):884–890. doi:10.1038/nature02261
13. Prusiner SB. Novel proteinaceous infectious particles cause scrapie. *Science*. 1982;216(4542):136–144. doi:10.1126/science.6801762
14. Riordan JR, Rommens JM, Kerem B, et al. Identification of the cystic fibrosis gene: cloning and characterization of complementary DNA. *Science*. 1989;245(4922):1066–1073. doi:10.1126/science.2475911
15. Pace CN, Shirley BA, McNutt M, Gajiwala K. Forces contributing to the conformational stability of proteins. *FASEB J*. 1996;10(1):75–83. doi:10.1096/fasebj.10.1.8566551

*Chapter 3: Molecular Binding & Hemoglobin*
