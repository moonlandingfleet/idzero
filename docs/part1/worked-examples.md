# Worked examples

*The known-answer corpus seeds: four bundles spanning pass, capped-fail,
tampered, and adversarial-laundering outcomes.*

Corpus plan: **≥20 bundles**, all four effect tiers, ≥1 clean PASS (none
existed at draft time — these four are the seeds; the expansion is a
pre-validation requirement, see Corpus chapter).

| # | Case | Effect tier | Evidence profile | Prefix depth | Knock-outs | EDM | Expected verdict |
|---|---|---|---|---|---|---|---|
| E1 | **PASS** — local act: drafting a document, signed with device-bound key, binding statement verified, own identity claim verified | 1 (attribution) | L1✓ L2✓ L3✓ | 3 | none | max(0, 1−3) = **0** | PASS, no flags — demonstrates discriminative power on the success path |
| E2 | **FAIL** — reference case: the founding-ceremony state, re-scored (sanitized) | 2 (assent) | L1✓ L2 partial (public anchor never exported — G2) | 1 | G2 "public anchor not externally discoverable" | capped → **39/100, Tier 1, capped** (historical) | FAIL-capped — the gate fires; scalar shown as display only |
| E3 | **Tampered** — E1 bundle with one log entry altered post-hoc | 1 | chain hash mismatch at seq k | n/a | integrity failure | **not scored** | Verifier rejects with precise reason; bundle returned unsigned |
| E4 | **Delegation laundering** — tier-4 act, L4 evidenced, L2 absent | 4 (transaction) | L1✓ L2✗ L4✓ | 1 | "authorization over unbound key" | **3, flagged** | FAIL — the counterexample the old aggregation missed |

## Why E1 matters more than E2

A metric demonstrated solely on its failure path has shown **no discriminative
power**. E2 proves the gate fires; only E1 proves the instrument can say
"nothing wrong here" and mean it. The corpus therefore requires clean passes,
borderline cases around each tier boundary, and adversarial negatives — not a
gallery of failures.

## Round-2 expansion (planned)

≥16 further bundles: borderline pairs around each tier boundary; a
QSC-with-shallow-L3 case (the stress case from the ladder chapter); a
synced-passkey L1 case (SP 800-63-4 admits syncable authenticators at AAL2 —
L1 must distinguish device-bound vs synced, ★ verified 2026-12-25 (SP 800-63-4 App. B)); and ≥2
corroboration-on vs corroboration-off twins exercising the
asserted/externally-corroborated axis.

Source: construct-and-anticipation memo v0.1 §3 (2026-12-23).