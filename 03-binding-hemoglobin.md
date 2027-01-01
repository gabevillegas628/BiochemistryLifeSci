# Chapter 3: Molecular Binding and Hemoglobin

![Chapter 3 banner: Molecular binding](Assets/Ch03/7297-cf4e12.png)

---

## Opener Questions

Keep these scenarios in your mind as you read through the chapter and see if you can start piecing together what's going on.

1. Oxygen is not very soluble in water. At body temperature and the partial pressure of oxygen in the lungs, roughly 3 mL of $\text{O}_2$ dissolves per liter of plasma. The body requires about 250 mL of $\text{O}_2$ *per minute* at rest and several times that during exercise. Hemoglobin fills in the gap. **What property of a binding protein would allow it to carry far more oxygen than simple dissolution? And what would limit how much more it could carry**?
2. Carbon monoxide binds hemoglobin approximately 240 times more tightly than oxygen does. A patient with carbon monoxide poisoning reads 98% on a standard pulse oximeter, yet is dying from oxygen deprivation. How is this possible? What does "oxygen saturation" actually measure in this context, and **why does standard monitoring fail**?

---

## The Big Picture

Chapters 1 and 2 established two things.

- First, thermodynamics governs what is possible, remember a process proceeds when $\Delta G < 0$, since $\Delta G=-T\Delta S_{univ}$, a negative change in free energy necessarily means a positive change in total entropy.
- Second, structure determines function: a protein's amino acid sequence determines its three-dimensional shape, and its shape determines what it can do.

This chapter is about the next step: **how shape becomes action**. Proteins do not function in isolation. They bind things. An enzyme binds a substrate. A receptor binds a hormone. A transporter binds an ion. A structural protein binds other structural proteins, *et cetera*. The function of any protein is, at its most basic, a description of what it binds, how tightly it does so, and under what conditions the binding occurs. Proteins that chemically transform the molecules they bind (known as **substrates**) by acting as biological catalysts are called **enzymes** and are the topic of the next chapter.

Molecular binding is not a vague concept about proteins "recognizing" each other. It is quantitative, thermodynamic, and predictable. There is a number, the **dissociation constant** ($K_\text{d}$), that precisely describes how tightly a protein holds its ligand. There are curves that describe how binding changes with ligand concentration. And there is a phenomenon, **allostery**, in which binding at one site changes binding strength or affinity at a distant site, allowing proteins to integrate information from multiple sources. Not bad for a simple string of amino acids.

We'll see how all of this can be accomplished by looking at hemoglobin, not only because it's obviously hugely important to life, but because it illustrates very clearly all of the concepts outlined above. Unfortunately for you, by the end of this chapter, you will find hemoglobin and molecular binding as interesting as I do (hopefully), which means that you might find yourself compelled to share how cool it is at your next social gathering. From first-hand experience, however, I must advise against this and instead insist you just share it with me on your exam.

---

## The Chemistry of Binding

### The Equilibrium View

Binding between a protein and its ligand is a **reversible**, *usually* non-covalent interaction. Interestingly enough, the actual binding event we'll spend most of this chapter examining in excruciating detail IS covalent (coordinate-covalent, to be specific), *but* it's still classified as molecular binding because the $\text{O}_2$ that comes off is the exact same $\text{O}_2$ that went on. It binds to hemoglobin, and later the same two molecules are released unchanged.

<figure>
<img src="Assets/Ch03/7287-51e523.png" alt="">
<figcaption><strong>Figure 3.1.</strong> A protein binding a ligand</figcaption>
</figure>

The general reaction for protein binding, however, is depicted in Fig 3.1 and given by:

$$\text{P} + \text{L} \xrightleftharpoons[k_{\text{off}}]{k_{\text{on}}} \text{PL}$$

where P is the free protein, L is the free **ligand** (the thing being bound), and PL is the protein-ligand complex, what you get when the protein binds the ligand. Like any reversible reaction, this reaches an equilibrium. Remember, equilibrium simply means the rates of the forward and reverse reactions are equal. The rate of the forward reaction is given by $V_\text{F}=k_\text{on}[\text{P}][\text{L}]$ and the reverse rate is given by $V_\text{R}=k_\text{off}[\text{PL}]$. If we set these equal to each other:

$$k_\text{on}[\text{P}][\text{L}] = k_\text{off}[\text{PL}]$$

then rearrange to solve for $\frac{k_\text{on}}{k_\text{off}}$, we get the equilibrium constant for this associative event. This equilibrium constant we refer to as the **association constant** $K_\text{a}$. Just to make your life more difficult, this is easy to confuse with the *acid dissociation constant* $K_\text{a}$ from Chapter 1, so it's always important to keep in mind the *context* of what's being discussed.

$$K_\text{a} = \frac{[\text{PL}]}{[\text{P}][\text{L}]}=\frac{k_\text{on}}{k_\text{off}}$$

Conversely, flipping the binding equation and thus taking the inverse of everything we've done so far, what we have is the process, NOT of association, but of dissociation, with a new equilibrium value $K_\text{d}$, the dissociation constant:

$$K_\text{d} = \frac{1}{K_\text{a}} = \frac{[\text{P}][\text{L}]}{[\text{PL}]} = \frac{k_\text{off}}{k_\text{on}}$$

Notice that the units of $K_\text{d}$ are molar ($\text{M}$), much more intuitive than the $\text{M}^{-1}$ given by $K_\text{a}$. What does the concentration given by $K_\text{d}$ mean then? If we set $[\text{L}]=K_\text{d}$, the equation above becomes:

$$K_\text{d} = \frac{[\text{P}]K_\text{d}}{[\text{PL}]} \therefore [\text{P}]=[\text{PL}]$$

In other words, if $[\text{L}]=K_\text{d}$, then the amount of free protein and the amount of protein in a PL complex are the same. The protein is 50% **saturated**, half of it is bound, half of it is unbound. This is the usefulness of $K_\text{d}$, it shows you how much $[\text{L}]$ is needed to half-saturate the protein. The smaller the value, the less ligand you need to saturate the protein, and so *the stronger the binding.* Indeed, ligands with small $K_\text{d}$ for a given protein are **strong binders** and vice versa. For example, one of the strongest binding events is between biotin and streptavidin, with a $K_\text{d} = 1\times10^{-8}\ \mu\text{M}$. Compare this to a typical antibody/antigen binding event, for example the D1.3 antibody we saw in Chapter 2, which has a $K_\text{d} = 0.02\ \mu\text{M}$. Notice the biotin/streptavidin interaction is about 2 *million* times stronger than the antibody interaction.

We can also think of the dissociation constant in terms of on and off rates since $K_\text{d} = \frac{k_\text{off}}{k_\text{on}}$. $K_\text{d}$ is really a tug of war between how fast the ligand lets go and how fast it grabs on. The limiting factor here is how often the ligand can grab on since, obviously, the protein and ligand need to physically bump into each other first and they can't do that any faster than they can diffuse through the medium. This is the **rate limiting speed of diffusion**. Letting go has no such limit, it can be as slow as it wants. So when something binds *very* tightly (small $K_\text{d}$), it mostly means that $k_\text{off}$ is simply very small. In other words, **tight binding usually means slow release.** We'll take a closer look at the mathematics of saturation below.

### Fractional Saturation and the Binding Curve

Rather than asking "is the protein bound or not," a more useful question is: at a given ligand concentration $[\text{L}]$, what fraction of protein molecules are occupied?

Define the fractional saturation $\theta$ as the fraction of binding sites occupied:

$$\theta = \frac{\text{Sites Occupied}}{\text{Total number of sites}} = \frac{[\text{PL}]}{[\text{P}] + [\text{PL}]}$$

While this is objectively true, it's not very useful. How do we measure $[\text{PL}]$? If we could, the job would be done. Since this section in the textbook exists, clearly that's not always an option. Let's see if we can get rid of things we *can't* measure and replace them with things we *can*. Take the $K_\text{a}$ definition above:

$$K_\text{a} = \frac{[\text{PL}]}{[\text{P}][\text{L}]}$$

and solve instead for $[\text{PL}]$, which gives us the following:

$$[\text{PL}] = K_\text{a}[\text{P}][\text{L}]$$

Substituting this definition of $[\text{PL}]$ into the equation for $\theta$ gives:

$$\theta = \frac{K_\text{a}[\text{P}][\text{L}]}{[\text{P}] + (K_\text{a}[\text{P}][\text{L}])}$$

That looks gnarly, but if we factor out $K_\text{a}[\text{P}]$ from the top and bottom, we get this:

$$\theta = \frac{\cancel{K_\text{a}[\text{P}]}([\text{L}])}{\cancel{K_\text{a}[\text{P}]}(\frac{1}{K_\text{a}} + [\text{L}])}$$

Which leaves something much simpler:

$$\theta = \frac{[\text{L}]}{\frac{1}{K_\text{a}}+[\text{L}]}$$

Now remember that $K_\text{d} = \frac{1}{K_\text{a}}$, which leaves us, mercifully, with a very simple equation:

$$\theta = \frac{[\text{L}]}{K_\text{d}+[\text{L}]}$$

<figure class="fig-left">
<img src="Assets/Ch03/desmos-graph-8-c58807.png" alt="" width="380">
<figcaption><strong>Figure 3.2.</strong> Generic fractional saturation curve</figcaption>
</figure>

This is a hyperbola (Fig 3.2). When $[\text{L}] = K_\text{d}$, $\theta = 0.5$: half the sites are occupied, like we identified above, but now we have a mathematical model to see how much of the protein is bound at *any* $[\text{L}]$. An important thing to keep in mind is that the $[\text{L}]$ we're working with here is based on the equilibrium constant $K_\text{a}$, so the $[\text{L}]$ we see in the fractional saturation equation is the free ligand concentration *at equilibrium* and **not** the amount of ligand added to the system. That requires a bit of extra math that is the subject of one of the problem set questions.

Additionally, notice that the saturation curve is steep at low $[\text{L}]$ and flat at high $[\text{L}]$. Around $[\text{L}]=K_\text{d}$ the curve is pseudo-linear allowing saturation to vary with changing ligand concentrations. It's not a coincidence, then, that proteins whose job is to *respond* to changes in ligand concentration tend to have a $K_\text{d}$ close to the concentration of that ligand in the body. If the $K_\text{d}$ is way lower, the protein is basically always full. If it's way higher, the protein is basically always empty. Either way, it can't react when something changes. Not every protein has this job, though. Streptavidin just grabs biotin and doesn't let go.

For oxygen delivery, the relevant question is: how much does saturation change between lung partial pressures (where the protein should load) and tissue partial pressures (where the protein should unload)? The answer depends entirely on the shape of the binding curve and where the $K_\text{d}$ sits relative to those physiological pressures.

---

## Oxygen as a Binding Problem

### Why the Body Needs a Carrier

Oxygen is nonpolar and has limited solubility in water. At 37°C and the partial pressure of $\text{O}_2$ in the lungs (about 100 mmHg or torr), only about 3 mL of $\text{O}_2$ dissolves per liter of plasma, which is mostly water. The resting body consumes roughly 250 mL $\text{O}_2$ per minute. If oxygen had to travel purely in solution, cardiac output would need to be over 80 liters *per minute*, roughly 16 times the actual resting value of 5 L/min. An average human has a total of about 5 L of blood, so 80 L/min would be cycling your entire blood supply at breakneck speed, 16 times per minute.

Hemoglobin solves the solubility problem by concentrating oxygen in red blood cells. A red blood cell has no nucleus, no mitochondria, and functionally is little more than a phospholipid bilayer membrane stuffed to the brim with hemoglobin molecules. Each hemoglobin molecule can bind four oxygen molecules, one molecule on each of its constituent subunits (remember, hemoglobin is an $\alpha_2\beta_2$ heterotetramer). Each red blood cell contains approximately 280 **million** hemoglobin molecules, making the oxygen-carrying capacity of blood with hemoglobin about 200 mL $\text{O}_2$ per liter, roughly 65 times the dissolved capacity.

### The Physiological Requirement

For hemoglobin to function as an oxygen transporter, it needs to satisfy two competing demands that a simple, fixed-affinity protein cannot simultaneously meet:

1. **Load efficiently in the lungs.** At the partial pressure of $\text{O}_2$ in the pulmonary alveoli (roughly 100 torr), hemoglobin should be nearly fully saturated.
2. **Unload efficiently in the tissues.** At the partial pressure of $\text{O}_2$ in peripheral tissues (roughly 20 to 40 mmHg), hemoglobin should release a substantial fraction of its oxygen.

A protein with a hyperbolic binding curve and a $K_\text{d}$ tuned to one of these pressures will necessarily fail at the other. If the $K_\text{d}$ is set to achieve high saturation at 100 mmHg, the curve is so flat in the tissue range that very little oxygen is released. If the $K_\text{d}$ is shifted to improve unloading at 20 to 40 mmHg, the protein is never fully loaded at 100 mmHg.

So what's the best a hyperbolic protein could possibly do? Let's use the fractional saturation equation we came up with above but adapt it. First, since oxygen is a gas, we'll measure it by its partial pressure ($p\text{O}_2$) instead of its concentration. That means $K_\text{d}$ becomes a pressure too, called $P_{50}$: the $p\text{O}_2$ at which half the sites are full. The fractional saturation equation is otherwise the same:

$$\theta = \frac{p\text{O}_2}{P_{50} + p\text{O}_2}$$

The amount of oxygen delivered is the saturation in the lungs (100 torr) minus the saturation in hard-working tissue (20 torr):

$$\text{Delivery} = \theta_{100} - \theta_{20} = \frac{100}{P_{50} + 100} - \frac{20}{P_{50} + 20}$$

We get to pick any $P_{50}$ we want, so let's pick the one that delivers the most oxygen. To find the maximum, take the derivative with respect to $P_{50}$ and set it equal to 0:

$$\frac{d(\text{Delivery})}{dP_{50}} = -\frac{100}{(P_{50} + 100)^2} + \frac{20}{(P_{50} + 20)^2} = 0$$

Move one term to the other side:

$$\frac{100}{(P_{50} + 100)^2} = \frac{20}{(P_{50} + 20)^2}$$

Take the square root of both sides and cross-multiply:

$$\sqrt{100}\,(P_{50} + 20) = \sqrt{20}\,(P_{50} + 100)$$

Solving for $P_{50}$ gives:

$$P_{50} = \sqrt{100 \times 20} \approx 44.7 \text{ torr}$$

Plug that back in to see how our hypothetical oxygen binder does:

$$\text{Delivery} = \frac{100}{44.7 + 100} - \frac{20}{44.7 + 20} = 0.69 - 0.31 = 0.38$$

Here's how that compares to the real proteins:

| Protein | $P_{50}$ (torr) | Lungs (100 torr) | Working tissue (20 torr) | Delivered |
|---|---|---|---|---|
| Myoglobin | 2.5 | 98% | 89% | 9% |
| Our hypothetical protein | 44.7 | 69% | 31% | **38%** |
| Hemoglobin | 26 | 98% | 32% | **65%** |

<figure class="fig-left">
<img src="Assets/Ch03/7298-37d1f6.png" alt="" width="380">
<figcaption><strong>Figure 3.3.</strong> Oxygen binding curves for Myglobin (red), Hemoglobin (green) and a hypothetical non-cooperative protein (blue).</figcaption>
</figure>

Even the best possible hyperbolic protein leaves the lungs only 69% full *and* comes back still 31% full. Hemoglobin delivers 65%, and no choice of $P_{50}$ will get a hyperbola anywhere near that which means we can't optimize our way out of this, we need to change the nature of the binding itself.

The solution, which evolution arrived at in hemoglobin, is **cooperativity**: a binding curve that is not hyperbolic but sigmoidal (S-shaped), with a steep rise in the physiological range (Fig 3.3). Myoglobin (which *is* hyperbolic), is the simpler oxygen-binding protein in muscle and shows what a protein can do without cooperativity, and why that is insufficient for systemic oxygen delivery.

---

## Myoglobin: The Simple Case

### Structure and the Heme Group

<figure class="fig-right">
<img src="Assets/Ch03/7300-c57b64.png" alt="" width="380">
<figcaption><strong>Figure 3.4.</strong> Structure of myoglobin. Helices shown in pink (A-F) Heme shown in green, loops shown in teal. PDB: 1AQN</figcaption>
</figure>

Myoglobin is a monomeric protein of 153 amino acids. It is a single polypeptide chain folded into a compact globular structure made almost entirely of alpha helices. This all-helical architecture is called the **globin fold**, and it is found, with variation, in hemoglobin's subunits as well as we'll see.

Buried inside myoglobin, tucked into a hydrophobic pocket formed by two helices, is the **heme group**. Heme is a porphyrin ring: four pyrrole rings (five-membered nitrogen-containing aromatic rings) connected by methine bridges (single-carbon links) in a flat, cyclic arrangement, with a central iron atom (Fig 3.5). In myoglobin and hemoglobin, the iron is in the ferrous state ($\text{Fe}^{2+}$). Iron can form up to six coordinate-covalent bonds, bonds where one atom donates both electrons to the shared pair: four of these bonds are occupied by the nitrogen atoms of the porphyrin rings, one by a histidine residue from the protein (the **proximal histidine**), and the sixth is the binding site for oxygen.

<figure class="fig-left">
<img src="Assets/Ch03/7314-7be1d1.svg" alt="" width="240">
<figcaption><strong>Figure 3.5.</strong> The chemical structure of Heme B (Protoporphyrin IX).</figcaption>
</figure>

Something very interesting but also wholly irrelevant to myoglobin occurrs when $\text{O}_2$ binds to the sixth coordinate-covalent site of the heme iron atom (this is what we in the biz call a setup since it will become incredibly relevant when we look at hemoglobin in greater detail). Because of oxygen's electronegativity, when it binds the heme the iron is effectively oxidized from  $\text{Fe}^{2+}$ to $\text{Fe}^{3+}$. This shrinks the ionic radius of the iron atom, allowing it to more comfortably fit inside the plane of the heme (Fig 3.6). The movement is small, less than 1 Angstrom, but that pull on the proximal His moves the F Hexlis to which it belongs. Hemoglobin follows the same pattern and this movement of the F Helix will have crucial implicataions there.

<figure class="fig-right">
<img src="Assets/Ch03/7316-30044e.png" alt="" width="380">
<figcaption><strong>Figure 3.6.</strong></figcaption>
</figure>

On the other side of the heme, a second histidine residue (the **distal histidine**) is far enough away that it can't form a coordinate bond with the iron directly *but does* sits close enough to interact with oxygen once it binds. The distal histidine forms a hydrogen bond with bound $\text{O}_2$, stabilizing it in the binding pocket. This hydrogen bond serves two protective functions. First, it discriminates against carbon monoxide: CO binds free iron with roughly 25,000 times the affinity of $\text{O}_2$, but in the protein, the distal histidine interferes sterically with CO's preferred linear orientation, reducing CO's relative affinity at the heme to *"only"* about 25 to 50 times that of $\text{O}_2$ in myoglobin. Even with this geometric trick, CO still out-competes oxygen significantly, which is why CO poisoning is so dangerous. Second, the hydrogen bond helps prevent the spontaneous release of superoxide. As noted above, bound $\text{O}_2$ has partial $\text{Fe}^{3+}$–$\text{O}_2^{\bullet -}$ (superoxide, a reactive oxygen radical formed when oxygen gains an extra electron) character. If the superoxide were to dissociate and leave, the iron would be left as $\text{Fe}^{3+}$: methemoglobin, incapable of binding oxygen. The distal histidine stabilizes the iron-oxygen complex and suppresses this reaction, keeping the iron in a form that can release $\text{O}_2$ rather than $\text{O}_2^{\bullet -}$.

The iron must remain ferrous ($\text{Fe}^{2+}$) to bind oxygen. If iron is oxidized to ferric ($\text{Fe}^{3+}$), it cannot bind $\text{O}_2$. This oxidized form is **methemoglobin** (metHb). Red blood cells contain an enzyme, methemoglobin reductase, that continuously reduces any metHb back to functional hemoglobin. Certain drugs and toxins can overwhelm this system, leading to methemoglobinemia: hemoglobin is present, but cannot carry oxygen.

### The Myoglobin Binding Curve

Myoglobin has one heme group and one oxygen binding site. Its behavior follows the simple hyperbolic equation derived above:

$$\theta = \frac{p\text{O}_2}{P_{50} + p\text{O}_2}$$

where $P_{50}$ is the partial pressure at which half the myoglobin is saturated (the oxygen analog of $K_d$). For myoglobin, $P_{50} \approx 2$ to 3 mmHg.

This is an extremely low $P_{50}$: myoglobin has very high affinity for oxygen. At the partial pressure in lung capillaries (100 mmHg), myoglobin is essentially fully saturated (>97%). At the partial pressure in resting muscle (20 to 40 mmHg), myoglobin is still over 85% saturated. At the partial pressure in exercising muscle (which can fall below 5 mmHg), myoglobin begins to release its oxygen.

This tells you what myoglobin is for: it is an oxygen reservoir in muscle, not a systemic transporter. It loads oxygen from the blood in muscle capillaries and releases it to mitochondria when local $\text{O}_2$ tension falls very low during intense activity and so $p\text{O}_2$ drops below 8-9 mmHg. It is not designed to load at one location and unload at another on a systemic scale; it sits in place and buffers local oxygen supply. Myoglobin's high affinity and hyperbolic curve are exactly right for this role.

### Why Myoglobin Cannot Deliver Oxygen Systemically

If we imagine replacing hemoglobin with myoglobin as the blood oxygen carrier, the failure is clear from the binding curve.

At lung $p\text{O}_2$ (100 mmHg): myoglobin is ~97% saturated. Good: it loads.

At resting tissue $p\text{O}_2$ (30 mmHg): myoglobin is still ~91% saturated. Terrible: it does not unload.

The total oxygen delivered would be $97\% - 91\% = 6\%$ of carrying capacity per pass through the circulation. This is physiologically inadequate (worse than simple dissolution in plasma). A systemic oxygen transporter needs to unload a large fraction of its cargo in the tissue range. Myoglobin's curve is too flat there.

What is needed is a protein that is hypersensitive to $p\text{O}_2$ changes in the range between 20 and 100 mmHg: loading steeply in the lungs and unloading steeply in the tissues. This requires a binding curve with a different shape than a hyperbola. It requires cooperativity.

---

## Hemoglobin: Cooperativity Changes the Shape of the Curve

### The Sigmoidal Curve

Hemoglobin's oxygen binding curve is sigmoidal (S-shaped) rather than hyperbolic. It has a steep rise in the physiological range and a plateaus at high and low $p\text{O}_2$ values.

Compare the two proteins at physiological pressures:

| Location | $p\text{O}_2$ (mmHg) | Myoglobin ($\theta$) | Hemoglobin ($\theta$) |
|---|---|---|---|
| Lungs | 100 | ~97% | ~98% |
| Resting tissue | 30 | ~91% | ~65% |
| Exercising tissue | 10 | ~77% | ~27% |

The difference in unloading is dramatic. Hemoglobin delivers roughly 30 to 70% of its oxygen cargo per pass through resting or exercising tissues. Myoglobin would deliver less than 10% under the same conditions. The sigmoidal shape  is what makes systemic oxygen delivery work, though how specifically the sigmoidal shape and how to model it mathematically we'll examine, like right now actually.

### The Hill Equation

How did we arrive at the numbers above? Consider a variation of the hypothetical protein/ligand system we examined in the previous section.

$$\text{P} + n\text{L} \underset{k_{\text{off}}}{\overset{k_{\text{on}}}{\rightleftharpoons}} \text{PL}_n$$

For Hemoglobin $n=4$ since each subunit of the $\alpha_2\beta_2$ hetertetramer contains an oxygen-binding Heme prosthetic group.

This of course presumes the reaction is all-or-nothing: nothing happens until all $n$ ligands bind simultaneously. Real hemoglobin can be bound to anywhere between 0 and 4 oxygens, so $n$ will never truly equal 4 in practice. If we proceed with this oversimplification anyway, the $\theta$ derivation from the previous section carries through with $[\text{L}]^n$ replacing $[\text{L}]$ (the full derivation is left as an exercise):

$$\theta = \frac{(p\text{O}_2)^n}{K_d + (p\text{O}_2)^n}$$

Now, $P_{50}$ is defined as the $p\text{O}_2$ at which $\theta = 0.5$. Substituting:

$$0.5 = \frac{P_{50}^n}{K_d + P_{50}^n} \implies K_d = P_{50}^n$$

So $K_d$ in the cooperative case equals $P_{50}^n$, not $P_{50}$. Substituting this back gives the **Hill equation**:

$$\theta = \frac{p\text{O}_2^n}{p\text{O}_2^n + P_{50}^n}$$

The $P_{50}^n$ in the denominator is not a separate assumption; it is what the equilibrium constant becomes when expressed in terms of the half-saturation point for a reaction involving $n$ ligands simultaneously. Both terms are raised to the same power $n$ as a direct consequence of the algebra.

When $n = 1$, this reduces to the hyperbolic equation. When $n > 1$, the curve is sigmoidal: it rises more steeply and the transition between low and high saturation is more abrupt. The Hill coefficient $n$ measures the **degree of cooperativity**.

For hemoglobin, the measured Hill coefficient is approximately 2.8 to 3.0. The theoretical maximum for a four-site protein with perfect cooperativity would be $n = 4$. For myoglobin (no cooperativity), $n = 1$. The value of 2.8 means hemoglobin's cooperativity is substantial but not perfect: the four sites behave as though roughly three of them are strongly coupled.

What $n > 1$ means physically is that binding of one oxygen molecule increases the $\text{O}_2$ affinity of the remaining sites. The protein is not a set of four independent, identical binding sites. They communicate.

---

## The Structural Basis of Cooperativity: T-State and R-State

### Two Conformations

Hemoglobin is a heterotetramer: two alpha chains and two beta chains, assembled as an $\alpha_2\beta_2$ complex. Each subunit has a globin fold, a heme group, and a single oxygen binding site. The four subunits are held together by a combination of hydrophobic interactions, hydrogen bonds, and ionic interactions at their interfaces.

Hemoglobin exists in two principal conformations, and the equilibrium between them is the molecular basis of cooperativity.

<figure>
<img src="Assets/Ch03/7315-690948.webp" alt="">
<figcaption><strong>Figure 3.5.</strong> Hemoglobin changes shape when it binds oxygen. (A) Deoxyhemoglobin in the T state (PDB: 2DN2). (B) Oxyhemoglobin in the R state (PDB: 2DN1). One αβ dimer rotates about 15° relative to the other, which brings the two β chains closer together and nearly closes the central pore. Note: The 2DN1 file contains only one αβ dimer, so the full tetramer was generated using the crystal's two-fold symmetry. Structures: Park et al., https://doi.org/10.1016/j.jmb.2006.05.036 (2006).</figcaption>
</figure>

The **T-state** (tense state) is the low-affinity conformation. It is the conformation of deoxyhemoglobin. In the T-state, the four subunits are held together by a network of salt bridges (ionic interactions) at the interfaces between subunits, particularly between the alpha and beta chains at the $\alpha_1\beta_2$ and $\alpha_2\beta_1$ interfaces (think of HbA as a "dimer of dimers" i.e. a dimer of $\alpha\beta$ heterodimers). These salt bridges involve the C-terminal residues of both chains and several specific side chains including His146 of the beta chains (important for the Bohr effect, discussed below). The T-state is compact and constrained. The heme iron is slightly out of the plane of the porphyrin ring, closer toward the **proximal histidine**, in a geometry that reduces its affinity for oxygen. Each oxygen binding site in the T-state has a $P_{50}$ of roughly 30 to 40 mmHg. Importantly, in the T-state, the $\alpha\beta$ dimers are arranged such that there is a pore or pocket in the center (where all four subunits meet) that is lined with positively charged residues. This pocket does not exist in the R-state as we'll see.

The **R-state** (relaxed state) is the high-affinity conformation and its loading curve resembles that of myoglobin. In the R-state, the subunit-subunit salt bridges are broken. The $\alpha\beta$ dimers rotate ~$15^{\circ}$ relative to each other. This rotation collapses the central pore that was present in the T-state. With the geometric constraints of the T-state relieved, the heme iron sits more readily in the plane of the porphyrin ring: this in-plane geometry is what makes oxygen binding favorable, as established above. Each oxygen binding site in the R-state has a $P_{50}$ of roughly 0.3 mmHg: 100-fold more avid than in the T-state.

In the absence of oxygen (as in venous blood returning from tissues), the equilibrium strongly favors the T-state. In the presence of high oxygen (as in the lungs), the equilibrium shifts strongly toward the R-state.

### How Cooperativity Works

Here is the key point: when one oxygen molecule binds to a T-state hemoglobin subunit, it pulls the iron into the porphyrin plane. This movement is transmitted through covalent bonds to the proximal histidine, which shifts the position of the helix to which it belongs (the F-helix, see I promised it would be important later). The F-helix movement alters contacts at the subunit interface which is how the separate subunits "communicate" with one another. The strain propagates through the $\alpha_2\beta_2$ tetramer, making it thermodynamically easier for the entire complex to shift toward the R-state. The next oxygen to bind encounters a protein that is already partway toward the R-state: a higher-affinity conformation. The third oxygen shifts the tetramer further, and the fourth oxygen encounters a protein that is essentially already in the R-state.

This is the structural mechanism of cooperativity: binding propagates a conformational change from one subunit to the others through the subunit interfaces. A monomeric protein cannot be cooperative, because there are no subunit interfaces to transmit conformational information. Quaternary structure is a prerequisite.

The **MWC model** (Monod-Wyman-Changeux, or **concerted model**) treats the T-to-R transition as concerted: all four subunits shift simultaneously. In the MWC model, hemoglobin is always all-T or all-R, and oxygen binding simply shifts the equilibrium between these two states. This is a simplification, but it captures the essential features of hemoglobin cooperativity and is the model used most commonly in teaching.

The **KNF model** (Koshland-Nemethy-Filmer, or sequential model) treats the conformational change as occurring one subunit at a time: each oxygen binding event converts one subunit from T-like to R-like geometry. The sequential model accounts better for certain detailed observations about hemoglobin, but both models are approximations of the reality. The important take-home message is not which model is correct, but the physical principle both share: **binding at one site changes the properties of other sites through conformational change propagated across the subunit interfaces**.

---

## Allostery: Binding Sites That Listen to Each Other

Cooperativity is one form of a broader phenomenon: **allostery**. An allosteric protein has at least two binding sites whose properties are coupled. A change at one site, whether binding of a ligand or a conformational perturbation, alters the affinity, activity, or specificity of a distant site.

Hemoglobin is the canonical allosteric protein. Its four oxygen binding sites are allosterically coupled to each other (cooperativity). But oxygen is not the only molecule that regulates hemoglobin. Several other molecules bind hemoglobin at sites distinct from the oxygen-binding hemes and profoundly alter oxygen affinity. These are **allosteric effectors**: molecules that modulate protein function by binding away from the active site.

Understanding allosteric regulation of hemoglobin requires understanding one central principle: any molecule that preferentially stabilizes the T-state will decrease oxygen affinity (shift the curve right, to higher $P_{50}$, meaning more oxygen is released at any given $p\text{O}_2$). Any molecule that preferentially stabilizes the R-state will increase oxygen affinity (shift the curve left, to lower $P_{50}$, meaning less oxygen is released). These would be referred to in this case as either **negative** or **positive** allosteric effectors (decreasing or increasing affinity respectively). 

The two major allosteric effectors of hemoglobin are protons ($\text{H}^+$) and 2,3-bisphosphoglycerate (2,3-BPG). Carbon monoxide, in addition to competing directly for the oxygen binding site, also acts as an allosteric effector of the remaining sites. Each is a different kind of lesson in how protein function is regulated beyond the level of simple binding.

---

## The Bohr Effect: pH and $\text{CO}_2$ as Allosteric Effectors

### The Phenomenon

In 1904, Christian Bohr (father of physicist Niels Bohr incidentally) observed that hemoglobin's affinity for oxygen decreases as pH decreases. This is the **Bohr effect**: at lower pH, the oxygen-hemoglobin dissociation curve shifts to the right. The same shift occurs with increasing $\text{CO}_2$ concentration.

The physiological context makes the Bohr effect immediately recognizable as adaptive. Active tissues are metabolically demanding: they consume oxygen, produce $\text{CO}_2$, and generate lactic acid and other proton sources. The pH in capillary blood perfusing active muscle is lower, and $p\text{CO}_2$ is higher, than in the lungs. The Bohr effect means that hemoglobin automatically releases more oxygen precisely where it is most needed: in high-metabolism, high-$\text{CO}_2$, low-pH environments.

### The Molecular Mechanism

The Bohr effect is mediated by **Bohr protons**: specific ionizable residues in hemoglobin whose pKa values are different in the T-state and R-state. The most important Bohr proton in human hemoglobin is His146 of the $\beta$ chains (the C-terminal histidine of the beta chain).

Recall from Chapter 1 that the protonation state of a histidine residue depends on pH relative to its *apparent* $pK_a$, and from Chapter 2 that the apparent $pK_a$ of a side chain can be shifted substantially by the local electrostatic environment. In the T-state of deoxyhemoglobin, His146 forms a salt bridge with Asp94 of the same $\beta$ chain. This salt bridge stabilizes the protonated (positively charged) form of His146, shifting its apparent pKa upward from the free solution value of about 6.0 toward 7.0 to 7.5. His146 is therefore partly protonated at physiological pH in the T-state.

In the R-state of oxyhemoglobin, the salt bridge between His146 and Asp94 is broken. Without the stabilizing salt bridge, His146's apparent pKa returns to near 6.0, and it releases its proton at physiological pH since the pH is now higher than its $pK_a$. The net result: going from T-state to R-state (i.e., binding oxygen) releases protons. Conversely, increasing $\text{H}^+$ concentration (lowering pH) pushes His146 and other Bohr protons toward the protonated form, which stabilizes the *T-state*, which decreases oxygen affinity, shifting the loading curve to the right. The thermodynamic linkage is exact and quantitative: if proton binding favors the T-state, then T-to-R transitions must release protons, and the equilibrium is coupled in both directions.

$\text{CO}_2$ contributes to the Bohr effect through an additional mechanism. $\text{CO}_2$ reacts directly with the uncharged alpha-amino groups at the N-termini of hemoglobin chains (both alpha and beta) to form **carbamino compounds**:

$$-\text{NH}_2 + \text{CO}_2 \rightleftharpoons -\text{NH-COO}^- + \text{H}^+$$

You might expect these N-terminal amino groups to be fully protonated ($-\text{NH}_3^+$) at physiological pH, since free alpha-amino groups typically have a pKa of 8 to 9. In hemoglobin, however, the local electrostatic environment depresses the apparent pKa of the N-terminal amino groups to around 7.0 to 7.8, so a meaningful fraction exist in the uncharged $-\text{NH}_2$ form at pH 7.4. This is the same pKa-shifting logic from Chapter 2 applied here: the protein environment, not the textbook value, determines the actual protonation state. The uncharged form matters because only $-\text{NH}_2$ can act as a nucleophile and react with $\text{CO}_2$; the protonated $-\text{NH}_3^+$ form cannot, since its nitrogen lone pair is tied up in the bond to the extra proton.

This reaction introduces a negatively charged carbamate on the N-terminal residue, which forms additional salt bridges that stabilize the T-state. High $p\text{CO}_2$ (actively exercising tissues) therefore shifts hemoglobin toward the T-state, shifting the loading curve even further right, reinforcing the Bohr effect from the pH mechanism.

There is also a second route by which $\text{CO}_2$ itself acts, this time indirectly. $\text{CO}_2$ dissolved in plasma and red blood cells is hydrated by carbonic anhydrase (an enzyme in red blood cells that rapidly interconverts $\text{CO}_2$ and bicarbonate) to form carbonic acid, which immediately dissociates:

$$\text{CO}_2 + \text{H}_2\text{O} \underset{\text{carbonic anhydrase}}{\rightleftharpoons} \text{H}_2\text{CO}_3 \rightleftharpoons \text{HCO}_3^- + \text{H}^+$$

The protons released lower local pH, which engages the Bohr proton mechanism described in the previous section. Note also that the carbamino reaction itself releases a proton (visible in the reaction equation above), adding further to the acidification. Taken together, high $p\text{CO}_2$ shifts hemoglobin toward the T-state through three converging mechanisms: (1) direct $\text{H}^+$ binding to Bohr residues such as His146, (2) carbamino formation on N-terminal amino groups, and (3) pH drop from $\text{CO}_2$ hydration to carbonic acid. All three push toward the T-state in active tissues, and all three reverse in the lungs where $p\text{CO}_2$ is low and $\text{CO}_2$ is exhaled.

The Bohr effect is one of the most elegant examples of molecular integration in biology. Hemoglobin acts as a sensor of metabolic activity (via $\text{CO}_2$ and pH), and automatically delivers more oxygen where metabolic demand is highest. No hormone, no signal transduction cascade, and no regulatory enzyme is required. The physics of proton binding and conformational equilibrium does the work.

---

## 2,3-Bisphosphoglycerate: Metabolic Adaptation

### The Molecule and Its Binding Site

2,3-Bisphosphoglycerate (2,3-BPG) is a highly charged molecule produced in red blood cells as a byproduct of glycolysis (the glucose breakdown pathway covered in a later chapter). It carries four negative charges at physiological pH.

2,3-BPG binds in the central cavity of deoxyhemoglobin. This cavity exists in the T-state of the tetramer, formed by residues from both beta chains. The binding site is lined with positively charged residues: His2, Lys82, His143, and the N-terminal amino group of Val1 from each beta chain contribute eight positive charges that embrace the four negatively charged phosphate groups of 2,3-BPG. The interaction is electrostatically driven.

Critically, when hemoglobin shifts to the R-state, the central cavity narrows and 2,3-BPG cannot fit; 2,3-BPG binds exclusively to the T-state. By extension this means that, if present, 2,3-BPG must be expelled from the pocket when the state switches from T to R, which requires energy in order to break the ionic interactions between it and the positively charged pocket. In other words, switching from T to R (binding oxygen) just got harder, shifting the Hb loading curve to the right. 2,3-BPG selectively stabilizes deoxyhemoglobin: it drives the T-to-R equilibrium toward the T-state and decreases oxygen affinity. The $P_{50}$ of hemoglobin in the presence of physiological 2,3-BPG concentrations is about 26 mmHg. Strip out the 2,3-BPG, and the $P_{50}$ drops to about 1 mmHg: hemoglobin would load in the lungs and essentially never release oxygen in the tissues, behaving just like myoglobin, which we have already established is unacceptable. 2,3-BPG is not a minor modulator; it is responsible for roughly half the functional oxygen-delivering capacity of blood.

### Altitude Adaptation

At altitude, the partial pressure of atmospheric oxygen is lower. Barometric pressure falls proportionally with altitude, and $p\text{O}_2$ falls with it. At 4,500 meters, $p\text{O}_2$ in the lungs is roughly 60 mmHg instead of 100 mmHg. Hemoglobin is less saturated when it leaves the lungs: instead of 98%, it might be 85% loaded.

Within hours of ascent to altitude, red blood cells increase their production of 2,3-BPG. The logic is straightforward: lower $p\text{O}_2$ means hemoglobin binds less oxygen and therefore spends more time in the T-state (the deoxy conformation), and the T-state sequesters 2,3-BPG in its central cavity. As more 2,3-BPG is bound to hemoglobin, the free concentration inside the red blood cell falls, which signals the cell to produce more. Elevated 2,3-BPG shifts the oxygen dissociation curve to the right: the $P_{50}$ increases. This improves unloading in the tissues, partially compensating for the reduced loading in the lungs.

This is a metabolic regulation of a binding equilibrium: the cell's energy metabolism (glycolysis which we'll examine in great detail later) produces a small molecule (2,3-BPG) that acts as an allosteric effector of a transport protein (hemoglobin), adjusting its properties in response to an environmental change (altitude). The adaptation is automatic, quantitative, and mediated entirely through the chemistry of binding.

### Temperature

Temperature shifts the oxygen dissociation curve to the right: higher temperature decreases hemoglobin's oxygen affinity and raises $P_{50}$. The mechanism is the same thermodynamic logic from Chapter 1. Non-covalent interactions, including the hydrogen bonds and salt bridges that stabilize both the T-state and the oxygen-heme coordination bond, are weakened at higher temperatures. The net effect is that hemoglobin holds oxygen less tightly when warm.

This is physiologically useful in exactly the same way as the Bohr effect. Exercising muscle is warmer than resting tissue. The local temperature rise in an active muscle shifts the dissociation curve right, promoting oxygen unloading precisely where demand is highest. Like the pH and $\text{CO}_2$ effects, temperature acts automatically: no signaling is required. The muscle generates its own heat, and that heat directly adjusts hemoglobin's behavior in the capillaries perfusing it.

The left-shift corollary matters in clinical contexts. In hypothermia, lower body temperature increases hemoglobin's oxygen affinity, shifting the curve left. Hemoglobin loads readily but releases oxygen poorly in the tissues. This contributes to the tissue hypoxia seen in severe hypothermia even when blood oxygen content appears adequate.

### Fetal Hemoglobin

Fetal hemoglobin (HbF) has a different subunit composition: two alpha chains and two gamma chains ($\alpha_2\gamma_2$), rather than the adult $\alpha_2\beta_2$ (HbA). The gamma chain differs from the beta chain at the 2,3-BPG binding site: a critical histidine residue (His143 in the beta chain) is replaced by serine in the gamma chain. Serine is uncharged at physiological pH, so the gamma chain makes fewer favorable contacts with the negatively charged 2,3-BPG. HbF binds 2,3-BPG more weakly than HbA.

The consequence is that HbF has a higher oxygen affinity than HbA at the same 2,3-BPG concentration: its $P_{50}$ is about 19 mmHg, versus 26 mmHg for adult hemoglobin. Since the interacction between 2,3-BPG and the T-State pocket is weaker it take less energy to transition from T to R, allowing HbF to bind Oxygen more readily. At any given $p\text{O}_2$, HbF holds more oxygen than HbA. In the placenta, where both fetal HbF and maternal HbA are in capillaries in close proximity at similar $p\text{O}_2$ values, oxygen spontaneously flows from the lower-affinity maternal hemoglobin (HbA) to the higher-affinity fetal hemoglobin (HbF), without any active transport. The gradient in affinity drives oxygen transfer. After birth, the gamma chains are gradually replaced by adult beta chains, and HbF is replaced by HbA over the first year of life.

---

## Carbon Monoxide Poisoning: The Full Picture

Now the clinical case from the opener can be fully analyzed.

### Competitive Binding and Affinity

$\text{CO}$ competes with $\text{O}_2$ for the same binding site on heme iron. The relative affinity of hemoglobin for $\text{CO}$ versus $\text{O}_2$ is described by the **Haldane constant** $M$:

$$M = \frac{[\text{Hb}_\text{CO}]}{[\text{Hb}_{\text{O}_2}]} \times \frac{p\text{O}_2}{p\text{CO}}$$

For human hemoglobin, $M \approx 200 \text{to} 250$. This means that at equal partial pressures, hemoglobin binds CO approximately 200 to 250 times more tightly than $\text{O}_2$. In ambient air, $p\text{CO}$ is essentially zero and the competition is irrelevant. In an environment with significant $p\text{CO}$ (a closed garage with a running engine, a house fire, a malfunctioning heater), $p\text{CO}$ can reach tens or hundreds of ppm, and at these concentrations, CO effectively displaces oxygen from hemoglobin.

The competitive aspect of CO poisoning is the part most people intuit: CO occupies hemoglobin binding sites, leaving fewer available for oxygen. But this is only half the story, and arguably not the more insidious half.

### The Allosteric Dimension: Why CO Is Worse Than Expected

If CO simply blocked four out of four heme groups, blood would carry zero oxygen, and the patient would be unconscious almost immediately. What actually happens in CO poisoning is more complex and more treacherous.

CO does not necessarily occupy all four binding sites simultaneously. In partial CO poisoning, a hemoglobin molecule might have one, two, or three sites occupied by CO and the remaining sites occupied by oxygen. Here is the allosteric problem: CO binds and locks hemoglobin in the R-state (high-affinity conformation). The T-to-R transition that CO causes at the occupied sites is transmitted through the subunit interfaces, just as oxygen binding is. The result is that the hemoglobin molecules with some CO bound have their remaining oxygen-binding sites locked in the high-affinity R-state.

High-affinity R-state hemoglobin loads oxygen readily in the lungs. It does not unload oxygen readily in the tissues. The sigmoidal curve is eliminated: the molecule is stuck at the left end of the binding curve, holding its oxygen even at tissue $p\text{O}_2$ values that would normally drive substantial release. This is the **Haldane effect**: CO not only displaces oxygen from some sites but also prevents the oxygen at the remaining sites from being released where it is needed.

The clinical consequence is that a patient with only 25 to 30% carboxyhemoglobin (75% of sites still available for oxygen) can be far more severely hypoxic than a patient who simply had 25% of their hemoglobin removed by anemia. The CO-poisoned patient has a hemoglobin that loads and does not deliver; the anemic patient has less hemoglobin, but what is present still functions cooperatively and unloads appropriately.

### Why the Pulse Oximeter is a Lying Liar

Standard pulse oximetry works by measuring light absorption at two wavelengths: 660 nm (red) and 940 nm (infrared). Oxyhemoglobin and deoxyhemoglobin absorb differently at these wavelengths, and the ratio of absorbances allows the device to calculate oxygen saturation. The oximeter clip you put on your finger shines LEDs emitting these two wavelengths through your finger which is read by a photodiode on the other end of the clip. Comparing the starting (known) value with the read value and applying a conversion produces the reading on the screen.

Carboxyhemoglobin (HbCO) absorbs 660 nm light in almost exactly the same way as oxyhemoglobin. The pulse oximeter cannot distinguish between $HbO_2$ and $HbCO$. A patient with 40% HbCO and 58% $HbO_2$ reads as 98% "saturated" on a standard pulse oximeter, because it sees 98% of the signal it would expect from fully oxygenated blood. The device is not malfunctioning; it is measuring what it is designed to measure, and $HbCO$ happens to look identical to $HbO_2$ at the wavelengths it uses.

Accurate diagnosis of CO poisoning requires co-oximetry: a device that measures absorbance at multiple wavelengths and can distinguish $HbO_2$, $HbCO$, methemoglobin, and deoxyhemoglobin separately. Emergency departments use co-oximetry on arterial blood gas samples, but it requires a blood draw and is not continuous like pulse oximetry.

Treatment follows from the binding chemistry. CO's affinity is high, but the binding is still reversible (as are all binding events): $K_d$ is low but not zero, and there IS an off-rate ($k_{off}$). Administration of 100% $\text{O}_2$ floods the system with competing ligand, using mass action to push CO off the heme. At 100% $\text{O}_2$ (versus the 21% you normally find room air), the effective $p\text{O}_2$ is about five times higher, shortening the half-life of HbCO from roughly 5 hours in room air to about 60 to 90 minutes. Hyperbaric oxygen (100% $\text{O}_2$ at 2 to 3 atmospheres) reduces the HbCO half-life to about 20 to 30 minutes and is used in severe poisoning because of the additional benefit of dissolving enough $\text{O}_2$ directly in plasma to supply the brain independent of hemoglobin.

---

## When It Breaks

### Methemoglobinemia

When heme iron is oxidized from $\text{Fe}^{2+}$ to $\text{Fe}^{3+}$, it cannot bind oxygen. This is methemoglobin (metHb). A small amount of metHb is always forming in red blood cells (perhaps 1 to 2% of total hemoglobin at any time), but methemoglobin reductase (which uses NADH as a reducing agent, more on NADH in a future chapter) continuously reduces it back to functional HbA ($\text{Fe}^{2+}$).

Certain oxidizing agents overwhelm this system. Nitrites (from contaminated well water, dapsone, benzocaine) and nitrates (from nitroglycerin, dietary sources) can oxidize enough iron to cause symptomatic methemoglobinemia. Dapsone, used for malaria prophylaxis and certain dermatological conditions, is a particularly important cause in clinical medicine.

Clinical findings mirror those of CO poisoning in some ways: cyanosis (because metHb, like deoxyhemoglobin, is dark-colored and absorbs different wavelengths), and hypoxia despite normal $p\text{O}_2$ on blood gas panels. But the mechanism is different: no oxygen is being displaced by a competing ligand; the heme iron is simply oxidized and cannot bind anything. Treatment is methylene blue, which provides an alternative electron pathway to reduce metHb back to active hemoglobin. As an aside, the use of this blue dye as a remedy for methoglobinemia is objectively hilarious given that a tell-tale sign of methemoglobinemia is blue colored skin.

Like CO poisoning, methemoglobinemia illustrates that hemoglobin function depends not only on the binding equilibrium but on the oxidation state of the iron at its core. Structure is not just about protein conformation; it extends to the coordination chemistry of the cofactor.

### Sickle Cell Disease Revisited: Binding Meets Allostery

Chapter 2 covered the structural basis of sickle cell disease: the E6V substitution creates a hydrophobic patch that drives polymerization of deoxyhemoglobin. This chapter adds the binding dimension.

Sickling is state-dependent. HbS polymerizes in the T-state (deoxyhemoglobin), not in the R-state (oxyhemoglobin). The hydrophobic region that accepts the Val6 patch is exposed in the T-state and buried in the R-state. This explains why sickling is triggered by hypoxia: deoxygenation shifts HbS toward the T-state, exposing the binding site for polymerization.

This is a direct connection between oxygen binding (the cooperative, allosteric equilibrium described in this chapter) and the structural pathology described in Chapter 2. The T-to-R transition is not just a curiosity of hemoglobin biochemistry; in HbS, it is the molecular switch that determines whether the protein causes disease. Therapeutic strategies that keep HbS in the R-state (by raising oxygen affinity, as voxelotor does by covalently modifying the N-terminus of the alpha chain to stabilize the R-state) prevent polymerization by preventing T-state formation.

This is also why any condition that lowers $p\text{O}_2$ precipitates sickle cell crises: high altitude, pulmonary infection, acidosis (via the Bohr effect, which shifts hemoglobin toward the T-state), and dehydration (which increases intracellular HbS concentration and raises the probability of polymerization). Every mechanism covered in this chapter maps directly onto a clinical trigger for vaso-occlusion.

---

## The MCAT Angle

### Oxygen Dissociation Curve Shifts

The most tested concept from this chapter is interpreting shifts in the oxygen-hemoglobin dissociation curve.

A **right shift** (increased $P_{50}$, decreased oxygen affinity) is caused by increased $\text{H}^+$ (decreased pH), increased $\text{CO}_2$, increased temperature, and increased 2,3-BPG. Right shift means hemoglobin releases oxygen more readily in the tissues. Remember the Bohr effect: high metabolism, high $\text{CO}_2$, low pH, right shift, more $\text{O}_2$ delivery.

A **left shift** (decreased $P_{50}$, increased oxygen affinity) is caused by decreased $\text{H}^+$ (increased pH), decreased $\text{CO}_2$, decreased temperature, and decreased 2,3-BPG. Left shift means hemoglobin holds oxygen more tightly and releases less in the tissues. Carbon monoxide causes a left shift on the remaining sites (locking R-state), and fetal hemoglobin has an intrinsic left shift due to weaker 2,3-BPG binding.

The mnemonic CADET, face RIGHT: $\text{CO}_2$, Acid, DPG (2,3-BPG), Exercise/elevated temperature, and Temperature all shift right. Everything else shifts left.

### Hill Coefficient and Cooperativity

A Hill coefficient of 1 means no cooperativity (hyperbolic curve). A Hill coefficient greater than 1 means positive cooperativity: binding of one ligand increases affinity at other sites. A Hill coefficient less than 1 means negative cooperativity: binding of one ligand decreases affinity at other sites (rare, but it exists, not with Hemoglobin ever though). Hemoglobin's Hill coefficient of about 2.8 reflects positive cooperativity among its four oxygen-binding sites.

If a question describes a mutation that disrupts subunit-subunit contacts in hemoglobin, what would you expect to happen to cooperativity? What would happen to the Hill Coeffecient?

### Allosteric Reasoning

The allosteric effectors of hemoglobin stabilize one conformational state preferentially. The reasoning framework:
- If an effector binds the T-state, the T-state is stabilized: oxygen affinity decreases, oxygen unloading increases, right shift, $P_{50}$ increases.
- If an effector binds the R-state, the R-state is stabilized: oxygen affinity increases, oxygen unloading *decreases*, left shift, $P_{50}$ decreases.
- 2,3-BPG binds the T-state: right shift.
- CO binds the R-state conformation (at non-oxygen sites, through the conformational mechanism): left shift on remaining sites.
- Protons bind residues stabilized in T-state: right shift (Bohr effect).

### CO Poisoning Reasoning

The two-mechanism nature of CO poisoning is a common MCAT target:
1. Direct competition: CO occupies heme binding sites, reducing the number of sites available for $\text{O}_2$ (reduces carrying capacity).
2. Allosteric effect: CO-bound subunits lock remaining subunits in R-state, decreasing oxygen delivery from those sites (impairs unloading).

The clinical consequence: CO is far more toxic per molecule than simple site blockade would suggest. A patient with 30% HbCO is not equivalent to a patient with 30% anemia.

---

## Worked Problems

### Problem 1: Binding Curve Reasoning

A researcher measures the oxygen-hemoglobin dissociation curves under two conditions: (A) pH 7.4 and standard 2,3-BPG, and (B) pH 7.0 and elevated 2,3-BPG.

(a) Predict the direction of the shift between conditions A and B and explain the molecular basis.

(b) Condition B approximates what is found in the capillaries of skeletal muscle during vigorous exercise. What is the physiological significance of this shift?

(c) If the hemoglobin had a Hill coefficient of 1 (no cooperativity) rather than 2.8, how would the oxygen delivery from conditions A to B change? Would the shift in $P_{50}$ have more or less impact on oxygen delivery?

**Solution:**

(a) Condition B shifts the curve to the right (higher $P_{50}$, lower oxygen affinity). Two factors contribute. First, lower pH (7.0 vs 7.4) means higher $\text{H}^+$ concentration. Protons bind Bohr residues such as His146 of the beta chain, stabilizing the T-state, which decreases oxygen affinity. This is the Bohr effect. Second, elevated 2,3-BPG concentrations provide more allosteric effector to bind in the central cavity of the T-state tetramer, further stabilizing the T-state and decreasing oxygen affinity. Both effects shift the curve in the same direction: right.

(b) Exercising muscle has low pH (from lactic acid and $\text{CO}_2$ production) and high 2,3-BPG (red blood cells produce more 2,3-BPG in response to increased glycolysis). Both conditions reduce hemoglobin's oxygen affinity in the exact location where oxygen demand is highest. The right-shifted curve means that at the low $p\text{O}_2$ of exercising muscle capillaries, hemoglobin releases a larger fraction of its oxygen cargo per pass than it would under resting conditions. This adaptive response is entirely automatic: the metabolic activity of the tissue generates the very molecules ($\text{H}^+$, $\text{CO}_2$, driving 2,3-BPG production) that enhance oxygen delivery to that tissue.

(c) With a Hill coefficient of 1 (hyperbolic curve), the curve is flat at the low-$p\text{O}_2$ end where tissues operate. The sigmoidal curve with $n = 2.8$ is steep in the physiological range (20 to 100 mmHg), meaning a shift in $P_{50}$ has a large effect on the fractional saturation at tissue $p\text{O}_2$ values. With a hyperbolic curve, the same $P_{50}$ shift produces a smaller change in saturation in the tissue range because the hyperbola is already flattening out there. Cooperativity amplifies the benefit of allosteric regulation: the sigmoidal curve makes the system more sensitive to changes in $P_{50}$ precisely where sensitivity matters most, in the physiological range.

---

### Problem 2: CO Poisoning Analysis

A 35-year-old firefighter is rescued from a burning building. Initial pulse oximetry reads 96%. Blood co-oximetry shows 35% carboxyhemoglobin (HbCO), 61% oxyhemoglobin ($HbO_2$), and 4% deoxyhemoglobin.

(a) Explain why the pulse oximeter reads 96% despite 35% HbCO.

(b) At the tissue level, explain why this patient is more severely hypoxic than a patient who simply had 35% of their hemoglobin destroyed by hemolysis (leaving 65% of normal hemoglobin that functions normally).

(c) The treatment team administers 100% $\text{O}_2$ via non-rebreather mask. Explain the mechanism by which this treatment reduces $HbCO$ levels.

**Solution:**

(a) Standard pulse oximetry uses two wavelengths of light (660 nm and 940 nm) and determines oxygen saturation from the ratio of absorption at these wavelengths. Oxyhemoglobin and deoxyhemoglobin have different absorption profiles, allowing the device to distinguish them. However, carboxyhemoglobin absorbs 660 nm light very similarly to oxyhemoglobin. The pulse oximeter interprets $HbCO$ as $HbO_2$. The device reports: $HbO_2 + HbCO = 61\% + 35\% = 96\%$, which is what it reads. The device is not malfunctioning; it simply lacks the spectral resolution to distinguish the two. Accurate measurement requires co-oximetry, which uses more than two wavelengths.

(b) A patient with hemolytic loss of 35% of their hemoglobin has 65% of normal hemoglobin that is fully functional: it is cooperative, responds to the Bohr effect and 2,3-BPG, and unloads oxygen appropriately in the tissues. At tissue $p\text{O}_2$ values (roughly 20 to 30 mmHg), this hemoglobin might release 30 to 40% of its cargo per pass. The CO-poisoned patient has 35% HbCO occupying binding sites AND an allosteric effect: CO locks the remaining hemoglobin subunits in the R-state (high-affinity), eliminating cooperativity for the mixed-CO molecules and preventing oxygen unloading. The hemoglobin molecules that contain CO and $\text{O}_2$ together arrive at the tissues at 98% saturation and leave at nearly the same saturation, having delivered very little. The hemolytic patient's 65% hemoglobin delivers oxygen; the CO patient's 61% $HbO_2$ largely cannot.

(c) Binding at the heme site is an equilibrium: $\text{CO}$ and $\text{O}_2$ compete for the same site, with CO having roughly 240 times higher affinity under equivalent partial pressures. This affinity ratio means that at equal partial pressures, hemoglobin will be predominantly CO-bound. However, the partial pressure of inspired $\text{O}_2$ can be manipulated. In room air, $p\text{O}_2$ is approximately 160 mmHg. At 100% $\text{O}_2$ through a non-rebreather mask (assuming minimal room air contamination), inspired $p\text{O}_2$ approaches 760 mmHg. By Le Chatelier's principle (or equivalently, by mass-action kinetics), greatly increasing the concentration of the competing ligand $\text{O}_2$ shifts the equilibrium away from $HbCO$. Although CO's off-rate is slow (reflecting its tight binding), it is not zero, and the elevated $p\text{O}_2$ ensures that any heme iron that dissociates $\text{CO}$ is rapidly rebound by $\text{O}_2$ rather than $\text{CO}$. The half-life of HbCO drops from roughly 5 hours in room air to 60 to 90 minutes on 100% $\text{O}_2$, and to 20 to 30 minutes in a hyperbaric chamber at 2 to 3 atmospheres, where $\text{O}_2$ partial pressure is 1,500 to 2,280 mmHg.

---

### Problem 3: Allosteric Effector Reasoning

A pharmacologist designs a drug that binds to the central cavity of deoxyhemoglobin (the same site as 2,3-BPG) but has much higher affinity than 2,3-BPG. The drug is administered to evaluate its effect on oxygen delivery.

(a) Predict the effect of this drug on the shape and position of the oxygen-hemoglobin dissociation curve.

(b) Under what physiological circumstances might such a drug be harmful? Under what circumstances might it be beneficial?

(c) A second drug is designed that binds only to the R-state of hemoglobin, stabilizing it. How would this drug's effect on the dissociation curve differ from the first drug?

**Solution:**

(a) By binding the same site as 2,3-BPG with higher affinity, the drug selectively and strongly stabilizes the T-state (deoxyhemoglobin conformation). This shifts the T-to-R equilibrium toward T, decreasing oxygen affinity. The oxygen-hemoglobin dissociation curve shifts to the right (higher $P_{50}$). The sigmoidal shape is likely preserved (cooperativity still depends on subunit-subunit communication, which this drug does not disrupt), but the midpoint of the transition is at a higher $p\text{O}_2$. In extreme cases, if the drug shifts $P_{50}$ to 60 to 80 mmHg, hemoglobin might not be adequately loaded even in the lungs.

(b) Harmful circumstances: at altitude, where $p\text{O}_2$ in the lungs is already reduced, a further reduction in oxygen affinity would impair loading and cause hypoxia. In pulmonary disease (low lung $p\text{O}_2$), the same problem. In anemia, where there is little reserve capacity, decreasing the efficiency of whatever hemoglobin is present is dangerous. For any patient with compromised oxygen loading at the lungs, a rightward shift reduces saturation at the point where it needs to be highest.

Beneficial circumstances: sickle cell disease, as noted in the chapter, is worsened by T-state formation. A drug that stabilizes the T-state would in principle worsen sickling (which is exactly the opposite of what is therapeutic). However, a rightward shift might benefit patients with left-shifted hemoglobin variants or in conditions where enhanced $\text{O}_2$ unloading is the goal. Hemoglobin Kansas (a naturally occurring variant with reduced cooperativity and a right-shifted curve) presents with mild cyanosis but preserved tissue oxygenation, illustrating that moderate right shifts are tolerable at sea level with normal lungs.

(c) A drug that stabilizes the R-state shifts the equilibrium in the opposite direction: it decreases the effective T-state population, increases oxygen affinity, and shifts the dissociation curve to the left (lower $P_{50}$). Hemoglobin holds oxygen more tightly at all $p\text{O}_2$ values. This is the mechanism of voxelotor, a drug approved for sickle cell disease: it modifies the N-terminus of the alpha chain covalently to stabilize the R-state, preventing the T-state formation that enables HbS polymerization. The tradeoff is that a very left-shifted curve reduces oxygen unloading in the tissues. The clinical strategy is to stabilize enough R-state to prevent sickling while not shifting the curve so far left that tissue hypoxia results. The therapeutic window is determined by the relationship between the dissociation curve and tissue $p\text{O}_2$ requirements: a quantitative binding problem with direct clinical consequences.

---

## Opener Questions Revisited

**Question 1:** What property of a binding protein allows it to carry vastly more oxygen than simple dissolution, and what limits how much more it could carry?

The key property is the existence of a specific, high-affinity binding site. Hemoglobin does not simply dissolve oxygen; it binds it with a defined $K_d$, concentrating oxygen in the binding site far beyond what Henry's law (which states that gas solubility in a liquid is proportional to the partial pressure of that gas) would allow for a simple solution. Each hemoglobin molecule binds four oxygens; each red blood cell contains 280 million hemoglobin molecules; blood carries about 65 times more oxygen per unit volume than plasma alone.

The limit on additional concentration is set by the on-rate and off-rate of the binding interaction. A protein with a lower $K_d$ (tighter binding) would carry more oxygen but would not release it in the tissues: tight binding means a slow off-rate, and a slow off-rate means the oxygen never leaves. Myoglobin has a $P_{50}$ of about 2 mmHg: it carries oxygen very tightly and does not release it at tissue $p\text{O}_2$ values. It is not a useful systemic transporter precisely because its binding is too tight for delivery. Hemoglobin's $K_d$ is tuned (by cooperativity and allosteric effectors) to be in the physiological range where loading in the lungs and unloading in the tissues are both efficient. The limit is not how much you can carry, but whether what you carry can be released where it is needed.

**Question 2:** How does a patient with 35% HbCO read 98% on a pulse oximeter while dying from hypoxia?

The pulse oximeter operates at two wavelengths (660 nm and 940 nm) calibrated to distinguish oxyhemoglobin from deoxyhemoglobin. Carboxyhemoglobin absorbs 660 nm light nearly identically to oxyhemoglobin, so the device cannot distinguish HbCO from $HbO_2$ and reports both together as "saturated." The measurement is technically accurate for what the device is measuring, but that measurement is not functional oxygen saturation; it is the sum of $HbO_2$ and HbCO, irrespective of whether either is actually delivering oxygen.

The deeper point is that what "oxygen saturation" measures matters less than what the hemoglobin is doing with its oxygen. Even the 61% $HbO_2$ in this patient is partially non-functional: CO locks the remaining binding sites in the R-state (high affinity), preventing cooperative unloading in the tissues. The patient has hemoglobin that is nominally loaded with oxygen but cannot efficiently release it where it is needed. The correct measurement requires co-oximetry. The correct treatment exploits the reversibility of binding: flood the system with high- $p\text{O}_2$ oxygen, shift the competitive equilibrium away from CO, and restore functional hemoglobin.

Binding chemistry is not an abstraction. In this patient, the difference between a correct and incorrect understanding of hemoglobin's binding properties is the difference between appropriate treatment and reassurance based on a number that means almost nothing.

---

---

## Problem Set

**Problem 1.**
Myoglobin has a $P_{50}$ of approximately 2 mmHg for oxygen. Hemoglobin under physiological conditions (37°C, pH 7.4, normal 2,3-BPG) has a $P_{50}$ of approximately 26 mmHg and a Hill coefficient of approximately 2.8.

(a) Using the hyperbolic binding equation $\theta = \frac{p\text{O}_2}{P_{50} + p\text{O}_2}$, calculate the fractional saturation of myoglobin at $p\text{O}_2 = 100$ mmHg (lungs) and at $p\text{O}_2 = 30$ mmHg (resting tissue).

(b) Based on your answer to (a), calculate the percentage of myoglobin's total oxygen-carrying capacity that would be delivered per pass through resting tissues if myoglobin were used as a systemic blood oxygen carrier. Explain why this makes myoglobin physiologically unsuitable as a systemic carrier.

(c) Hemoglobin delivers roughly 30–35% of its cargo per pass through resting tissue. What structural feature of hemoglobin accounts for the difference in delivery efficiency compared to myoglobin? Name it and state what shape of binding curve it produces.

---

**Problem 2.** *(Synthesis)*
A 24-year-old medical student is doing a physiology experiment. She hyperventilates for 90 seconds and notices her fingers begin to tingle and feel stiff.

(a) Hyperventilation causes $p\text{CO}_2$ to fall in the blood. Using the bicarbonate equilibrium, explain what happens to blood pH.

(b) Using the Bohr effect, explain what this pH change does to hemoglobin's oxygen affinity and the direction of the oxygen-hemoglobin dissociation curve shift.

(c) Despite the blood being highly oxygenated (the student is breathing more, not less), the peripheral tissues are receiving less oxygen. Explain this apparent paradox using the concepts of $P_{50}$, the sigmoidal binding curve, and the direction of the curve shift. Why would the fingers be the first to notice?

---

**Problem 3.**
2,3-Bisphosphoglycerate (2,3-BPG) is present in red blood cells at approximately 4–5 mM. Stored blood (used for transfusions) loses 2,3-BPG progressively over storage: after 3 weeks at 4°C, 2,3-BPG levels drop to near zero.

(a) What effect does loss of 2,3-BPG have on the $P_{50}$ of hemoglobin in stored blood? Which direction does the oxygen-hemoglobin dissociation curve shift?

(b) A patient in hemorrhagic shock receives 4 units of blood that has been stored for 3 weeks. Despite a hemoglobin level that appears adequate on post-transfusion labs, the patient continues to show signs of tissue hypoxia. Using the molecular properties of 2,3-BPG, explain the likely cause.

(c) 2,3-BPG binds exclusively to the T-state (deoxyhemoglobin) of the tetramer. If you removed all 2,3-BPG from a red blood cell, would hemoglobin's cooperativity (its Hill coefficient) be preserved, or would it change? Explain your reasoning.

---

**Problem 4.** *(Synthesis)*
Fetal hemoglobin (HbF, $\alpha_2\gamma_2$) has a $P_{50}$ of approximately 19 mmHg, compared to 26 mmHg for adult HbA.

(a) In the placenta, HbF and HbA are present in fetal and maternal blood, respectively, at similar oxygen partial pressures. Explain, using $P_{50}$ values, why oxygen moves from maternal HbA to fetal HbF without any active transport.

(b) The gamma chain of HbF has serine at position 143 where the beta chain of HbA has histidine. Using the structural basis of 2,3-BPG binding described in the chapter, explain at the molecular level why HbF binds 2,3-BPG more weakly than HbA.

(c) After birth, HbF is gradually replaced by HbA over the first year of life. Predict qualitatively what happens to the infant's $P_{50}$ during this transition. In terms of oxygen loading and unloading, is there any physiological disadvantage of this transition for the newborn — and if so, what compensatory mechanism exists in red blood cells to partially offset it?

---

**Problem 5.** *(Synthesis)*
A researcher discovers a naturally occurring hemoglobin variant in which the $\alpha_1\beta_2$ subunit interface contacts are weakened by a point mutation. Compared to HbA, this variant shows a Hill coefficient of approximately 1.1 and a $P_{50}$ of 30 mmHg.

(a) The Hill coefficient has dropped from ~2.8 in HbA to ~1.1 in this variant. What structural explanation accounts for this change? What does a Hill coefficient near 1 imply about the communication between oxygen-binding subunits?

(b) Even though this variant has a higher $P_{50}$ than HbA (meaning lower overall oxygen affinity), the variant's binding curve more closely resembles a hyperbola than a sigmoid. Qualitatively, what does this mean for oxygen delivery efficiency between the lungs (100 mmHg) and resting tissues (30 mmHg)? Would delivery be higher or lower than with normal HbA?

(c) Bohr effect and 2,3-BPG regulation both work by shifting the T-to-R equilibrium. If this variant's T-to-R transition is already compromised (the molecule is "stuck" near a single state because subunit interfaces are weakened), predict how the magnitude of the Bohr effect would compare to normal HbA. Explain.

---

**Problem 6.**
Carbon monoxide has a Haldane constant $M \approx 240$ relative to oxygen for human hemoglobin.

(a) In an environment with $p\text{CO} = 0.15$ mmHg and $p\text{O}_2 = 100$ mmHg, calculate the ratio $[HbCO]/[HbO_2]$ at equilibrium using the Haldane equation $M = \frac{[\text{HbCO}]}{[\text{HbO}_2]} \cdot \frac{p\text{O}_2}{p\text{CO}}$.

(b) A patient with 30% HbCO has 70% of hemoglobin sites apparently still available for oxygen. Yet at the bedside, this patient is more severely hypoxic than a patient with a hemoglobin concentration of 70% of normal (but normal hemoglobin function). Explain why, using the concept of the allosteric effect of CO on the remaining subunits.

(c) The treatment for CO poisoning is 100% $\text{O}_2$ at high partial pressure. Explain the mechanism of this treatment using binding equilibrium and the concept of competitive displacement. Why does the treatment work even though CO's affinity for hemoglobin is ~240-fold higher than oxygen's?

---

**Problem 7.** *(Synthesis)*
The drug voxelotor treats sickle cell disease by covalently modifying the N-terminus of the hemoglobin alpha chain to stabilize the R-state (oxyhemoglobin conformation).

(a) Sickle hemoglobin (HbS) polymerizes when it is in the T-state (deoxyhemoglobin). Using the T/R framework, explain why stabilizing the R-state would prevent polymerization even if blood $p\text{O}_2$ is low.

(b) A concern with voxelotor is that locking hemoglobin in the R-state might impair oxygen delivery to tissues. Explain why this concern is mechanistically valid, using $P_{50}$ and the oxygen dissociation curve.

(c) Voxelotor also slightly reduces the Bohr effect in treated patients. The Bohr effect is mediated by specific residues whose pKa values differ between the T-state and the R-state. If voxelotor stabilizes the R-state, explain mechanistically why the Bohr effect would be diminished, and state the clinical implication for a patient exercising at high altitude.

---

**Problem 8.**
The D1.3 antibody fragment from Chapter 2 has one binding site for lysozyme, with $K_\text{d} = 0.02\ \mu\text{M}$. You mix the two together so that the *total* concentration of each one is $0.04\ \mu\text{M}$, then let the mixture reach equilibrium.

(a) A classmate plugs $[\text{L}] = 0.04\ \mu\text{M}$ straight into the fractional saturation equation. What value of $\theta$ do they get, and what did they do wrong?

(b) Every molecule is either free or in the complex, so $[\text{P}]_\text{total} = [\text{P}] + [\text{PL}]$ and $[\text{L}]_\text{total} = [\text{L}] + [\text{PL}]$. Let $x = [\text{PL}]$, use these to rewrite the $K_\text{d}$ equation with $x$ as the only unknown, and solve for $x$. You will get two answers. Which one is physically impossible, and why?

(c) Use your answer from (b) to calculate the free ligand concentration and the true value of $\theta$. Check that this free $[\text{L}]$ gives you the same $\theta$ when you plug it into the fractional saturation equation. How far off was your classmate?

(d) You repeat the experiment with the same total lysozyme ($0.04\ \mu\text{M}$) but only $0.0001\ \mu\text{M}$ antibody fragment. Your classmate's shortcut now gives almost exactly the right answer. Why?

---

## References

1. Berg JM, Tymoczko JL, Gatto GJ, Stryer L. *Biochemistry*, 9th ed. W.H. Freeman; 2019.
2. Nelson DL, Cox MM. *Lehninger Principles of Biochemistry*, 8th ed. W.H. Freeman; 2021.
3. Perutz MF, Rossmann MG, Cullis AF, Muirhead H, Will G, North ACT. Structure of haemoglobin: a three-dimensional Fourier synthesis at 5.5-Å resolution, obtained by X-ray analysis. *Nature*. 1960;185(4711):416–422. doi:10.1038/185416a0
4. Monod J, Wyman J, Changeux JP. On the nature of allosteric transitions: a plausible model. *J Mol Biol*. 1965;12(1):88–118. doi:10.1016/S0022-2836(65)80285-6
5. Bohr C, Hasselbalch KA, Krogh A. Über einen in biologischer Beziehung wichtigen Einfluss, den die Kohlensäurespannung des Blutes auf dessen Sauerstoffbindung übt. *Skand Arch Physiol*. 1904;16:402–412.
6. Hill AV. The possible effects of the aggregation of the molecules of haemoglobin on its dissociation curves. *J Physiol*. 1910;40(Suppl):iv–vii.
7. Benesch R, Benesch RE. The effect of organic phosphates from the human erythrocyte on the allosteric properties of hemoglobin. *Biochem Biophys Res Commun*. 1967;26(2):162–167. doi:10.1016/0006-291X(67)90228-8
8. Pauling L, Itano HA, Singer SJ, Wells IC. Sickle cell anemia, a molecular disease. *Science*. 1949;110(2865):543–548. doi:10.1126/science.110.2865.543
9. Vichinsky E, Hoppe CC, Ataga KI, et al. A phase 3 randomized trial of voxelotor in sickle cell disease. *N Engl J Med*. 2019;381(6):509–519. doi:10.1056/NEJMoa1903212
10. Barker SJ, Tremper KK. The effect of carbon monoxide inhalation on pulse oximetry and transcutaneous PO2. *Anesthesiology*. 1987;66(5):677–679. doi:10.1097/00000542-198705000-00014
11. Roughton FJW, Darling RC. The effect of carbon monoxide on the oxyhemoglobin dissociation curve. *Am J Physiol*. 1944;141:17–31.
12. Bunn HF, Forget BG. *Hemoglobin: Molecular, Genetic and Clinical Aspects*. W.B. Saunders; 1986. [Comprehensive reference on hemoglobin structure, function, and variants.]
13. Nikinmaa M. The Bohr effect—a discovery 100 years ago, with intensive studies about the effect of protons on haemoglobin function still going on. *Acta Physiol Scand*. 2004;182(3):215–217. doi:10.1111/j.1365-201X.2004.01389.x

*Chapter 4: Enzymes and Catalysis*
