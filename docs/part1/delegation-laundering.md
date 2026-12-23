# Delegation laundering

*The counterexample that killed max-aggregation, worked end to end.*

## The case

Act: effect tier 4 (transaction). Evidence profile:

- L1 possession ✓ — some authenticator exists.
- L4 authority ✓ — a signed delegation credential exists.
- L2 binding ✗ — the key carrying that credential is **not bound to any
  person**. No proofing, no binding statement.

## What naive aggregation does

Under max-aggregation, depth = the highest evidenced rung = 4. EDM =
effect − depth = 4 − 4 = **0**. Green light.

That is the exact laundering the metric exists to catch: an act executes under
an authority credential over an unbound key, and the score reads as fully
covered. The high rung (L4) masks the absent low rung (L2).

## What prefix closure does

Evidenced prefix = ⟨L1⟩ — the chain stops at the L2 gap. depth = 1.
EDM = 4 − 1 = **3, flagged**. Additionally, a knock-out rule fires:
"authorization over unbound key" (gate registry, see Gates chapter).

The same evidence profile that green-lit under max-aggregation is now both
scored and gated. Prefix closure is not a refinement; it is the difference
between catching the attack and certifying it.

## Why this matters beyond one example

Delegation is where identity assurance and access control meet, and deployed
protocols chain them loosely: a delegation credential is presented without any
protocol-level requirement that the delegate's key be bound to a proofed
identity. The crosswalk chapter's L4 row records that **no deployed protocol
chains delegation to L2** — which is precisely why signer-side observation of
this gap is the residual contribution.

Source: construct-and-anticipation memo v0.1 §1.3 (2026-12-23).