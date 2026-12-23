# Weight sensitivity

*If the scalar's meaning depends on the weights, the weights get stress-tested
before anyone believes the number.*

## Protocol

1. The EDM scalar is an **index with stipulated weights** — the weights are
   declared, versioned, and not a measurement.
2. Sample the weight simplex: perturb each weight ±20% (and, for a second
   pass, ±40%), recompute EDM and the displayed tier for every corpus bundle.
3. Report the **tier-flip rate**: the fraction of bundles whose displayed
   tier changes under perturbation.

## What we expect, and why

- **Tiers robust, scalar moving.** If tiers are stable under ±20% and only the
  scalar wobbles, the tier is the robust output and the scalar is decoration —
  which is exactly the declared design (the scalar is display; the gate is the
  decision surface).
- **The sharper embarrassment, stated in advance:** in the reference case the
  gate already caps the tier, so the scalar does no work there. If tier-flips
  *do* occur under perturbation, the tier — not the number — is what must be
  re-derived, and the gate registry gets revisited before any publication.

## Reporting

The sensitivity table ships with the artifact: bundle id, original tier,
perturbed tiers, flip yes/no, and the weight vector that produced it. A claim
of robustness without the table is not a claim.

Source: construct-and-anticipation memo v0.1 §5 (2026-12-23).