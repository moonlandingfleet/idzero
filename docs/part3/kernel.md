# The publishable kernel

*What gets built in code, in what shape, and why the kernel is deliberately
small.*

Language pick: **TypeScript** (WebCrypto everywhere; matches the Keycloak/EUDI
JS ecosystem). Python port deferred.

## Types

```typescript
export type EffectTier = 1 | 2 | 3 | 4;          // attribution | assent | authorization | transaction
export type DepthTier  = 0 | 1 | 2 | 3 | 4 | 5 | 6; // L0..L6 (L0 = none evidenced)
export type Corroboration = "asserted" | "externally-corroborated";

export interface ActEvidence {
  readonly actId: string;
  readonly effectTier: EffectTier;
  readonly depth: Readonly<Record<DepthTier, { present: boolean; corroboration: Corroboration; source: string }>>;
  readonly maxEvidencedDepth: DepthTier;          // LONGEST CONTIGUOUSLY EVIDENCED PREFIX (prefix closure — verifier-enforced)
  readonly gates: ReadonlyArray<{ id: string; pass: boolean; reason: string }>; // knock-out rules
}
```

## The scoring function

```typescript
export interface EDMResult {
  readonly edm: number;                // effect − depth, clamped ≥ 0; INDEX with stipulated weights, never a measurement
  readonly cappedByGates: string[];    // gate ids that capped/dragged the result
  readonly label: "self-assessed";     // bound in-band into signed bundles
}

export function scoreAct(e: ActEvidence): EDMResult {
  const raw = e.effectTier - e.maxEvidencedDepth;
  const gated = applyGateDrag(raw, e.gates);      // deterministic, documented drag rules
  return { edm: Math.max(0, gated), cappedByGates: failedGates(e), label: "self-assessed" };
}
```

Two invariants the kernel must never violate: `maxEvidencedDepth` is computed
by prefix closure (never `max` of present rungs), and the label
`"self-assessed"` is in-band — a bundle that has been separated from its
label is an invalid bundle.

## The log

```typescript
export interface LogEntry { seq: number; ts: string; act: ActEvidence; prevHash: string; sig: string; }
// sig = hardware-held key signature over (seq||ts||canonical(act)||prevHash) — sign AT WRITE TIME.
// Anchor adapter posts the chain head to RFC3161/OTS/rekor; expiry gates use a monotonic counter + external TS.
```

Sign-at-write-time is not a style choice: a signature applied later proves
less, and under endpoint compromise the capture-time truth is exactly what is
at risk (see Threat model chapter).

## The verifier

`packages/verify` is deliberately dependency-free — target ~200 lines, no
kernel imports: input = bundle + chain + anchor receipt; output = verdict +
rejection reason. A tampered bundle must fail with a precise reason (golden
case E3). Its scope is **log integrity, not metric validity** — it is the
credibility floor, and it is never grown beyond that.

Source: IDZero OSS stack v0.1 §4 (2026-12-23).