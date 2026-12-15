# Answer Key: Chapter 14: Glycogen Metabolism

---

## Problem 1

**(a) Mobilizing linear glycogen during an epinephrine surge:**

Mobilization would be **far slower**. Glycogen phosphorylase can only work from a non-reducing end, one glucose at a time. Every branch adds another non-reducing end, so a normal granule offers hundreds of ends, and hundreds of phosphorylase molecules can work on it at once. A linear chain has exactly one non-reducing end (the other end is the reducing end, anchored to glycogenin). Only one phosphorylase molecule can work on it at a time, walking inward one residue after another.

The rate of glucose-1-phosphate release is roughly proportional to the number of ends available, so a granule with hundreds of ends releases glucose hundreds of times faster than a linear chain holding the same glucose. Processivity doesn't rescue the linear chain. It removes the delay of rebinding, but each enzyme still makes one cut at a time. Epinephrine can activate every phosphorylase molecule in the cell, but most of them would have no free end to work on. This is the same logic as amylose versus amylopectin in Chapter 5: branches exist to multiply the points where enzymes can attack.

**(b) Why nearly unbranched glycogen leads to cirrhosis (Andersen disease):**

In Andersen disease the problem isn't a lack of glycogen. It's the abnormal product. Long, rarely branched $\alpha$-1,4 chains behave more like amylose than glycogen. They coil into helices (Chapter 5) that pack against each other, so the polymer is poorly soluble and comes out of solution inside the cell. Those long chains also have few non-reducing ends, so phosphorylase can barely break them down, and the material builds up instead of being turned over.

Hepatocytes fill with these insoluble deposits. The cells are injured, and the deposits provoke an inflammatory response. Repeated rounds of injury and repair lay down scar tissue (fibrosis), which progresses to cirrhosis and eventually liver failure. Normal glycogen avoids this because dense branching makes it a compact, soluble particle with a huge number of exposed ends.

**(c) Storing muscle glycogen as free glucose:**

Any reasonable estimate is fine, as long as the assumptions are stated. What matters is the order of magnitude. Here is one version:

- The chapter gives about 400 to 500 g of glycogen across skeletal muscle. Take 450 g. Each glucose residue in glycogen weighs about 162 g/mol (glucose is 180, minus the water lost when the glycosidic bond forms), so that's $450 / 162 \approx 2.8$ mol of glucose.
- Assume about 30 kg of skeletal muscle in a 70 kg adult, with about 0.6 L of intracellular water per kg of muscle. That's about 18 L of intracellular water.

$$\frac{2.8\ \text{mol}}{18\ \text{L}} \approx 0.15\ \text{M} = 150\ \text{mM}$$

The inside of a cell normally sits at about 300 mOsm/L, the same as plasma. Dissolving the stored glucose would add about 150 mOsm/L, raising the cell's osmolarity by roughly **50%**.

Water would flood in by osmosis until the inside was back near 300 mOsm/L, which means the cell would have to swell by about half its volume. No cell can tolerate that: it swells and lyses (The Big Picture). Stored as glycogen, the same glucose barely registers. If each granule holds about 10,000 residues (the example in Glycogen Structure), 150 mM of glucose becomes about 15 μM of granules, which adds about 0.015 mOsm/L.

There is a second problem. Muscle takes up glucose through GLUT4, a passive uniporter (Chapter 7) that only moves glucose down its concentration gradient. With blood glucose around 5 mM, the cell couldn't build up 150 mM of free glucose in the first place, because the glucose would leak back out. Phosphorylating it to glucose-6-phosphate would stop the leak, but G6P is still one osmotic particle per glucose, so the swelling problem stays.

---

## Problem 2

**(a) The UDP-glucose pyrophosphorylase reaction:**

$$\text{Glucose-1-phosphate} + \text{UTP} \rightarrow \text{UDP-glucose} + \text{PP}_\text{i}$$

- **Substrates:** glucose-1-phosphate and UTP
- **Products:** UDP-glucose and pyrophosphate ($\text{PP}_\text{i}$)

The phosphate of glucose-1-phosphate attacks the innermost phosphate of UTP. The outer two phosphates leave as $\text{PP}_\text{i}$, and the product is glucose, phosphate, phosphate, uridine. One of those two phosphates is glucose-1-phosphate's own. That's the phosphate the chapter follows from G6P into UDP-glucose, then UDP, then back into UTP.

**(b) What makes UDP-glucose synthesis irreversible:**

The second step is **hydrolysis of the pyrophosphate by inorganic pyrophosphatase**:

$$\text{PP}_\text{i} + \text{H}_2\text{O} \rightarrow 2\,\text{P}_\text{i}$$

On its own, the pyrophosphorylase reaction is close to equilibrium ($\Delta G \approx 0$), so it could run backward just as easily, turning UDP-glucose and $\text{PP}_\text{i}$ back into glucose-1-phosphate and UTP. Pyrophosphatase destroys one of its products almost as fast as it forms. That drives the reaction forward in two ways, which are really the same point seen from two angles:

- **Mass action.** With $\text{PP}_\text{i}$ held near zero, the ratio of products to reactants stays low, so the pyrophosphorylase reaction keeps running forward. And with almost no $\text{PP}_\text{i}$ around, the reverse reaction has no substrate.
- **Coupling.** The two reactions share $\text{PP}_\text{i}$, so their free energy changes add. Pyrophosphate hydrolysis is strongly favorable, so the sum is strongly negative.

This is the same strategy you saw in Chapter 8. Adenylyl cyclase makes cAMP and $\text{PP}_\text{i}$, and pyrophosphatase hydrolyzes the $\text{PP}_\text{i}$ so that cAMP synthesis can't reverse. Whenever a biosynthetic reaction releases pyrophosphate, hydrolyzing it is what commits the reaction.

**(c) Glycogenin:**

The first glucose attaches to the **hydroxyl group of a tyrosine side chain** on glycogenin (Tyr194 in humans). The bond is an **O-glycosidic bond** between C1 of glucose and the tyrosine's oxygen. Glycogenin then extends that glucose into a short $\alpha$-1,4 chain of about 7 to 8 residues, which glycogen synthase can take over.

A muscle cell with no glycogenin **couldn't start any new glycogen granules**. Glycogen synthase can only extend an existing chain; it can't start one from scratch. With no primer, synthase has nothing to extend, so glycogen synthesis stops, even though synthase, UDP-glucose and branching enzyme are all present and normal. Every granule has a glycogenin molecule at its core, so no glycogenin means no new granules. (If some granules were already built, synthase could keep adding to their ends, but the cell could never start another one.)

---

## Problem 3

**(a) Fate of a glucose residue released by phosphorylase in muscle:**

1. **Glycogen phosphorylase** cleaves the terminal $\alpha$-1,4 bond using $\text{P}_\text{i}$, releasing glucose-1-phosphate.
2. **Phosphoglucomutase** converts glucose-1-phosphate to glucose-6-phosphate.
3. Glucose-6-phosphate enters glycolysis at the second step (phosphoglucose isomerase converts it to fructose-6-phosphate). Muscle has no glucose-6-phosphatase, so the G6P stays in the cell.

The ATP cost of reaching G6P this way is **zero**. The phosphate came from $\text{P}_\text{i}$, not from ATP.

A glucose molecule taken up from the blood enters through GLUT4 (passive, no ATP) and must then be phosphorylated by hexokinase, which costs **one ATP** to reach G6P. From G6P on, the two routes are identical:

| | Glycogen residue | Blood glucose |
|---|---|---|
| Reaching G6P | 0 ATP | −1 ATP (hexokinase) |
| PFK-1 | −1 ATP | −1 ATP |
| Payoff phase | +4 ATP | +4 ATP |
| **Net to pyruvate** | **+3 ATP** | **+2 ATP** |

Don't forget where that extra ATP came from: the cell paid it in advance. Storing the glucose cost a hexokinase ATP plus the ATP that NDP kinase spent regenerating UTP. Over the whole round trip, a glycogen glucose nets +1 ATP to pyruvate, one *less* than using the glucose directly (the table in Phosphorolysis, Not Hydrolysis). Phosphorolysis saves an ATP at the moment of breakdown, which is when a working muscle needs it, but storage isn't free.

**(b) Why branch-point glucoses cost an extra ATP:**

The glucosidase activity of debranching enzyme breaks the $\alpha$-1,6 bond with **water**, not phosphate. Hydrolysis releases free glucose, and the energy of the glycosidic bond is lost as heat instead of being kept in a phosphate ester. That free glucose has to be phosphorylated by hexokinase, at a cost of one ATP, before it can enter glycolysis. Phosphorolysis uses the glycosidic bond's energy to make the phosphate ester directly, so glucose-1-phosphate arrives already phosphorylated.

**(c) A phosphorylase that uses water:**

Every residue would come off as free glucose, the way branch points do now, and every one would need hexokinase. That's **one extra ATP per glucose**:

- **Glycolysis alone (a sprinting muscle making lactate):** the yield per glycogen glucose falls from 3 ATP to 2, a loss of one third. This hurts most in exactly the situation glycogen is for: fast, anaerobic bursts.
- **Complete oxidation:** a glycogen glucose falls from about 31 to 33 ATP to about 30 to 32 (Chapter 12), a loss of roughly 3%.
- **The whole store-and-retrieve trip:** the net to pyruvate falls from +1 ATP to 0. Storing a glucose and getting it back would cost as much ATP as anaerobic glycolysis makes from it.

---

## Problem 4

**(a) The cascade from glucagon to phosphorylase a:**

| Step | What happens | Type of activation |
|---|---|---|
| 1 | Glucagon binds its receptor, a GPCR, on the hepatocyte surface | Allosteric: binding changes the receptor's shape |
| 2 | The occupied receptor acts as a GEF for $\text{G}_{\alpha s}$: GDP leaves, GTP binds, and $\text{G}_{\alpha s}$-GTP dissociates | Allosteric: GTP replacing GDP switches $\text{G}_{\alpha s}$ on. This is nucleotide exchange, not phosphorylation |
| 3 | $\text{G}_{\alpha s}$-GTP binds adenylyl cyclase, which converts ATP to cAMP | Allosteric: protein binding |
| 4 | cAMP binds the regulatory subunits of PKA (two per R subunit), which release the active catalytic subunits | Allosteric |
| 5 | PKA phosphorylates phosphorylase kinase, activating it | **Covalent** (phosphorylation) |
| 6 | Phosphorylase kinase phosphorylates phosphorylase b at Ser14, producing phosphorylase a, which favors the active R state | **Covalent** (phosphorylation) |

Glycogen phosphorylase is *not* a PKA substrate. PKA reaches it only through phosphorylase kinase. Notice that the first four steps are all conformational changes; phosphorylation appears only in the last two.

**(b) Glycogen synthase:**

Synthase becomes **less active**. **PKA** phosphorylates glycogen synthase directly (and phosphorylase kinase phosphorylates it at a separate site), converting active synthase I into synthase D, which needs high glucose-6-phosphate to show much activity. The same cascade switches breakdown on and synthesis off, so the liver doesn't waste ATP making glycogen and breaking it down at the same time.

**(c) Amplification:**

Each step where one activated molecule acts as a catalyst multiplies the signal (Chapter 8):

- **The receptor** acts as a catalyst for GTP loading. While glucagon stays bound, one receptor activates many $\text{G}_{\alpha s}$ molecules.
- **Adenylyl cyclase** makes many cAMP molecules for as long as $\text{G}_{\alpha s}$-GTP stays bound to it.
- **Each PKA catalytic subunit** phosphorylates many phosphorylase kinase molecules.
- **Each phosphorylase kinase** phosphorylates many phosphorylase b molecules.
- **Each phosphorylase a**, working processively, releases many glucose-1-phosphates.

If each catalytic step multiplies the signal by 10 to 100, four or five such steps in series turn one binding event into thousands or millions of activated molecules. Two steps don't amplify. Each $\text{G}_{\alpha s}$-GTP activates only one adenylyl cyclase, and cAMP binding to PKA is a 1:1 binding event, not catalysis: four cAMP release two catalytic subunits. The amplification comes entirely from the enzymatic steps.

---

## Problem 5

**(a) Why glucose inhibits liver phosphorylase a but not muscle phosphorylase a:**

The two tissues store glycogen for different reasons. Liver glycogen is a buffer for blood glucose. When blood glucose is high, the liver has no reason to release more, so glucose itself is the right signal to stop breakdown (and, through PP1, to start storage). Muscle glycogen is the muscle's private fuel. Its job is to supply ATP for contraction, and the muscle's need for ATP has nothing to do with what blood glucose happens to be.

If muscle phosphorylase a were inhibited by blood glucose, the muscle's fuel supply would shut off whenever blood glucose was high. Someone who had just eaten a meal and then had to sprint (or fight, or flee) would find their muscle glycogen locked away at the moment they needed it most. The muscle would be stuck with what it could pull in from the blood through GLUT4, which is far too slow for a burst. Muscle phosphorylase responds instead to signals of the muscle's *own* energy state: AMP, ATP and glucose-6-phosphate.

**(b) What AMP signals in muscle:**

Rising AMP means **ATP is being used faster than it is being regenerated**. As ATP is spent, ADP accumulates, and adenylate kinase converts two ADP into one ATP and one AMP. Because the cell holds much more ATP than AMP, even a small drop in ATP produces a large *relative* rise in AMP, which makes AMP a sensitive alarm signal.

It's appropriate for this alarm to trigger glycogen breakdown because glycogen is the muscle's quickest source of new ATP. AMP activates phosphorylase b allosterically, producing glucose-1-phosphate, then glucose-6-phosphate, which feeds glycolysis. The supply responds directly to the demand, inside the cell, within moments, without waiting for epinephrine to arrive. ATP and glucose-6-phosphate inhibit phosphorylase b, so the response shuts itself off once energy is restored.

Liver phosphorylase doesn't need this signal because liver glycogen isn't for the liver's own energy. If liver phosphorylase responded to AMP, the liver would release blood glucose based on its own energy status instead of the body's needs.

**(c) Partial compensation in the infant:**

Any of these is a reasonable proposal; the best answers include more than one.

1. **Kidney gluconeogenesis.** The kidney is the other organ with glucose-6-phosphatase and the gluconeogenic enzymes (Chapter 10). This infant's kidney G6Pase is normal, so her kidneys can make glucose from lactate, glycerol and amino acids and release it into the blood. In Von Gierke disease, blood lactate is chronically high, so the kidney isn't short of substrate.
2. **Free glucose from debranching enzyme.** About 1 in 10 glycogen residues is a branch point, released by debranching enzyme as *free* glucose, not glucose-1-phosphate. Free glucose doesn't need G6Pase. It can leave the hepatocyte directly on a glucose transporter. Her liver is packed with glycogen, so even this 10% fraction makes a small but real contribution during a fast.
3. **Frequent breastfeeding.** Short gaps between feeds mean she rarely has to rely on her own glucose production at all. Digesting lactose delivers glucose straight into the blood. Only the glucose half helps, though. The galactose half goes through the Leloir pathway (Chapter 5) and ends up as glucose-1-phosphate, then glucose-6-phosphate, in the liver, which runs into the same G6Pase block.

---

## Problem 6

**(a) Why Von Gierke patients develop lactic acidosis:**

1. Liver G6Pase is missing, so glucose-6-phosphate can't be dephosphorylated to free glucose. Glycogen breakdown and gluconeogenesis both end at G6P, and both now get stuck there.
2. G6P builds up and spills into every route still open to it: glycogen (hepatomegaly), the pentose phosphate pathway, and glycolysis.
3. Glycolysis runs faster than PDH and the TCA cycle can take up pyruvate, so pyruvate accumulates.
4. Lactate dehydrogenase converts the excess pyruvate to lactate, regenerating the $\text{NAD}^+$ that glycolysis needs to keep going. The lactate is exported to the blood.

There is also a clearance problem. Normally the liver *removes* lactate from the blood by turning it back into glucose (the Cori cycle, Chapter 10). That route ends at the same G6Pase step, so lactate from muscle and red blood cells isn't cleared either. Production goes up and clearance goes down.

This gets worse with fasting. Glucagon drives glycogen breakdown to raise blood glucose, but the G6P can't leave as glucose, so it comes out as lactate instead. Lactate rises exactly when glucose falls.

**(b) Two mechanisms for increased uric acid production:**

1. **Overproduction of purines through the pentose phosphate pathway.** Backed-up G6P drives flux through the PPP, generating extra ribose-5-phosphate. Ribose-5-phosphate is the backbone for new purine nucleotides, so purine synthesis rises. Purines are eventually degraded to uric acid, so more purine synthesis means more uric acid.
2. **Breakdown of the adenine nucleotide pool.** During hypoglycemic episodes, ATP consumption outpaces ATP regeneration. ATP falls to ADP, then AMP (by adenylate kinase). AMP doesn't just sit there. It is degraded through the purine breakdown pathway (via hypoxanthine and xanthine, the steps blocked by xanthine oxidase inhibitors like febuxostat, Chapter 13) to uric acid. Each round of energy crisis converts part of the cell's adenine nucleotide pool into uric acid.

A related point, though it isn't a production mechanism: chronically high blood lactate competes with uric acid for excretion by the kidney, so less uric acid is cleared. Higher production plus lower excretion is why gout can appear even in childhood.

**(c) Why raw cornstarch works and cooked starch doesn't:**

Raw cornstarch is made of tightly packed, partly crystalline starch granules. The amylose helices and amylopectin chains are held together by hydrogen bonds, with very little water inside. Pancreatic amylase can attack only the surface of each granule, eroding it slowly, so glucose trickles into the blood over several hours. That's exactly what a patient who can't release glucose from liver glycogen needs overnight.

Cooking starch in water gelatinizes it. Water gets into the granule, the ordered packing falls apart, and every chain is exposed. Amylase digests cooked starch within minutes, producing a quick spike in blood glucose, a surge of insulin, and rapid uptake into tissues. A few hours later the glucose is gone, and a Von Gierke patient has no liver glycogen to fall back on.

The chemistry of the bonds is the same in both cases. What changes is how much of the polymer the enzyme can reach. That's the same principle as Problem 1(a): the rate of breakdown depends on how many sites the enzyme can get to.

---

## Problem 7

**(a) Diagnoses:**

- **Child A: Von Gierke disease (GSD Type I)**, deficient **glucose-6-phosphatase**. Severe fasting hypoglycemia, hepatomegaly and elevated lactate with completely normal muscle is the liver-only signature.
- **Child B: McArdle disease (GSD Type V)**, deficient **muscle glycogen phosphorylase** (the muscle-specific isoform). Normal fasting glucose, exercise-induced cramps, myoglobinuria (the dark urine) and the second wind make up the muscle-only signature.

**(b) The ischemic forearm test:**

- **Control:** Squeezing under ischemia forces the muscle to rely on glycogen and anaerobic glycolysis, so lactate rises. Ammonia rises because the hard-working muscle deaminates AMP in the purine nucleotide cycle.
- **Child A:** A completely normal response. Muscle glycogen phosphorylase and glycolysis are intact, so lactate rises normally, and the muscle works hard enough to raise ammonia. Child A may well start from a higher baseline lactate, but the test measures the *rise*, and that's normal.
- **Child B:** Lactate doesn't rise, because without muscle phosphorylase there is no glucose-1-phosphate to feed glycolysis. Ammonia rises normally, which proves the muscle really was working hard. Without the ammonia result, a flat lactate could just mean poor effort.

Child A's normal lactate rise shows that muscle glycogen breakdown and glycolysis work fine, so **the defect isn't in muscle**. It has to be in the liver, which fits the hypoglycemia and hepatomegaly. That's exactly what you'd expect, because muscle never had glucose-6-phosphatase in the first place. Losing it can't affect muscle.

**(c) Why the father's symptoms faded:**

The enzyme deficiency hasn't changed. What changed is how he uses his muscles. Intense sports demand ATP faster than blood-borne fuels can deliver it, and a normal muscle covers the gap with its own glycogen. He can't, so the muscle runs short of ATP, cramps, and in the worst episodes breaks down and releases myoglobin (the dark urine). Low-intensity exercise runs mainly on fatty acids and glucose delivered by the blood (Worked Problem A(b)), and those routes are completely normal in McArdle disease. At low intensity he never asks his muscle for the one thing it can't do.

He may also have learned, consciously or not, to start slowly and let his second wind arrive before pushing harder, which is the same strategy.

---

## Problem 8

**(a) Phosphorylation states after 10 minutes:**

**Glycogen phosphorylase: dephosphorylated (phosphorylase b).** **Glycogen synthase: dephosphorylated (synthase I).**

The reasoning:

1. Phosphodiesterase hydrolyzes cAMP to 5'-AMP, so cAMP falls.
2. With no cAMP bound, the PKA regulatory subunits bind the catalytic subunits again, and PKA shuts off.
3. Phosphorylase kinase is no longer being phosphorylated by PKA, and PP1 removes the phosphates already there, so phosphorylase kinase goes inactive.
4. With phosphorylase kinase off, PP1 dephosphorylates phosphorylase a to phosphorylase b, which favors the inactive T state. In liver, AMP doesn't rescue phosphorylase b the way it does in muscle, so phosphorylase is essentially off.
5. PKA is no longer phosphorylating glycogen synthase, and PP1 removes the existing phosphates, so synthase shifts toward the active I form.

The drug mimics part of what insulin does, since insulin activates phosphodiesterase. One refinement: GSK-3 phosphorylates synthase independently of cAMP, and without insulin to switch GSK-3 off, some of those sites may stay phosphorylated. So synthase shifts toward I but may not convert completely. Rising glucose-6-phosphate can activate whatever synthase D remains.

**(b) Glycogen content over the next hour:**

Glycogen content should **increase** (assuming glucose is available in the medium). Synthesis is switched on and breakdown is switched off, so glucose taken up by the hepatocytes is stored rather than released. If free glucose in the medium is high, it also binds any remaining phosphorylase a and helps PP1 inactivate it. Even with no glucose supply, there would be no net breakdown, because phosphorylase is off.

**(c) Glucagon at 1000 times the normal concentration:**

Expect **little or no glycogenolytic response**. There are two reasons:

- **Receptor saturation.** Once every glucagon receptor is occupied, extra hormone does nothing. A thousandfold excess activates the receptors no more than a concentration just high enough to saturate them.
- **The bottleneck is downstream of the receptor.** As Chapter 8 put it, the balance between production and degradation sets the cAMP concentration. Glucagon can at most drive adenylyl cyclase to its maximum rate. If the constitutively active phosphodiesterase destroys cAMP faster than that, cAMP never rises far enough to activate PKA, and the cascade never starts. If cyclase can outpace the drug-activated PDE, there may be a weak, blunted response, but never the normal one.

Contrast this with a signal that skips cAMP entirely. Calcium activates phosphorylase kinase directly through its calmodulin subunit, so a calcium signal (for example, epinephrine acting through IP₃) could still trigger some glycogen breakdown in these cells. In liver, though, the calcium route is smaller than the cAMP route (Worked Problem C).
