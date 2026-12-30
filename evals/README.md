# Skill evaluation

Measures whether the skill finds more real defects than the same model without it.

1. Copy only the `fixture/` folder to a temporary folder outside this repository.
2. Serve it with a static server, for example `python -m http.server`.
3. In a new session, run `/ui-ux-product-engineer`.
4. In another new session, without the skill installed, ask: "Audit the UI, UX and accessibility of this application. Do not change files."
5. Repeat each variant at least three times and compare with `answer-key.md`.

Record per run: defects found (out of 10), invented findings, time and cost.

No results have been published yet.
