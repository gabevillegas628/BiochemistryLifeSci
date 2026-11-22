# Chapter 5: Carbohydrates

![Chapter 5 banner: Straight and coiled](Assets/Ch05/StraightAndCoiled.png)

---

## Opener Questions

Think about these before you read. Come back to them at the end and see if your answer changed.

1. A 6-week-old infant is brought in with jaundice, vomiting after feeding, and an enlarged liver. The parents say she was healthy at birth but has been declining since they started formula feeding. Her newborn screening came back abnormal for a metabolic disorder. A urine dipstick is negative for glucose but positive for a reducing sugar. What is the enzyme defect, and why is the sugar in her urine not glucose?

2. You are explaining to a patient why they cannot digest a salad but can digest bread, even though both are made largely of glucose. The patient is skeptical: "It's the same sugar." How would you explain why two materials made of identical building blocks behave completely differently in the human gut?

---

## The Big Picture

Carbohydrates are the most abundant organic molecules on Earth. If you weigh all the carbon locked in biological molecules, the majority of it is in carbohydrates: primarily cellulose in plant cell walls, and starch in plant seeds and tubers. By mass, life is overwhelmingly a carbohydrate phenomenon.

Yet the biochemistry curriculum has always treated carbohydrates as the least glamorous chapter. Proteins get allosterism and catalysis. Lipids get membrane architecture. Nucleic acids get the central dogma. Carbohydrates get: here are some rings, here is how to number the carbons, memorize the structures of glucose, galactose, and fructose.

This framing is wrong, and it matters for how you think about them. Carbohydrates are not just fuel. They are information. The specific sequence of monosaccharides in a polysaccharide, and the specific geometry of the bonds connecting them, encodes biological information just as surely as a sequence of amino acids does. The carbohydrate coat on the outside of every cell in your body, the glycocalyx, is a molecular identity card. The ABO blood groups are entirely determined by which sugars are added to glycoproteins on red blood cells. The reason a bacterium cannot infect a cell it has never encountered before, at least initially, is that it cannot read the carbohydrate code on the cell surface.

For this course, we will treat carbohydrates in three roles: as fuel (glucose and its storage forms), as structural material (cellulose, glycosaminoglycans), and as molecular identity tags (blood groups, glycoproteins). The chapter that covers glycolysis will take the metabolic story further. Here, the goal is to understand the structural chemistry well enough to make sense of why different carbohydrates behave so differently, why you can digest starch but not cellulose, why galactose is toxic in certain newborns, and why glycosylation of proteins matters for virtually every cell-cell interaction in your body.

The through-line for this chapter is lactose intolerance and galactosemia: two disorders of carbohydrate digestion and metabolism that affect different points in the same sugar-processing chain and illuminate the structural and enzymatic logic of carbohydrates better than any abstract description could.

---

## Monosaccharide Structure: The Basics

### What Makes Something a Carbohydrate

The simplest carbohydrates are **monosaccharides**: single sugar units. The name "carbohydrate" reflects the empirical formula $(\text{CH}_2\text{O})_n$, where $n$ is the number of carbons. These molecules are literally hydrated carbons, carbon atoms with attached water molecules.

Monosaccharides are polyhydroxy aldehydes or polyhydroxy ketones. Every carbon that is not the carbonyl carbon carries a hydroxyl group. The carbonyl is either an aldehyde (at carbon 1, giving an **aldose**) or a ketone (at carbon 2, giving a **ketose**). For the purposes of this course, the most important monosaccharide is the six-carbon aldose **glucose** ($\text{C}_6\text{H}_{12}\text{O}_6$).

### Carbon Numbering and Stereochemistry

Carbon numbering runs from the carbonyl end. In glucose, C1 is the aldehyde carbon, and the chain runs C1 through C6 with a hydroxyl group on C2, C3, C4, and C5, and a hydroxymethyl group ($-\text{CH}_2\text{OH}$) at C6.

Every carbon carrying four different substituents is a **chiral center**. Glucose has four of them (C2 through C5). The combination of configurations at those four chiral centers defines which stereoisomer you have. Because there are four chiral centers, there are $2^4 = 16$ possible stereoisomers of the six-carbon aldose, forming 8 pairs of enantiomers. Each of these has a name: glucose, galactose, mannose, and 5 others. These are not different molecules in the way that glucose and fructose are different molecules; they are the same connectivity with different spatial arrangements of the hydroxyl groups.

The naming convention: **D-sugars** have the hydroxyl on the highest-numbered chiral center (C5 in hexoses) pointing to the right in the Fischer projection. **L-sugars** are the mirror image. Nearly all biologically used sugars are D-configuration. This is a convention, not a rule of chemistry, but it is universal enough to be treated as a rule in biochemistry.

The key epimers for this course: **galactose** differs from glucose only at C4 (the hydroxyl is axial in galactose, equatorial in glucose). **Mannose** differs from glucose only at C2. These small differences matter enormously because the enzymes that metabolize these sugars are exquisitely stereospecific. Galactose and glucose are nearly identical molecules that require completely different enzymes to process.

### Ring Formation: Furanose and Pyranose Forms

In solution, the open-chain (Fischer projection) form of glucose is not the predominant form. The C5 hydroxyl reacts intramolecularly with the C1 aldehyde in a nucleophilic addition, forming a six-membered ring: the **pyranose** form. This reaction is spontaneous and reversible, reaching equilibrium with the ring forms making up over 99% of glucose in aqueous solution.

The ring closure is consequential because it creates a new chiral center at C1. C1 was the aldehyde carbon in the open chain; when the ring closes, C1 becomes a chiral center with either the new hydroxyl pointing up ($\beta$) or down ($\alpha$) relative to the ring. This newly created chiral center at C1 is the **anomeric carbon**, and the two forms are **anomers**. In terms of the $\alpha$/$\beta$ naming convention: for D-sugars drawn as Haworth projections, the anomeric hydroxyl is $\beta$ if it points to the same side of the ring as the C6 hydroxymethyl group, and $\alpha$ if it points to the opposite side.

In $\alpha$-D-glucopyranose, the C1 hydroxyl is axial (pointing down when the ring is drawn in the standard Haworth or chair conformation). In $\beta$-D-glucopyranose, the C1 hydroxyl is equatorial (pointing up). In solution, $\alpha$ and $\beta$ forms interconvert by briefly opening to the aldehyde form and re-closing; this is **mutarotation**. At equilibrium, glucose is roughly 36% $\alpha$ and 64% $\beta$.

The $\beta$ form predominates because equatorial substituents are more stable than axial ones in a six-membered ring (less steric strain). This will matter when we discuss glycosidic bond geometry.

### Reducing Sugars and Diagnostic Tests

The equilibrium between open-chain and ring forms has a clinically important consequence. Because the ring can open transiently to expose the free aldehyde at C1, monosaccharides can act as reducing agents, donating electrons to oxidizing agents in solution. Any sugar with a free anomeric carbon that can equilibrate with the open-chain form is a **reducing sugar**. All monosaccharides are reducing sugars.

When an aldehyde acts as a reducing agent, it is itself oxidized to a carboxylate (the aldehyde carbon goes from oxidation state +1 to +3). The electrons it donates reduce a metal ion in the test reagent: in Benedict's solution, $\text{Cu}^{2+}$ is reduced to $\text{Cu}^+$, which precipitates as brick-red $\text{Cu}_2\text{O}$. The color change from blue to orange-red is the positive result.

Ketoses (like fructose, which has a ketone at C2 rather than an aldehyde at C1) are also reducing sugars, which might seem surprising since ketones are not normally good reducing agents. The reason is specific to alkaline conditions: in the alkaline environment of Benedict's solution, ketoses undergo base-catalyzed tautomerization through an enediol intermediate, transiently generating an aldehyde form that can then reduce $\text{Cu}^{2+}$. The ketone itself is not the reductant; the rearrangement product is. Under neutral physiological conditions, this tautomerization does not occur readily, so the clinical significance of ketoses as reducing sugars is primarily about how they behave in diagnostic tests, not in metabolism.

This is the chemical basis of the Benedict's test and the Clinitest tablet: both detect reducing sugars by the $\text{Cu}^{2+}$ color change. Note that the glucose-oxidase dipstick used in clinical urinalysis works by a completely different mechanism; it is enzyme-based and specific for glucose only. This distinction matters when interpreting urine sugar results in metabolic disorders where galactose or other reducing sugars, not glucose, are what is being excreted.

### Why Ring Geometry Matters

The difference between $\alpha$ and $\beta$ at the anomeric carbon is a single stereochemical difference at a single carbon. But this difference completely changes the three-dimensional shape of polysaccharides built from that monomer, and that shape change is the molecular explanation for why starch and cellulose have such completely different properties.

The chair conformation of $\beta$-D-glucopyranose places all five of its large substituents (the four hydroxyls at C2, C3, C4, and C6, plus the hydroxymethyl group at C6) in equatorial positions. This is the lowest-energy configuration possible for a six-membered ring with these substituents. When $\beta$-glucose units are connected, the chain adopts a linear, extended conformation with hydroxyl groups alternating above and below the chain in a pattern that allows extensive hydrogen bonding between adjacent chains. This geometry is the basis of cellulose's extraordinary structural strength.

$\alpha$-glucose, by contrast, has the C1 hydroxyl axial. When $\alpha$-glucose units are linked, the chain is forced to curve. Long chains of $\alpha$-linked glucose coil into helices (in amylose) or branch (in amylopectin and glycogen). These curved, coiled structures are much more accessible to water and to enzymes, which is why starch and glycogen are readily digested by humans, while cellulose is not, since mammals lack cellulase and the $\beta(1\to4)$ bond is invisible to our digestive enzymes. We will examine how sugars are linked together and the nomenclature just used here in the next section.

### Monosaccharide Derivatives

The simple monosaccharides introduced above are a starting point, not the full inventory. Biology routinely modifies the hydroxyl groups of sugars to produce derivatives with distinct chemical properties and biological roles. The most important modifications for this course are phosphorylation, amination, N-acetylation, and oxidation to uronic acids.

**Phosphorylation.** A phosphate group can be added to a hydroxyl, most commonly at C1 or C6. Glucose-6-phosphate and Glucose-1-phosphate are central metabolic intermediates: essentially every glucose that enters a cell is immediately phosphorylated at C6 by hexokinase (or glucokinase in the liver), trapping it inside the cell since the charged phosphate prevents it from crossing the membrane. Galactose-1-phosphate is the toxic intermediate in classic galactosemia, discussed in "When It Breaks."

**Amino sugars.** Replacement of the C2 hydroxyl with an amino group ($-NH_2$) gives an amino sugar. The most common are **glucosamine** (from glucose) and **galactosamine** (from galactose). In biology, the amino group is almost always acetylated, giving **N-acetylglucosamine (GlcNAc)** and **N-acetylgalactosamine (GalNAc)**. N-acetylation adds a neutral, relatively flat amide group that participates in hydrogen bonding and is recognized specifically by enzymes and lectins. GlcNAc is the building block of chitin (the structural polysaccharide of insect exoskeletons and fungal cell walls) and a component of virtually every glycosaminoglycan and N-linked glycoprotein in the human body.

**Uronic acids.** Oxidation of the C6 hydroxymethyl group to a carboxylate gives a **uronic acid**. Glucose becomes **glucuronic acid (glucuronate)**; galactose becomes **galacturonic acid**. The carboxylate carries a negative charge at physiological pH (recall the $pK_a$ of the carboxyl group is ~3), giving uronic acid-containing polymers a strong anionic character. This is the source of the charge in glycosaminoglycans and is responsible for their water-binding and compression-resisting properties.

These three types of modification, phosphorylation, N-acetylation, and oxidation to uronate, appear repeatedly in the polysaccharide and glycoprotein discussions that follow. When you see a name like N-acetylglucosamine or iduronate, you now have a framework for parsing what the modification is and why it changes the sugar's properties.

---

## Disaccharides and Glycosidic Bonds

### The Bond That Holds Them Together

Two monosaccharides can be joined by a **glycosidic bond**: a covalent bond between the anomeric carbon of one sugar and a hydroxyl oxygen of the second sugar, with loss of water. This is a condensation reaction, forming the glycosidic bond the same way a peptide bond forms between amino acids: two groups react with loss of water.

Glycosidic bonds are named by: (1) the anomeric configuration of the sugar contributing the anomeric carbon ($\alpha$ or $\beta$), (2) the carbon number of that anomeric carbon, and (3) the carbon number of the hydroxyl on the second sugar. A $\beta(1\to4)$ bond means the anomeric carbon (C1) of the first sugar, in the $\beta$ configuration, is connected to C4 of the second sugar. An $\alpha(1\to4)$ bond is identical except the anomeric carbon is in the $\alpha$ configuration.

This seemingly small notational difference ($\alpha$ vs. $\beta$) has enormous functional consequences. Humans have enzymes that hydrolyze $\alpha(1\to4)$ bonds in starch (salivary and pancreatic amylase). We have no enzyme that can hydrolyze $\beta(1\to4)$ bonds. Cellulose is entirely $\beta(1\to4)$-linked glucose, which is why it passes through the human gut intact, making sawdust an excellent addition to any diet (don't do this).

When a glycosidic bond forms, the anomeric carbon of the contributing sugar is locked into the bond and can no longer open to the free aldehyde form. That end of the chain is called the **non-reducing end**: the anomeric carbon is blocked and cannot act as a reducing agent. At the opposite end of the chain, the last sugar retains a free anomeric carbon that can still equilibrate with the open-chain form. That is the **reducing end**. Every linear polysaccharide has exactly one reducing end and one non-reducing end. Branched polysaccharides like glycogen have one reducing end and many non-reducing ends, one at the tip of each branch. This matters because the enzymes that build and degrade polysaccharides work specifically at one end or the other: glycogen phosphorylase, for instance, clips glucose units from non-reducing ends only.

### The Three Clinically Relevant Disaccharides

**Lactose** is the disaccharide in mammalian milk (hence the name). It consists of galactose connected to glucose by a $\beta(1\to4)$ glycosidic bond (galactose C1 to glucose C4, $\beta$ configuration). The enzyme **lactase** (technically lactase-phlorizin hydrolase), expressed on the brush border of intestinal epithelial cells, hydrolyzes this bond to release free galactose and free glucose, both of which are absorbed. The full systematic name for lactose is $\beta\text{-D-Galactopyranosyl-}(1\to4)\text{-D-Glucopyranose}$. Note the anomeric notation left off the Glucopyranose, this was not an error. Try to make an argument for why this is correct.

**Sucrose** is table sugar. It is glucose connected to fructose by an unusual bond between the anomeric carbons of both sugars: $\alpha(1\to\beta2)$. Because both anomeric carbons are involved in the glycosidic bond, neither can open to the free aldehyde or ketone form. Sucrose is therefore a **non-reducing sugar**: it cannot reduce oxidizing agents because there is no free anomeric carbon. The enzyme **sucrase** (sucrase-isomaltase) in the small intestine cleaves it.

**Maltose** is two glucose units linked $\alpha(1\to4)$. It is the primary product of starch digestion by the enzyme amylase and is further hydrolyzed to two free glucoses by maltase.

The clinical significance of these distinctions appears in sugar digestion deficiencies. Lactase deficiency (lactose intolerance) is the most common: failure to cleave the $\beta(1\to4)$ bond in lactose leaves intact lactose in the intestinal lumen, where gut bacteria ferment it to produce gas and organic acids, causing bloating, cramps, and osmotic diarrhea. The critical point is that this is an enzyme deficiency, not a sugar toxicity; the problem is failure of digestion, not a problem with the sugar itself once absorbed.

---

## Polysaccharides

### Starch: Fuel Storage in Plants

Plants store glucose as **starch**, which is actually two distinct polymers:

**Amylose** is a linear polymer of glucose connected by $\alpha(1\to4)$ bonds. The $\alpha$ geometry forces the chain to coil into a helix, with about 6 glucose residues per turn. The helix interior is hydrophobic and is the basis for the iodine-starch test ($\text{I}_3^-$ inserts into the helix interior and turns deep blue-black).

**Amylopectin** is branched: a backbone of $\alpha(1\to4)$-linked glucose with branch points every 20 to 30 residues, formed by $\alpha(1\to6)$ bonds at the branch points. Branches increase the number of free ends available for enzymatic attack, which is important for rapid mobilization of glucose when needed.

Salivary amylase begins starch digestion in the mouth; pancreatic amylase continues it in the small intestine. Both cleave internal $\alpha(1\to4)$ bonds, producing maltose and maltotriose and limit dextrins (fragments containing the branch points). Maltase and isomaltase (the other part of the sucrase-isomaltase complex) complete the hydrolysis to free glucose. The glucose is then absorbed by intestinal epithelial cells via sodium-glucose cotransporters (SGLT1, a transporter discussed in detail in Chapter 7), entering circulation and the liver.

### Glycogen: Fuel Storage in Animals

**Glycogen** is the animal equivalent of amylopectin. It is also a branched polymer of $\alpha(1\to4)$-linked glucose with $\alpha(1\to6)$ branch points, but it is more highly branched than amylopectin: branch points occur every 8 to 12 residues rather than every 24 to 30. The result is a large, spherical, tree-like molecule with an enormous number of free chain ends.

The high branching density of glycogen serves a physiological purpose. Glycogen phosphorylase (the enzyme that cleaves glucose from glycogen) works only at free ends. More ends mean more simultaneous enzyme binding sites, which means faster glucose release. The liver can mobilize glucose from glycogen rapidly enough to maintain blood glucose during brief fasting. Skeletal muscle glycogen provides a local glucose reserve for anaerobic exercise.

A key conceptual point: the glucose units in glycogen are in the $\alpha$ configuration. When glycogen phosphorylase cleaves them off, it releases glucose-1-phosphate (not free glucose), which is converted to glucose-6-phosphate and enters glycolysis. In the liver, glucose-6-phosphatase can remove the phosphate to release free glucose into the blood. Muscle lacks glucose-6-phosphatase, so muscle glycogen cannot contribute directly to blood glucose: its glucose is trapped in muscle for local use.

### Cellulose: Structure, Not Storage

**Cellulose** is a linear polymer of glucose connected by $\beta(1\to4)$ bonds. This is the same sugar, the same carbon connectivity, as starch. Only the anomeric configuration of the glycosidic bond differs. Yet that one difference changes everything.

The $\beta(1\to4)$ geometry means each successive glucose is flipped $180^{\circ}$ relative to the previous one. The result is a flat, ribbon-like chain rather than a helix. These flat chains stack on each other through extensive van der Waals contacts and hydrogen bonds between the hydroxyl groups. The inter-chain hydrogen bonding is so extensive and cooperative that water molecules cannot compete to solvate individual chains and pull them apart; dissolution requires breaking too many interactions simultaneously. Multiple cellulose chains packed together in this way form **microfibrils** of extraordinary tensile strength. This is why wood is rigid, why cotton fabric does not dissolve in water, and why plant cell walls can withstand the turgor pressure of the cell interior.

Humans produce no cellulase. The $\beta(1\to4)$ bond is invisible to our digestive enzymes. Cellulose passes through the gut intact, which is why it functions as dietary fiber. Termites and ruminants can digest cellulose only because they harbor gut microorganisms that secrete cellulase. The enzymes are microbial; the animal is just the host. Humans also carry cellulolytic bacteria in the large intestine, and these microbes do ferment some cellulose, producing short-chain fatty acids that colonocytes can use as fuel. But the quantity is small and the location is downstream of absorption, so cellulose contributes negligible calories to the human diet. The microbiome is doing biochemistry on your behalf constantly; cellulose digestion is just one small example of a much larger principle.

### Glycosaminoglycans: Carbohydrates as Structural Matrix

A class of carbohydrates you will see in connective tissue physiology are **glycosaminoglycans (GAGs)**: long, unbranched polysaccharides built from repeating disaccharide units, where one sugar of the pair is an amino sugar (N-acetylglucosamine or N-acetylgalactosamine) and the other is typically a uronic acid (glucuronate or iduronate).

The repeating negative charges from the uronic acid residues and sulfate groups (in most GAGs) attract water molecules, giving GAGs a remarkable ability to resist compression. Cartilage, the vitreous humor of the eye, and the synovial fluid of joints all depend on GAG-rich matrices for their mechanical properties. Hyaluronic acid, heparan sulfate, chondroitin sulfate, and heparin are all GAGs. **Lysosomes** are membrane-bound organelles in eukaryotic cells that contain acid hydrolases: enzymes active at low pH that degrade macromolecules delivered to them by the cell's trafficking machinery. The mucopolysaccharidoses, discussed in "When It Breaks," are diseases where GAG degradation fails and these polymers accumulate in lysosomes.

---

## Glycoproteins and Blood Group Antigens

### Glycoproteins: The Sugar Coat and Secreted Proteins

Virtually every protein that is secreted from a cell or displayed on a cell surface is glycosylated: covalently modified with carbohydrate chains. The sugar modifications are attached at asparagine residues (N-linked glycosylation) or at serine and threonine residues (O-linked glycosylation). These modified proteins, which are mainly amino acid by weight are known as **glycoproteins**.

The glycocalyx, the carbohydrate coat on the extracellular surface of cells, is the cell's primary interface with its environment. It mediates cell-cell recognition, pathogen binding, immune recognition, and adhesion. The carbohydrate chains are not random: they are biosynthetically controlled by a sequence of glycosyltransferases, each adding a specific sugar in a specific configuration at a specific position.

### Proteoglycans

If glycoproteins are primarily protein with carbohydrate modifications, **proteoglycans** are the inverse: primarily carbohydrate, with a protein core. A proteoglycan consists of a core protein to which one or more glycosaminoglycan chains are covalently attached, typically via a serine residue on the protein. The GAG chains make up the bulk of the molecule's mass and dominate its physical behavior.

Proteoglycans are the major structural components of the extracellular matrix and are largely responsible for the gel-like, hydrated nature of connective tissue. Aggrecan, the dominant proteoglycan in cartilage, carries over 100 chains of repeating units of chondroitin sulfate and keratan sulfate (both GAGs) on a single core protein. The resulting molecule is enormous and highly negatively charged, attracting a shell of water molecules that gives cartilage its ability to resist compressive loads. When you stand up and your knee cartilage bears your body weight, it is largely proteoglycan water of hydration that cushions the impact. Aggrecan in effect acts as a "sponge": compressing it squishes water out, releasing it sucks water back in and the intertia of all that water provides the cushioning effect.

Proteoglycans are also signaling molecules. Heparan sulfate proteoglycans on the cell surface (syndecans, glypicans) act as co-receptors for growth factors, chemokines, and morphogens: the GAG chains bind these signaling molecules and concentrate them near their receptors, modulating signal strength and range. The anticoagulant heparin, a heavily sulfated form of heparan sulfate, works by binding antithrombin III and dramatically accelerating its inhibition of thrombin and factor Xa. The clinical use of heparin exploits a carbohydrate-protein interaction that is normally part of the endogenous anticoagulation system.

The distinction between glycoproteins and proteoglycans is worth keeping clear: glycoproteins carry short, branched oligosaccharide chains that serve primarily as identity tags and folding aids; proteoglycans carry long, linear, heavily charged GAG chains that serve primarily as structural and signaling components. Both are built using the same glycosyltransferase machinery, but the scale and function are quite different.

### ABO Blood Groups

The ABO blood group system is one of the clearest examples of carbohydrate as biological identity. The A, B, and O blood types are determined by which sugars are added to a carbohydrate chain (the H antigen) displayed on the surface of red blood cells and endothelial cells.

The H antigen is built from a core oligosaccharide and terminates in a fucose-galactose unit. From this common H antigen:

- **Blood type A**: a glycosyltransferase encoded by the A allele adds **N-acetylgalactosamine** to the galactose of the H antigen, creating the A antigen.
- **Blood type B**: a glycosyltransferase encoded by the B allele adds a **galactose** to the H antigen, creating the B antigen.
- **Blood type AB**: both transferases are expressed; both A and B antigens are present.
- **Blood type O**: the O allele encodes a nonfunctional enzyme with a frameshift mutation; neither sugar is added; the H antigen remains unmodified.

People produce antibodies against blood group antigens they do not carry. Type A individuals have anti-B antibodies. Type O individuals have both anti-A and anti-B antibodies. These antibodies mediate the transfusion reactions that occur when incompatible blood is transfused. The entire molecular basis of blood compatibility is which carbohydrates are present on cell surfaces.

This is a striking illustration of the chapter's central claim: carbohydrates carry biological information. The identity of a red blood cell as type A is written not in its protein or DNA sequence, but in the terminal sugar of a cell-surface oligosaccharide.

---

## When It Breaks

### Lactose Intolerance

**Lactase deficiency** is the most common enzyme deficiency in the world. Most mammals, including most humans, downregulate lactase expression after weaning. The ability to digest lactose as an adult is a relatively recent evolutionary adaptation, arising independently in populations with a long history of dairying (Northern Europe, some East African pastoralist populations) through a mutation in a regulatory region upstream of the lactase gene.

Globally, most adults are **lactase non-persistent**: lactase expression declines after childhood. This is the ancestral state, not the disease. In populations where lactase persistence is uncommon (most of East Asia, West Africa, indigenous American populations), the majority of adults are lactose intolerant by the Northern European standard. Whether this represents "intolerance" or just the normal adult digestive state is partially a question of framing.

The mechanism: undigested lactose reaches the colon. Colonic bacteria ferment it to short-chain organic acids and gases (hydrogen, carbon dioxide, methane). The resulting osmotic effect (undigested disaccharide and its fermentation products draw water into the lumen) plus the gas production cause bloating, cramping, and diarrhea. The severity depends on the dose and on the composition of the individual's gut microbiome.

The diagnostic test exploits the microbial gas production: a **hydrogen breath test** measures expired $\text{H}_2$ after a lactose challenge. Since human cells produce negligible $\text{H}_2$, any $\text{H}_2$ in expired breath is bacterial in origin and indicates fermentation of malabsorbed carbohydrate. A rise in breath $\text{H}_2$ after lactose ingestion confirms lactose malabsorption.

Note for the urine dipstick in the opener: dipstick tests for urine glucose use a glucose oxidase enzyme specific for glucose. Lactose and galactose do not trigger this test. A Benedict's reagent or Clinitest tablet, which detects any reducing sugar, will be positive if galactose OR lactose is present.

### Galactosemia

**Galactosemia** is a group of autosomal recessive disorders of galactose metabolism. The classic form is a deficiency of **galactose-1-phosphate uridylyltransferase (GALT)**, the second enzyme in the **Leloir pathway** (the three-enzyme sequence that converts galactose to glucose-1-phosphate for entry into glycolysis).

To understand why this enzyme matters, consider what happens when galactose is absorbed from lactose digestion:

1. Galactose is phosphorylated at C1 by **galactokinase**, producing galactose-1-phosphate.
2. Galactose-1-phosphate uridylyltransferase swaps the phosphate for a UDP group (uridine diphosphate, a nucleotide carrier that activates sugars for transfer reactions) from UDP-glucose, producing **UDP-galactose** and glucose-1-phosphate. This is the step blocked in classic galactosemia.
3. UDP-galactose epimerase interconverts UDP-galactose and UDP-glucose, completing the pathway.

When GALT is deficient, galactose-1-phosphate accumulates. This intermediate is toxic, particularly to the liver, brain, and lens of the eye. The mechanism of toxicity involves inhibition of multiple enzymes and disruption of phosphate metabolism, but the precise biochemistry is still not fully resolved. What is clear clinically: untreated classic galactosemia causes liver failure, cataracts (from accumulation of galactitol, a sugar alcohol formed by **aldose reductase** (an enzyme that uses **NADPH**, a reduced electron carrier covered in detail in Chapter 9, to reduce aldose sugars to their corresponding sugar alcohols) acting on galactose), intellectual disability, and sepsis (usually E. coli, due to impaired neutrophil function).

The newborn in the opener: she was healthy at birth because she had no dietary galactose exposure (placental circulation delivers glucose, not lactose). Once formula or breast milk was started, galactose intake began (via the lactose in the milk). The jaundice and hepatomegaly indicate liver damage from galactose-1-phosphate accumulation. The reducing sugar in urine is galactose, not glucose, which is why the glucose-specific dipstick was negative while a reducing sugar test was positive.

Treatment is dietary elimination of lactose and galactose. This prevents the acute toxicity but does not fully prevent long-term complications (ovarian insufficiency in females, cognitive difficulties), probably because some endogenous galactose production occurs from UDP-glucose via the epimerase reaction mentioned above.

A milder form, **galactokinase deficiency**, blocks step 1. Galactose accumulates and is converted to galactitol by aldose reductase. The major clinical finding is cataracts (galactitol accumulates in the lens and disrupts osmotic balance), without liver disease, since galactose-1-phosphate does not accumulate.

### Glycogen Storage Diseases

Glycogen storage diseases are a family of disorders that illuminate glycogen structure and metabolism in ways that require the full enzymatic picture to appreciate. They are covered in Chapter 14, after glycogen metabolism is treated in full.

### Mucopolysaccharidoses

The **mucopolysaccharidoses (MPSs)** are lysosomal storage disorders caused by deficiencies in the enzymes that degrade glycosaminoglycans. Because the degradation is sequential (each enzyme removes one component from the chain), a deficiency at any step causes accumulation of the partially degraded GAG fragment in lysosomes throughout the body.

**Hurler syndrome (MPS I)**: deficiency of $\alpha$-L-iduronidase, required for degrading heparan sulfate and dermatan sulfate. Presents with coarse facial features, corneal clouding, intellectual disability, organomegaly, and skeletal abnormalities. The face and features result from GAG accumulation in connective tissue. Corneal clouding results from accumulation in the corneal stroma.

**Hunter syndrome (MPS II)**: the only X-linked MPS. Deficiency of iduronate-2-sulfatase. Similar features to MPS I but without corneal clouding (historically a distinguishing sign). The X-linkage means it affects almost exclusively males.

The general principle of the MPSs: GAGs are not just inert structural material. They are continuously turned over, and the degradation machinery matters as much as the biosynthetic machinery. When degradation fails, these large, highly charged polymers cannot be fully processed and accumulate in lysosomes, enlarging them and disrupting cell function in every tissue that contains connective tissue, which is nearly everywhere.

---

## The MCAT Angle

### What Gets Tested

Carbohydrate MCAT questions cluster around three themes: stereochemistry, digestion, and clinical connections.

**Stereochemistry questions** ask you to identify reducing sugars (any sugar with a free anomeric carbon is a reducing sugar; sucrose is not, and this is a classic wrong-answer trap). They also test whether you can identify anomers ($\alpha$ vs. $\beta$ at C1), epimers (differ at one non-anomeric chiral center), and enantiomers (mirror images). Know that galactose is the C4 epimer of glucose.

**Digestion questions** ask you to predict the consequence of an enzyme deficiency. The logic is always the same: identify which bond the enzyme cleaves, identify what accumulates when it cannot, and predict the clinical result. Lactase deficiency: $\beta(1\to4)$ bond in lactose; osmotic diarrhea from undigested sugar in the colon. Amylase deficiency: $\alpha(1\to4)$ bonds in starch; impaired starch digestion. Know the distinction between dipstick glucose (glucose oxidase, glucose-specific) and Benedict's/Clinitest (detects all reducing sugars).

**Linkage and structure questions** present scenarios requiring you to distinguish between $\alpha(1\to4)$ and $\beta(1\to4)$ linkages and their consequences. The conceptual test: can humans digest it? $\alpha(1\to4)$: yes (starch, glycogen). $\beta(1\to4)$: no (cellulose). $\alpha(1\to6)$: partially, with debranching enzyme. $\alpha$(1$\to$$\beta$2 in sucrose): yes, with sucrase.

### The Reasoning Pattern

Carbohydrate MCAT questions often present a clinical scenario and ask you to reason backward to the molecular level. The key skill is connecting the structural detail (which bond, which configuration, which enzyme) to the clinical presentation (what accumulates, what fails, what symptoms result). This chapter has provided that chain of reasoning for several scenarios. Practice applying it to new scenarios: if you know the enzyme and its specificity, you can usually reconstruct the clinical consequence.

---

## Worked Problems

### Problem 1

Below are Haworth projections of four six-carbon sugars, labeled A through D.

[FIGURE: Haworth projections of four pyranose rings. A: β-D-glucopyranose (all substituents equatorial, C1-OH up). B: α-D-glucopyranose (C1-OH down, otherwise identical to A). C: β-D-galactopyranose (C1-OH up, C4-OH also up/axial). D: β-D-glucopyranose connected via its C1 to C4-OH of a second β-D-glucopyranose unit, forming a disaccharide with a free anomeric carbon on the right-hand sugar.]

For each of the following questions, identify which structure or pair of structures is being described and explain your reasoning.

1. Which two structures are anomers of each other?
2. Which two monosaccharide structures are epimers of each other?
3. Which structure is a non-reducing sugar? Which is a reducing disaccharide?
4. Structure D would be cleaved by which class of enzyme? Would Benedict's reagent give a positive result with structure D?

**Reasoning:**

1. **Anomers** differ only at the anomeric carbon (C1) and are interconvertible via mutarotation. A and B are both D-glucopyranose but differ only at C1: A has the C1-OH equatorial ($\beta$), B has it axial ($\alpha$). They are anomers.

2. **Epimers** differ at exactly one non-anomeric chiral center. A ($\beta$-D-glucopyranose) and C ($\beta$-D-galactopyranose) are both $\beta$ at C1 but differ at C4: glucose has the C4-OH equatorial, galactose has it axial. They are C4 epimers.

3. A non-reducing sugar has no free anomeric carbon. Among the four structures shown, none of the monosaccharides (A, B, C) are non-reducing since all have a free C1. Structure D is a disaccharide where the left-hand glucose has its C1 locked into the glycosidic bond (non-reducing end), but the right-hand glucose retains a free anomeric carbon (reducing end). D is therefore a reducing disaccharide. If sucrose were shown instead (both anomeric carbons engaged in the glycosidic bond), it would be non-reducing.

4. Structure D has a $\beta(1\to4)$ linkage between two glucose units, making it cellobiose (the repeating disaccharide unit of cellulose). It would be cleaved by a $\beta$-glucosidase (cellulase). Humans lack this enzyme. Benedict's reagent would give a positive result because the right-hand glucose has a free anomeric carbon that can equilibrate with the open-chain aldehyde form, reducing $\text{Cu}^{2+}$ to $\text{Cu}^+$.

**Answer:** A and B are anomers; A and C are C4 epimers; D is a reducing disaccharide (cellobiose) cleaved by $\beta$-glucosidase; Benedict's is positive for D.

---

### Problem 2

A sample of an unknown disaccharide is tested. Benedict's reagent gives a positive (orange-red precipitate) result. Acid hydrolysis followed by analysis shows only glucose. Treatment with $\alpha$-glucosidase cleaves the disaccharide; treatment with $\beta$-glucosidase does not. What is this disaccharide and what is the structure of its glycosidic bond?

**Reasoning:** The Benedict's test is positive, so the disaccharide is a reducing sugar: at least one anomeric carbon is free (not involved in the glycosidic bond). Hydrolysis gives only glucose, so both monomers are glucose. $\alpha$-glucosidase cleaves it but $\beta$-glucosidase does not, so the glycosidic bond is in the $\alpha$ configuration. The free anomeric carbon (confirmed by Benedict's) means the bond involves only one anomeric carbon, not both. One glucose contributes its C1 in the $\alpha$ configuration to a hydroxyl on the other glucose. Without more information about which carbon of the second glucose is involved, we could be looking at maltose [$\alpha(1\to4)$] or isomaltose [$\alpha(1\to6)$]. If the problem specifies that amylase cleaves it, that confirms $\alpha(1\to4)$, i.e., maltose.

**Answer:** The disaccharide is an $\alpha$-linked glucose-glucose (likely maltose). The reducing result confirms a free anomeric carbon on one glucose; $\alpha$-glucosidase sensitivity confirms the $\alpha$ anomeric configuration. The bond is $\alpha(1\to4)$ if it is a substrate of amylase, consistent with maltose.

---

### Problem 3

Two patients both have a deficiency of an enzyme in galactose metabolism. Patient A has cataracts but normal liver function and normal development. Patient B has liver failure, cataracts, and intellectual disability. What is each patient's enzyme deficiency, and what is the mechanistic basis for the severity difference?

**Reasoning:** Both patients have problems with galactose metabolism. The Leloir pathway is galactose $\to$ (galactokinase) $\to$ galactose-1-phosphate $\to$ (GALT) $\to$ UDP-galactose. Galactose that is not phosphorylated by galactokinase can be reduced by aldose reductase to galactitol, which accumulates in the lens and causes cataracts.

Patient A has cataracts only: galactose is not entering the Leloir pathway at all, so no galactose-1-phosphate accumulates. The disease is at the first step. Galactokinase deficiency means galactose accumulates and is reduced to galactitol, causing lens damage. Because galactose-1-phosphate never forms, the more toxic downstream effects are absent.

Patient B has liver failure, cataracts, and intellectual disability: this indicates galactose-1-phosphate accumulation. The enzyme deficiency is at the second step, GALT. Galactokinase works normally, so galactose is phosphorylated to galactose-1-phosphate, which then accumulates because GALT is absent. Galactose-1-phosphate is the toxic intermediate responsible for liver damage and neurotoxicity. Galactose is also still converted to galactitol, causing cataracts as in Patient A.

**Answer:** Patient A has galactokinase deficiency; Patient B has GALT deficiency (classic galactosemia). The severity difference reflects which intermediate accumulates: galactitol is toxic mainly to the lens, while galactose-1-phosphate is toxic to the liver, brain, and other tissues.

---

## Summary

Carbohydrates are polyhydroxy aldehydes or ketones built on a $(CH_2O)_n$ framework. Their structural diversity arises from the number of carbons, the positions of hydroxyl groups, the anomeric configuration (which creates $\alpha$ and $\beta$ forms), and the specific positions and configurations of glycosidic bonds connecting them.

The $\alpha$ vs. $\beta$ distinction at the anomeric carbon is the most consequential structural feature in polysaccharide biology. $\alpha(1\to4)$-linked glucose forms the helical, readily digested starch and glycogen. $\beta(1\to4)$-linked glucose forms the flat, indigestible cellulose. The difference is one stereochemical configuration at one carbon, yet it is the difference between food and fiber.

Glycosidic bond specificity is the principle behind virtually every carbohydrate-related clinical disorder: lactose intolerance (failure to cleave the $\beta(1\to4)$ bond in lactose), galactosemia (failure to metabolize galactose after absorption), glycogen storage diseases (failure to synthesize, branch, or degrade glycogen correctly), and mucopolysaccharidoses (failure to degrade glycosaminoglycans in lysosomes).

Carbohydrates also serve as information-carrying molecules, most dramatically in the ABO blood group system, where the identity of a terminal monosaccharide on a red blood cell glycoprotein determines blood compatibility. The carbohydrate coat of every cell in your body is a chemically specific identity tag read by the immune system, by pathogens, and by other cells.

---

## Problem Set

**Problem 1.**
Glucose and galactose are both six-carbon aldoses, differ at only one carbon, and are absorbed by the same transporter in the intestine. Yet the enzyme galactokinase phosphorylates galactose efficiently but has negligible activity toward glucose, and hexokinase phosphorylates glucose efficiently but has very low activity toward galactose. Explain why enzymes can distinguish between two molecules that differ at only one chiral center. What structural feature makes that distinction possible?

---

**Problem 2.**
A sample of an unknown polysaccharide is isolated from a plant cell wall. Acid hydrolysis yields only glucose. The isolated monosaccharide does not undergo mutarotation (the optical rotation does not change over time in solution). Treatment with a $\beta$-glucosidase completely hydrolyzes the polymer; treatment with an $\alpha$-glucosidase has no effect.

(a) Is the polysaccharide a reducing or non-reducing species? Explain.
(b) Why does the released monosaccharide not undergo mutarotation?
(c) What is this polysaccharide, and why can humans not digest it?

---

**Problem 3.** *(Synthesis)*
Glycogen and amylopectin are both branched polymers of $\alpha(1\to4)$-linked glucose with $\alpha(1\to6)$ branch points, yet glycogen is far more highly branched. A textbook says this difference is functionally important. A student argues that more branching just wastes glucose by shortening chains, producing a less efficient storage polymer.

Construct a detailed rebuttal. In your answer, explain what structural feature of glycogen is exploited by the enzyme that mobilizes glucose, why more branch points increase the rate of glucose mobilization, and why rapid mobilization is the key physiological variable for muscle and liver glycogen — not total storage capacity.

---

**Problem 4.**
Sucrose gives a negative result with Benedict's reagent. Maltose gives a positive result. Both are disaccharides composed entirely of glucose. Explain the structural basis for this difference, referring specifically to the anomeric carbons involved in each glycosidic bond.

---

**Problem 5.** *(Synthesis)*
A pharmaceutical researcher is designing an orally administered drug that must survive transit through the small intestine without being absorbed, resist hydrolysis by intestinal enzymes, reach the colon intact, and then be fermented by colonic bacteria. The drug consists of a linear chain of glucose units.

(a) What glycosidic linkage should the researcher use, and why will this linkage survive small intestinal passage?
(b) The researcher discovers that bacteria ferment the drug and produce hydrogen gas as a byproduct. She designs a diagnostic test exploiting this: subjects drink the drug and then blow into a collection device. What property is being measured, and what clinical test does this resemble in principle?
(c) If subjects with a particular genetic condition produce no detectable hydrogen after ingesting the drug, what might this suggest about those individuals?

---

**Problem 6.**
Glycosaminoglycans (GAGs) are polysaccharides found in cartilage, synovial fluid, and the vitreous humor of the eye. Two structural features of GAGs are particularly notable: (1) one sugar in each repeating unit is a uronic acid (e.g., glucuronate), and (2) most GAGs carry sulfate groups.

(a) Glucuronate has a carboxylate group at C6 with a $pK_a$ of approximately 3. What is the ionization state of this group at pH 7.4, and what does this imply for the charge of a GAG chain?
(b) How does the polyanionic character of GAGs explain their water-retaining ability and their role in resisting compressive forces in cartilage?
(c) In the mucopolysaccharidoses, lysosomal enzymes that degrade GAGs are deficient. Why does GAG accumulation disrupt cell function, given that GAGs are not catalytic molecules?

---

**Problem 7.** *(Synthesis)*
Blood type O individuals are called "universal donors" for red blood cell transfusions. At the molecular level, their red cells carry only the H antigen — the fucose-galactose unit that is the precursor for the A and B antigens.

(a) What enzymatic event is absent in type O individuals that distinguishes them from type A and type B individuals?
(b) Type O individuals carry both anti-A and anti-B antibodies. Explain why these antibodies exist even though the individual has never been transfused.
(c) A molecular biologist proposes that two patients — one type A and one type B — could be made "universal recipients" by introducing exogenous glycosidase enzymes that cleave terminal sugars from red cell surface antigens. What specific enzymes and substrates would be required? What would the treated cells look like antigenically?

---

**Problem 8.** *(Synthesis)*
A newborn male infant has normal glucose on newborn screening. At one week of age, after starting breast feeding, he develops jaundice and his liver enzymes rise. Urine is tested with a glucose-oxidase dipstick: negative. Urine is then tested with Benedict's reagent: positive. Liver biopsy shows no glycogen accumulation.

(a) What enzyme deficiency is most likely, and what is the toxic intermediate that accumulates?
(b) Why was the infant healthy at birth but became ill only after starting feeds?
(c) Why does the glucose-oxidase dipstick test give a negative result while Benedict's reagent is positive? Name at least two other reducing sugars that Benedict's reagent would detect but the dipstick would not.
(d) Dietary elimination of lactose and galactose prevents acute liver injury. However, a physician tells the family that some long-term complications may still occur even on a strict diet. What is the biochemical explanation for this?

---

## References

1. Berg JM, Tymoczko JL, Gatto GJ, Stryer L. *Biochemistry*, 9th ed. W.H. Freeman; 2019.
2. Nelson DL, Cox MM. *Lehninger Principles of Biochemistry*, 8th ed. W.H. Freeman; 2021.
3. Swallow DM. Genetics of lactase persistence and lactose intolerance. *Annu Rev Genet*. 2003;37:197–219. doi:10.1146/annurev.genet.37.110801.143820
4. Ségurel L, Bon C. On the evolution of lactase persistence in humans. *Annu Rev Genomics Hum Genet*. 2017;18:297–319. doi:10.1146/annurev-genom-091416-035340
5. Barreiro LB. The evolutionary tale of lactase persistence in humans. *Nat Rev Genet*. 2024;25:105–106. doi:10.1038/s41576-023-00660-3
6. Coelho AI, Trabuco M, Sequeira S, et al. Functional and structural impact of the most prevalent missense mutations in classic galactosemia. *Sci Rep*. 2014;4:6071. doi:10.1038/srep06071
7. Viggiano E, Politano L. Galactose-1-phosphate uridyltransferase deficiency: a literature review of the putative mechanisms of short and long-term complications and allelic variants. *Clin Genet*. 2018;93(3):506–516. doi:10.1111/cge.13030
8. Delnoy B, Coelho AI, Rubio-Gozalbo ME. Current and future treatments for classic galactosemia. *J Pers Med*. 2021;11(2):75. doi:10.3390/jpm11020075
9. Coutinho MF, Lacerda L, Alves S. Glycosaminoglycan storage disorders: a review. *Biochem Res Int*. 2012;2012:471325. doi:10.1155/2012/471325
10. Muenzer J. The mucopolysaccharidoses: a success of molecular medicine. *J Inherit Metab Dis*. 2011;34(2):393–402. doi:10.1007/s10545-010-9214-4
11. Yamamoto F, Clausen H, White T, Marken J, Hakomori S. Molecular genetic basis of the histo-blood group ABO system. *Nature*. 1990;345(6272):229–233. doi:10.1038/345229a0
12. Varki A, Lowe JB. Biological roles of glycans. In: Varki A, et al., eds. *Essentials of Glycobiology*, 3rd ed. Cold Spring Harbor Laboratory Press; 2017. doi:10.1101/glycobiology.3e.007
13. Hers HG. Inborn lysosomal diseases. *Gastroenterology*. 1965;48(5):625–633. doi:10.1016/S0016-5085(65)80041-5
