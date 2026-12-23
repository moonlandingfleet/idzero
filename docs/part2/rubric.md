# The rater pilot protocol

*Can other people reproduce this ladder? Pre-registered rubric, blinded
bundles, and the numbers that decide whether the claim survives.*

## Design

1. **Pre-registration.** The rubric (rung definitions, effect-tier definitions,
   decision boundaries, edge-case rulings) is frozen **before** any rater sees
   any bundle, and frozen again before raters are scored. Rubric revisions
   after rater contact invalidate that round; the revision is logged and a
   fresh round is run.
2. **Raters.** 2–3 independent raters, recruited through the research-
   engineering community (workshop and CFP channels). They receive rubric-only
   material, blinded to the author's scores and to each other's.
3. **Material.** The ≥20-bundle corpus (previous chapter), synthetic or
   consented — no unsanitized real-world bundles. Ethics friction is minimal
   by design; the ethics paragraph (Ethics chapter) still applies and is
   shown to raters before they start.
4. **Task.** Raters assign, per bundle: effect tier, per-rung presence
   (L1–L6), and their own depth reading under the stated prefix rule.

## Scoring

- **Weighted κ** (quadratic) on effect-tier assignment and per-rung presence;
  **Krippendorff's α** as the interval-free cross-check.
- Reported per-rater and pooled; disagreement patterns are reported, not
  hidden — the places where raters systematically disagree *are* the
  construct-validity findings.

## Decision thresholds (pre-registered)

| Outcome | Meaning |
|---|---|
| κ ≥ 0.6 | Usable. The ladder is reproducible by others; proceed. |
| 0.4 ≤ κ < 0.6 | One rubric revision permitted, then one re-run. |
| κ < 0.4 after one revision | **Kill the metric claim** (kill-condition #1). Publish the register + verifier as an engineering/negative-result artifact and stop scoring. |

## What passing buys

It does not prove the metric is *right*; it proves the ladder is *reproducible
by others* — which is the precondition for every external claim the project
makes. It does not prove decision-relevance; that is the open question this
project carries openly (see Reviewer Q&A chapter).

Source: construct-and-anticipation memo v0.1 §5 (2026-12-23).