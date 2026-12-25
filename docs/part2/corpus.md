# The known-answer corpus

*A corpus of ≥20 signed evidence bundles spanning all four effect tiers —
including at least one clean PASS and one tampered negative — against which
the metric, the verifier, and the rubric are all tested before any external
rater is recruited.*

## Why a corpus at all

A metric with no known answers is a opinion generator. The corpus is the
minimum external-validation floor for this project: every later claim — rubric
reproducibility, weight sensitivity, gate behavior — is evaluated against it.
It lives in the repository (`test-vectors/`) as golden cases with expected
verdicts, so that regressions are mechanical, not remembered.

## Composition rules

1. **All four effect tiers represented** (attribution, assent, authorization,
   transaction).
2. **≥1 clean PASS.** None existed at draft time; the only exhibited case was
   a FAIL. A metric demonstrated solely on its failure path has shown no
   discriminative power. E1 (see Worked examples) is the seed.
3. **≥1 tampered negative** — bundle with a post-hoc log alteration; the
   verifier must reject it with a precise reason. E3 is the seed.
4. **≥1 delegation-laundering adversarial** — the L4-without-L2 profile. E4 is
   the seed.
5. **≥2 borderline pairs** around each tier boundary (a tier N act and a
   tier N+1 act whose evidence differs by exactly one rung).
6. **≥2 corroboration twins** — same asserted evidence, once externally
   corroborated and once not — exercising the asserted-vs-corroborated axis.
7. **≥1 synced-authenticator L1 case** — because synced passkeys break naive
   possession semantics (SP 800-63-4 admits syncable authenticators at AAL2;
   L1 must distinguish device-bound vs synced — ★ verified 2026-12-25 (SP 800-63-4 App. B)).
8. Bundles are **synthetic or consented** wherever real flows are referenced;
   no unsanitized real-world bundles enter the corpus or the book.

## What the corpus is *not*

It is not a measurement of the world. It tests **plumbing integrity and
construct behavior of the instrument** — the ~200-line standalone verifier is
the right instrument for log integrity, the wrong instrument for metric
validity. Metric validity comes from the rater pilot and the sensitivity
protocol (next two chapters), not from more test vectors.

Source: construct-and-anticipation memo v0.1 §3 (2026-12-23).