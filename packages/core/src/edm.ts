import { prefixDepth } from "./prefix.ts";
import { evaluateGates } from "./gates.ts";
import type { ActEvidence, DepthTier } from "./types.ts";

export interface EDMResult {
  /**
   * effect − prefixDepth, clamped ≥ 0. An INDEX with stipulated weights —
   * never a measurement (docs/part1/gates.md).
   */
  readonly edm: number;
  /** True when any knock-out gate failed; caps the tier display downstream. */
  readonly capped: boolean;
  readonly cappedByGates: string[];
  readonly prefixDepth: DepthTier;
  /** Bound in-band: a bundle separated from its label is invalid. */
  readonly label: "self-assessed";
}

/**
 * P0 gate semantics: gates never alter the arithmetic and never raise EDM —
 * they constrain interpretation (flag + cap). No drag rule changes `raw` in
 * P0; any future drag rule is a versioned gate decision, not silent arithmetic.
 */
export function scoreAct(evidence: ActEvidence): EDMResult {
  const depth = prefixDepth(evidence.depth);
  const raw = evidence.effectTier - depth;
  const gates = evaluateGates(evidence);
  const failed = gates.filter((g) => !g.pass);
  return {
    edm: Math.max(0, raw),
    capped: failed.length > 0,
    cappedByGates: failed.map((g) => g.id),
    prefixDepth: depth,
    label: "self-assessed",
  };
}