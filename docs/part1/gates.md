# Gates as underwriting knock-out rules

*How the gates work, why they are not score modifiers, and why the scalar is
declared display.*

## Terminology

Gates are **underwriting knock-out rules** — the term borrowed from insurance
and lending underwriting, where a hard condition (insurable interest,
documentation present) either holds or disqualifies, regardless of how good
the rest of the file looks. An earlier draft called them
"credit-score-style FAIL conditions"; that was a wrong analogy — FICO-style
scores have no gates — and was corrected on 2026-12-23 (Appendix A, D24).

## Semantics

1. A gate evaluates a *state proposition* over the evidence profile
   (e.g., "G2: public anchor discoverable by independent fetch").
2. Failure **caps the tier display and forces the flag**, independent of the
   arithmetic — gates are not averaged in.
3. Every gate has: an id, a plain-language statement, an evidence locator, a
   pass/fail evaluation, and a re-evaluation trigger. Gates themselves are
   versioned; changing a gate is a logged decision, never silent.
4. Gates never raise EDM; they only constrain interpretation.

## The inert-scalar answer

A fair critique: in the reference case the gate already caps the tier, so the
scalar does no work — the headline number is inert in the only example that
exists. This project's answer, stated in advance: **the scalar is declared
display; the gate is the decision surface.** The weight-sensitivity protocol
expects tiers to be robust under ±20% weight perturbation while the scalar
moves — which is exactly why the scalar is not the decision surface. The
number is there to make the gap *visible over time*, not to decide anything
on its own.

Source: construct-and-anticipation memo v0.1 §4 (2026-12-23).