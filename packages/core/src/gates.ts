import type { ActEvidence, GateResult } from "./types.ts";

/** Derived gate: authorization over an unbound key — docs/part1/delegation-laundering.md. */
export const GATE_AUTH_UNBOUND = "G-AUTH-UNBOUND";

/**
 * Gates derivable from the evidence profile alone. External gates (e.g. G2,
 * anchor discoverability — an external fact the profile cannot know) arrive
 * via ActEvidence.gates and are never derived here.
 */
export function deriveGates(evidence: ActEvidence): GateResult[] {
  const out: GateResult[] = [];
  const l4 = evidence.depth[4];
  const l2 = evidence.depth[2];
  if (l4 !== undefined && l4.present && (l2 === undefined || !l2.present)) {
    out.push({
      id: GATE_AUTH_UNBOUND,
      pass: false,
      reason: "authorization evidence (L4) over an unbound key (L2 absent) — delegation laundering",
    });
  }
  return out;
}

/** All gates that apply: external + derived. */
export function evaluateGates(evidence: ActEvidence): GateResult[] {
  return [...evidence.gates, ...deriveGates(evidence)];
}