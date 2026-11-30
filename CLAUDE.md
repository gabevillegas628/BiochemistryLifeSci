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

## References

- Every citation must be verified against PubMed (NCBI E-utilities) or Crossref, not from memory. Record the PMID and/or DOI in the verification report. Earlier rounds found hallucinated citations.
- The `BiochemistryLifeSci` cloud environment allows `eutils.ncbi.nlm.nih.gov`, `pubmed.ncbi.nlm.nih.gov` and `api.crossref.org` for this purpose.
- Textbooks usually aren't indexed in either database. Say so in the report rather than claiming database confirmation.
