# CLAUDE.md

Open-source biochemistry course companion for Biochemistry for Life Sciences (694:395, Rutgers). One Markdown + MathJax file per chapter (`01-thermodynamics.md` … `15-fatty-acid-metabolism.md`). CC BY-NC-SA 4.0.

## Git workflow

- **Commit directly to the `working` branch and push to `origin/working`.** `working` is the scratchpad where changes are reviewed before they go to `master`.
- **Do not create new branches**, including per-session branches. This rule overrides any default instruction to develop on a generated branch.
- **Never push or merge to `master`** unless the user explicitly asks. Pulse renders chapters straight from `master`, so anything there is live for students.
- Don't delete branches. The user handles branch cleanup.

## Conventions

- Chapter template, voice, MathJax and figure formatting are documented in `Docs/biochem_companion_handoff.md`. Read it before editing chapter prose or adding figures.
- **No em dashes (—).** Don't use them in anything you write or edit. Use a comma, colon, parentheses or a new sentence instead. Some older chapters still contain em dashes. Leave those alone unless the user asks: a single cleanup pass on `master` is planned for after the semester ends.
- Review work goes in per-chapter report files: `fact-check-chNN.md`, `reference-verification-chNN.md`, `ambiguity-chNN.md`, `problem-sets-chNN.md`, `answer-key-chNN.md`. Write the report first, and apply fixes to chapter files only when the user asks.

## Writing approach: each chapter is a mystery

Chapters use the techniques of a mystery novel to keep readers engaged. Students are told this up front, in `00-how-to-read.md`: read each chapter once to follow the story, then a second time to connect the clues. Follow these rules when you write or revise chapter prose:

- **Open with a case.** The Opener Questions are the crime: a patient or puzzle the chapter will solve.
- **Plant clues early.** Introduce facts before they pay off, and flag the important ones lightly ("remember this for later", "hold on to this point") without giving away why they matter.
- **Play fair.** Every fact needed to solve the openers, Worked Problems and Problem Set must appear in that chapter, or an earlier one, before it's needed. This is the detective-fiction "fair play" rule, and it's what the ambiguity scans check: a missing clue makes the solution feel arbitrary, not inevitable.
- **Orient, don't solve.** The Big Picture can set the stakes and name the pieces, but leave the payoff to the end.
- **Call back.** When a later section depends on an earlier clue, point back to it explicitly ("Now look back at DKA...").
- **Reveal.** Opener Questions Revisited is the detective's summary. It cashes in the clues and shows that the answer followed from what the reader already saw.

Chapter 15 was the first chapter reviewed with this approach and is the model. Chapters 1–14 haven't been revised against it yet; do that only when the user asks.

## References

- Every citation must be verified against PubMed (NCBI E-utilities) or Crossref, not from memory. Record the PMID and/or DOI in the verification report. Earlier rounds found hallucinated citations.
- The `BiochemistryLifeSci` cloud environment allows `eutils.ncbi.nlm.nih.gov`, `pubmed.ncbi.nlm.nih.gov` and `api.crossref.org` for this purpose.
- Textbooks usually aren't indexed in either database. Say so in the report rather than claiming database confirmation.
