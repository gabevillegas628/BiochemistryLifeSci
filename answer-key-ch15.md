# Answer Key: Chapter 15: Fatty Acid Metabolism

---

## Problem 1

**(a) Storing 12 kg of fat as glycogen:**

Energy stored as fat:

$$12{,}000\ \text{g} \times 38\ \text{kJ/g} = 456{,}000\ \text{kJ}$$

Dry glycogen needed to hold the same energy:

$$\frac{456{,}000\ \text{kJ}}{17\ \text{kJ/g}} \approx 26{,}800\ \text{g} \approx 26.8\ \text{kg}$$

Each gram of glycogen carries about 2 g of water, so each gram of stored glycogen weighs about 3 g in the cell:

$$26.8\ \text{kg} \times 3 \approx 80.5\ \text{kg of hydrated glycogen}$$

That replaces 12 kg of fat, so the person would be about $80.5 - 12 \approx \mathbf{68\ kg}$ heavier, roughly doubling the body weight of a lean adult. Per gram, stored fat holds about $38 / (17/3) \approx 6.7$ times the energy of hydrated glycogen, in line with the "roughly 6.75" quoted in The Big Picture.

**(b) Why glycogen is hydrated and triacylglycerol is not:**

Glycogen is a polymer of glucose, and most of its glucose residues still carry free hydroxyl groups. Those hydroxyls form hydrogen bonds with water, so glycogen granules hold a large shell of bound water. Triacylglycerol is three long hydrocarbon chains esterified to glycerol. The ester bonds have no hydrogen-bond donors, and the chains are nonpolar, so triacylglycerol is excluded from water and coalesces into nearly anhydrous droplets (the hydrophobic effect from Chapter 6).

**(c) Why store any glycogen at all:**

Glycogen does things fat can't:

- **It can maintain blood glucose.** Liver glycogen is broken down to glucose and exported (Chapter 14). Even-chain fatty acids can't be converted to net glucose (this chapter), so fat alone can't supply the brain and red blood cells with glucose.
- **It can make ATP without oxygen.** Muscle glycogen feeds anaerobic glycolysis during a sprint. β-Oxidation needs the electron transport chain, and therefore oxygen.
- **It can be mobilized fast.** Glycogen phosphorylase works on many nonreducing ends at once and responds to hormonal and allosteric signals within seconds.

Any one of these is a complete answer.

---

## Problem 2

**(a) General equation for an even-chain saturated fatty acid with *n* carbons:**

- Activation costs 2 ATP equivalents (ATP → AMP + PPᵢ).
- The chain goes through $n/2 - 1$ rounds of β-oxidation. Each round makes 1 $\text{FADH}_2$ (1.5 ATP) and 1 NADH (2.5 ATP), worth 4 ATP.
- The chain produces $n/2$ acetyl-CoA. Each one, oxidized in the TCA cycle, gives 3 NADH, 1 $\text{FADH}_2$ and 1 GTP: $3(2.5) + 1.5 + 1 = 10$ ATP.

$$\text{Net ATP} = 4\left(\frac{n}{2} - 1\right) + 10\left(\frac{n}{2}\right) - 2 = 2n - 4 + 5n - 2 = \mathbf{7n - 6}$$

Check with palmitate ($n = 16$): $7(16) - 6 = 106$ ATP, which matches Chapter 12's figure for free palmitate.

**(b) Stearate (18:0):**

$$7(18) - 6 = \mathbf{120\ ATP}$$

(8 rounds: 8 $\text{FADH}_2$ and 8 NADH = 32 ATP; 9 acetyl-CoA = 90 ATP; minus 2 for activation.)

**(c) Why activation costs two ATP equivalents:**

Acyl-CoA synthetase splits ATP into AMP and $\text{PP}_\text{i}$, and pyrophosphatase immediately hydrolyzes the $\text{PP}_\text{i}$ to 2 $\text{P}_\text{i}$. Two phosphoanhydride bonds are broken, not one. To get back to ATP, the cell has to add two phosphates to AMP, not one to ADP. **Adenylate kinase** does the first step (Chapter 14):

$$\text{AMP} + \text{ATP} \rightarrow 2\ \text{ADP}$$

and both ADP are then rephosphorylated, for example by oxidative phosphorylation. Restoring the original ATP therefore costs the equivalent of two ATP → ADP conversions.

---

## Problem 3

**(a) Oleate vs. stearate:**

Oleate yields **1.5 ATP less** than stearate, so 118.5 ATP. After three normal rounds, oleate's double bond sits at cis-$\Delta^3$, in the wrong position and geometry for acyl-CoA dehydrogenase. **Enoyl-CoA isomerase** moves it to trans-$\Delta^2$, which is exactly the product acyl-CoA dehydrogenase would have made. In that round the acyl-CoA dehydrogenase step (step 1) is skipped, so one $\text{FADH}_2$ is never produced: 1.5 ATP lost.

**(b) The ATP value of an NADPH:**

Fully oxidizing one glucose 6-phosphate through the pentose phosphate pathway yields 12 NADPH, and the cell gives up the 30 to 32 ATP that the same glucose could have produced:

$$\frac{30\text{ to }32\ \text{ATP}}{12\ \text{NADPH}} \approx 2.5\text{ to }2.7\ \text{ATP per NADPH}$$

So an NADPH is worth about 2.5 ATP, the same as an NADH. (A careful student may note that the PPP route starts from glucose 6-phosphate, which has already cost an ATP at hexokinase, so the opportunity cost is 31 to 33 ATP and the exact figure is slightly above 2.5. Using 2.5 is a reasonable round number.)

Any one of these reasons explains why NADPH and NADH should be worth about the same:

- **Same reduction potential (Chapter 9).** NADH and NADPH both have $E^{\circ\prime} = -0.32$ V. They carry the same two electrons as the same hydride, so they carry the same free energy. The only difference is the phosphate on the adenosine ribose, which lets enzymes tell them apart.
- **The cell trades them one for one (this chapter).** The citrate-malate-pyruvate cycle converts one cytosolic NADH into one NADPH: malate dehydrogenase uses NADH to make malate, and malic enzyme hands those electrons to $\text{NADP}^+$.
- **Same electrons, different carrier.** Glycolysis plus the TCA cycle and the fully oxidative PPP strip the same 12 electron pairs from a glucose. Glycolysis and the TCA cycle put 10 of them on $\text{NAD}^+$ and 2 on FAD; the PPP puts all 12 on $\text{NADP}^+$.

**(c) Linoleate vs. stearate:**

Linoleate yields **4.0 ATP less** than stearate, so 116 ATP:

- The $\Delta^9$ double bond is handled like oleate's: the isomerase replaces acyl-CoA dehydrogenase in one round, so one $\text{FADH}_2$ is not made (−1.5 ATP).
- The $\Delta^{12}$ double bond reaches cis-$\Delta^4$. Acyl-CoA dehydrogenase acts normally in that round (its $\text{FADH}_2$ is still made), but 2,4-dienoyl-CoA reductase then spends one NADPH (−2.5 ATP).

$$1.5 + 2.5 = 4.0\ \text{ATP}$$

**(d) Why the two double bonds cost different amounts:**

The first double bond (at an odd-numbered position, $\Delta^9$) costs a cofactor that is simply *not made*. The isomerase turns the existing bond into the trans-$\Delta^2$ intermediate, so the cell skips the FAD-linked oxidation that would have created it. The loss is one $\text{FADH}_2$, worth 1.5 ATP.

The second double bond (at an even-numbered position, $\Delta^{12}$) ends up next to the bond that acyl-CoA dehydrogenase installs, forming a conjugated 2,4-diene that hydratase can't process. The cell has to *spend* a reductant, NADPH, to reduce that diene back to a single trans-$\Delta^3$ bond, which the isomerase then moves to $\Delta^2$. The $\text{FADH}_2$ from that round is still made, but an NADPH worth 2.5 ATP is consumed. Spending an NAD(P)H-level reductant costs more than forgoing an FAD-level one.

---

## Problem 4

**(a) Products of complete β-oxidation of heptadecanoyl-CoA (17 carbons):**

The chain goes through 7 rounds (17 → 15 → 13 → 11 → 9 → 7 → 5 → 3 + 2). The last round splits a 5-carbon acyl-CoA into acetyl-CoA and propionyl-CoA.

- **7 acetyl-CoA**
- **1 propionyl-CoA**
- **7 $\text{FADH}_2$** and **7 NADH** (one of each per round)

Carbon check: $7 \times 2 + 3 = 17$.

**(b) Propionyl-CoA to succinyl-CoA:**

| Step | Enzyme | Cofactors |
|---|---|---|
| Propionyl-CoA → D-methylmalonyl-CoA | Propionyl-CoA carboxylase | Biotin, ATP, $\text{HCO}_3^-$ |
| D-methylmalonyl-CoA → L-methylmalonyl-CoA | Methylmalonyl-CoA epimerase | None |
| L-methylmalonyl-CoA → succinyl-CoA | Methylmalonyl-CoA mutase | Vitamin B12 (adenosylcobalamin) |

The conversion costs **1 ATP** (ATP → ADP + $\text{P}_\text{i}$ at the carboxylase).

**(c) Pernicious anemia:**

Pernicious anemia is an autoimmune disease in which B12 can't be absorbed from the gut. Without B12, methylmalonyl-CoA mutase slows, **methylmalonyl-CoA** accumulates, and some of it is hydrolyzed to **methylmalonic acid (MMA)**. The distinguishing test is **serum (or urine) MMA**. Both B12 and folate deficiency cause the same megaloblastic anemia and both raise homocysteine, but only B12 deficiency raises MMA, because only B12 is needed by the mutase.

**(d) Why the end three carbons can make glucose but acetyl-CoA can't:**

Propionyl-CoA becomes succinyl-CoA, a TCA cycle intermediate. Adding it to the cycle increases the total pool of cycle intermediates (it is anaplerotic). Succinyl-CoA runs forward to malate and oxaloacetate, and that *extra* oxaloacetate can leave for gluconeogenesis (exported as malate, Chapter 10) without depleting the cycle.

Acetyl-CoA can't do this. It enters the cycle by condensing with an oxaloacetate that is already there, and two carbons leave as $\text{CO}_2$ before the cycle regenerates that one oxaloacetate. There is no net gain of oxaloacetate to draw off. And because PDH is irreversible, acetyl-CoA can't be turned back into pyruvate either. So the two carbons of each acetyl-CoA can pay for gluconeogenesis with ATP, but they can't become glucose carbons.

---

## Problem 5

**(a) If the liver expressed succinyl-CoA:3-ketoacid CoA transferase:**

The liver would turn its own acetoacetate straight back into acetoacetyl-CoA and acetyl-CoA, running ketogenesis and ketone body use in the same cell. That is a futile cycle: each turn spends a succinyl-CoA (and the GTP it would have made) and accomplishes nothing, because the liver is making ketone bodies precisely because it can't send its acetyl-CoA through the TCA cycle fast enough (it is short on oxaloacetate). It would also tie up CoA again, undoing one of the benefits of ketogenesis.

The bigger cost is outside the liver. Fewer ketone bodies would be exported, so the brain couldn't shift as much of its fuel use to ketones. The brain would need more glucose, so the liver would have to make more glucose by gluconeogenesis, and in prolonged starvation much of that carbon comes from muscle protein. The body would waste muscle faster. The enzyme's absence in liver is what makes the liver a ketone *exporter*.

**(b) Net ATP from one β-hydroxybutyrate in heart muscle:**

| Step | ATP |
|---|---|
| β-Hydroxybutyrate → acetoacetate (1 NADH) | +2.5 |
| Acetoacetate + succinyl-CoA → acetoacetyl-CoA + succinate (the GTP that succinyl-CoA synthetase would have made is lost) | −1 |
| Acetoacetyl-CoA → 2 acetyl-CoA, oxidized in the TCA cycle (2 × 10) | +20 |
| **Net** | **21.5 ATP** |

The succinate formed in the transfer step still continues around the cycle normally, so the only cost is the one GTP.

**(c) Red blood cells and ketone bodies:**

Red blood cells have no mitochondria. Every step of ketone body use (β-hydroxybutyrate dehydrogenase, the CoA transferase, thiolase and the TCA cycle) is mitochondrial, so red blood cells can't use ketone bodies at all, no matter how long the fast. They rely entirely on glycolysis, turning glucose into lactate.

So the liver's glucose output can never fall to zero, even after the brain has adapted. Red blood cells (and the brain, which still needs glucose for roughly a third of its energy even after weeks) set a floor. Part of the red blood cell demand is recovered through the Cori cycle (Chapter 10): their lactate returns to the liver and is made back into glucose, which recycles the carbon but still costs the liver ATP.

---

## Problem 6

**(a) Blood ketones:**

**Low (hypoketotic).** The hypoglycin A metabolite inactivates the short- and medium-chain acyl-CoA dehydrogenases, so fatty acids are shortened to medium length and then stall, just as in MCAD deficiency. With β-oxidation blocked, the liver can't produce the acetyl-CoA that ketogenesis needs. A child this hypoglycemic should have high ketones, so low ketones are the telling finding.

**(b) The hypoglycemia, and why fasting makes it worse:**

Gluconeogenesis depends on β-oxidation in two ways: β-oxidation supplies the ATP gluconeogenesis consumes, and the acetyl-CoA it produces allosterically activates pyruvate carboxylase (Chapter 10). With β-oxidation blocked, glucose production falls. At the same time, other tissues can't burn fat or ketones and draw harder on blood glucose.

A fed child can coast on dietary glucose and liver glycogen. After many hours without food, glycogen is exhausted, and maintaining blood glucose depends on exactly the processes the toxin has shut down. Malnourished children have small glycogen stores to begin with. This is why skipping the evening meal mattered so much in the litchi outbreaks: the children went to bed with low glycogen and woke into a fast their livers couldn't handle.

**(c) Which inherited disorder it resembles, and the shared urine findings:**

**MCAD deficiency.** Both block β-oxidation at medium chain length and cause fasting hypoketotic hypoglycemia. In urine, both show **dicarboxylic acids** (from ω-oxidation of the backed-up medium-chain fatty acids) and **acylglycines**, such as hexanoylglycine (from medium-chain acyl groups conjugated to glycine).

**(d) Why glucose is the most important treatment:**

- **It fixes the immediate danger.** The brain needs glucose, and severe hypoglycemia causes the seizures and coma.
- **It bypasses the block.** Glucose is a fuel the body can use without β-oxidation.
- **It shuts down the supply of fat to the blocked pathway.** Giving glucose raises insulin, and insulin stops lipolysis in adipose tissue, so fewer fatty acids flood into a pathway that can't process them.

The enzyme inhibition is irreversible, so nothing can switch the enzymes back on. Treatment means supporting the child with glucose until new enzyme is made.

---

## Problem 7

**(a) Glucose carbons lost, and the fate of glucose C1:**

**Glucose C3 and C4 can never reach palmitate.** Aldolase splits fructose 1,6-bisphosphate between C3 and C4. After triose phosphate isomerase converts DHAP to glyceraldehyde 3-phosphate, glucose C3 and C4 both end up as C1 (the aldehyde carbon) of glyceraldehyde 3-phosphate, which becomes C1 (the carboxyl carbon) of pyruvate. PDH releases pyruvate C1 as $\text{CO}_2$.

The full carbon map:

| Glucose carbon | Pyruvate carbon | Acetyl-CoA | In palmitate |
|---|---|---|---|
| C3, C4 | C1 (carboxyl) | Lost as $\text{CO}_2$ at PDH | Never |
| C2, C5 | C2 (carbonyl) | Carbonyl carbon | Odd-numbered carbons (C1, C3, ... C15) |
| C1, C6 | C3 (methyl) | Methyl carbon | Even-numbered carbons (C2, C4, ... C16) |

**Tracing glucose C1:**

1. **Glycolysis (cytosol).** Glucose C1 → C1 of fructose 1,6-bisphosphate → C1 of DHAP (the phosphorylated carbon) → triose phosphate isomerase → C3 of glyceraldehyde 3-phosphate → C3 (methyl) of pyruvate.
2. **Into the mitochondrion.** Pyruvate enters the matrix on the mitochondrial pyruvate carrier.
3. **PDH (matrix).** The methyl carbon of pyruvate becomes the methyl carbon of acetyl-CoA.
4. **Citrate synthase (matrix).** Acetyl-CoA condenses with oxaloacetate to form citrate.
5. **Citrate carrier.** Citrate leaves the mitochondrion.
6. **ATP-citrate lyase (cytosol).** Citrate is split back into oxaloacetate and the same acetyl-CoA, so the label is again the acetyl methyl carbon.
7. **Acetyl-CoA carboxylase.** The methyl carbon becomes the CH₂ of malonyl-CoA. (The carbon ACC adds is a different one, and it comes back off as $\text{CO}_2$ at condensation.)
8. **Fatty acid synthase.** Malonyl-ACP condenses with the growing chain. Its CH₂ becomes the α carbon (C2) of the new chain, and as later rounds add carbons at the thioester end, it ends up at an even-numbered position. If glucose C1 entered in the primer acetyl-CoA instead, it becomes C16, the methyl end.

**(b) Cost of making palmitate from 8 acetyl-CoA, including export:**

Synthesis in the cytosol:

$$8\ \text{acetyl-CoA} + 7\ \text{ATP} + 14\ \text{NADPH} \rightarrow \text{palmitate} + \ldots$$

- **7 ATP** at ACC: 7 of the 8 acetyl-CoA become malonyl-CoA. The eighth is the primer and isn't carboxylated.
- **14 NADPH:** 7 rounds × 2 NADPH per round.

Export of 8 acetyl groups:

- **8 ATP** at ATP-citrate lyase.
- **8 ATP** at pyruvate carboxylase, regenerating the oxaloacetate in the matrix after malic enzyme has turned it into pyruvate.

**Total: 7 + 8 + 8 = 23 ATP and 14 NADPH.**

**(c) NADPH from the pentose phosphate pathway:**

Malic enzyme supplies 8 NADPH (one per acetyl group exported), so $14 - 8 = \mathbf{6\ NADPH}$ must come from the pentose phosphate pathway.

**(d) Net equation for glucose → palmitic acid:**

Bookkeeping for one palmitate:

| Step | Glucose | $\text{CO}_2$ | ATP | NADH | NADPH |
|---|---|---|---|---|---|
| Glycolysis (4 glucose → 8 pyruvate) | −4 | | +8 | +8 (cytosol) | |
| PDH (8 pyruvate → 8 acetyl-CoA) | | +8 | | +8 (matrix) | |
| ATP-citrate lyase × 8 | | | −8 | | |
| Cytosolic malate dehydrogenase × 8 | | | | −8 | |
| Malic enzyme × 8 | | +8 | | | +8 |
| Pyruvate carboxylase × 8 | | −8 | −8 | | |
| ACC × 7, then condensation × 7 | | 0 | −7 | | |
| FAS reductions | | | | | −14 |
| PPP for 6 NADPH (½ glucose 6-phosphate) | −0.5 | +3 | −0.5 (hexokinase) | | +6 |
| **Subtotal** | **−4.5** | **+11** | **−15.5** | **+8 (matrix)** | **0** |

Notice that the 8 cytosolic NADH from glycolysis are exactly what the 8 malate dehydrogenase steps need, and the NADPH balances to zero.

The 8 matrix NADH from PDH are reoxidized by the electron transport chain, using 4 $\text{O}_2$. At a P/O ratio of about 2, they make about 16 ATP. Net ATP:

$$-15.5 + 16 = +0.5\ \text{ATP} \approx 0$$

ATP and NADH essentially cancel, leaving:

$$4.5\ \text{C}_6\text{H}_{12}\text{O}_6 + 4\ \text{O}_2 \rightarrow \text{C}_{16}\text{H}_{32}\text{O}_2 + 11\ \text{CO}_2 + 11\ \text{H}_2\text{O}$$

or, in whole numbers:

$$9\ \text{C}_6\text{H}_{12}\text{O}_6 + 8\ \text{O}_2 \rightarrow 2\ \text{C}_{16}\text{H}_{32}\text{O}_2 + 22\ \text{CO}_2 + 22\ \text{H}_2\text{O}$$

Atom check: 54 C, 108 H and 70 O on each side.

*Instructor note:* with the more precise P/O of 2.5 for NADH, the 8 matrix NADH make 20 ATP, and the conversion nets about +4.5 ATP per palmitate. Compare energy content: 4.5 glucose is worth about $4.5 \times 32 = 144$ ATP, and the palmitate it becomes is worth about 106 ATP. Storing carbohydrate as fat costs roughly a quarter of its energy.

**(e) Respiratory quotient:**

$$\text{RQ} = \frac{22\ \text{CO}_2}{8\ \text{O}_2} = \mathbf{2.75}$$

Glucose is oxygen-rich (one O per carbon) and fat is oxygen-poor. Converting one into the other releases $\text{CO}_2$ that carries away oxygen the glucose already contained, while using very little $\text{O}_2$. So lipogenesis produces far more $\text{CO}_2$ than it consumes $\text{O}_2$.

Whole-body RQ is a weighted average of everything the body is doing. Oxidizing glucose alone can never push it above 1.0. But in a person who is eating far more carbohydrate than they burn, a large share of that carbohydrate is being converted to fat, and that process has an RQ of 2.75, which pulls the average above 1.0. An RQ above 1.0 is therefore a sign of net fat synthesis. (Clinically, this is one reason heavy carbohydrate overfeeding can be a problem for patients with poor lung function: it raises the $\text{CO}_2$ they have to breathe out.)

**(f) Inhibiting ATP-citrate lyase:**

- **Cytosolic malonyl-CoA falls.** Citrate can still leave the mitochondrion, but it can't be split, so cytosolic acetyl-CoA, the substrate for ACC, falls.
- **Fatty acid synthesis falls**, because there is little acetyl-CoA or malonyl-CoA to build with.
- **Fatty acid oxidation rises.** With malonyl-CoA low, CAT I is no longer inhibited, so fatty acids can enter the mitochondria and be oxidized.

(This is a real drug strategy. Bempedoic acid, an ATP-citrate lyase inhibitor, is used to lower LDL cholesterol, because cholesterol synthesis also draws on cytosolic acetyl-CoA.)

---

## Problem 8

**(a) Ketoacidosis with near-normal glucose:**

The SGLT2 inhibitor keeps blood glucose down by spilling glucose into the urine, whatever is happening metabolically. Ketogenesis isn't driven by blood glucose. It is driven by the balance of insulin and glucagon. This patient has every reason for low insulin and high glucagon: two days without food, a reduced insulin dose, and the stress hormones of surgery. His liver is in full fasting mode, oxidizing fatty acids and making ketone bodies, while the drug hides the hyperglycemia that would usually raise the alarm.

**(b) How lower insulin increases ketogenesis:**

Any two of these steps:

1. **Adipose lipolysis.** Insulin normally activates the phosphodiesterase that breaks down cAMP. With less insulin, cAMP stays high, PKA keeps perilipin and hormone-sensitive lipase phosphorylated, and more fatty acids reach the liver.
2. **ACC, malonyl-CoA and CAT I.** Insulin normally activates ACC (by inhibiting AMPK and stimulating PP2A), keeping malonyl-CoA high enough to restrain CAT I. With less insulin, malonyl-CoA falls, CAT I opens, and the fatty acids reaching the liver are oxidized.
3. **Oxaloacetate.** With low insulin and higher glucagon, gluconeogenesis draws oxaloacetate away, and the NADH from β-oxidation pushes the rest to malate, so acetyl-CoA is diverted into ketone bodies.
4. **The feedback brake.** Normally, rising ketones prompt a little insulin release that slows lipolysis. That brake is weakened when insulin is low.

**(c) Why type 2 diabetes usually protects against DKA, and why this patient lost that protection:**

Suppressing lipolysis takes far less insulin than moving glucose into muscle. A typical type 2 patient makes enough insulin to keep lipolysis, and therefore ketogenesis, in check, even if not enough to control blood glucose.

This patient's insulin fell below that threshold. His insulin dose was cut, he had fasted for two days, surgery raised his stress hormones, and the SGLT2 inhibitor lowered his blood glucose and with it his insulin secretion and requirement. With insulin that low, lipolysis and ketogenesis are no longer restrained.

**(d) Why the urine dipstick underestimates his ketones:**

The dipstick's nitroprusside reaction detects acetoacetate (and acetone) but not β-hydroxybutyrate. In ketoacidosis, the liver's high NADH/NAD⁺ ratio pushes most ketone bodies into the β-hydroxybutyrate form, so most of his ketones are invisible to the dipstick. His serum β-hydroxybutyrate of 6.5 mM is the accurate measure. This is the same pitfall as in Worked Problem B(c), and it is why DKA is followed with blood β-hydroxybutyrate rather than urine dipsticks.
