import type { DepthProfile, DepthTier, EvidencedRung } from "./types.ts";

const RUNGS: readonly EvidencedRung[] = [1, 2, 3, 4, 5, 6];

/**
 * Prefix closure (decision D21): depth = length of the longest CONTIGUOUSLY
 * evidenced prefix <L1..Lk>. The aggregator never takes max —
 * docs/part1/ladder.md. A gap at rung k stops the prefix below k, whatever
 * higher rungs carry (delegation laundering, docs/part1/delegation-laundering.md).
 */
export function prefixDepth(depth: DepthProfile): DepthTier {
  let d: DepthTier = 0;
  for (const rung of RUNGS) {
    const evidence = depth[rung];
    if (evidence !== undefined && evidence.present) {
      d = rung;
    } else {
      break;
    }
  }
  return d;
}

/**
 * The REJECTED aggregation, kept as a named counterexample for tests only.
 * max-aggregation lets high-rung evidence mask absent low-rung binding;
 * it must never be used for scoring.
 */
export function maxPresentDepth(depth: DepthProfile): DepthTier {
  let d: DepthTier = 0;
  for (const rung of RUNGS) {
    const evidence = depth[rung];
    if (evidence !== undefined && evidence.present) {
      d = rung;
    }
  }
  return d;
}