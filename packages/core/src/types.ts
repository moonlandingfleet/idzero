/**
 * IDZero kernel types — pure, no I/O.
 * Construct source of truth: docs/part1/ladder.md and docs/part3/kernel.md.
 */

/** What the act does: 1 attribution · 2 assent · 3 authorization · 4 transaction. */
export type EffectTier = 1 | 2 | 3 | 4;

/** Persona-assurance evidence rungs. L0 = none evidenced. */
export type DepthTier = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Rungs that can carry evidence (L0 is the absence case). */
export type EvidencedRung = Exclude<DepthTier, 0>;

export type Corroboration = "asserted" | "externally-corroborated";

export interface RungEvidence {
  readonly present: boolean;
  readonly corroboration: Corroboration;
  /** Where the evidence came from; free-form locator. */
  readonly source: string;
}

export type DepthProfile = Readonly<Record<EvidencedRung, RungEvidence>>;

/** Knock-out rule outcome — underwriting semantics, docs/part1/gates.md. */
export interface GateResult {
  readonly id: string;
  readonly pass: boolean;
  readonly reason: string;
}

export interface ActEvidence {
  readonly actId: string;
  readonly effectTier: EffectTier;
  readonly depth: DepthProfile;
  /** Externally supplied gate outcomes (e.g. G2 anchor discoverability). */
  readonly gates: ReadonlyArray<GateResult>;
}