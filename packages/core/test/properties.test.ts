import { test } from "node:test";
import assert from "node:assert/strict";
import { prefixDepth, maxPresentDepth, scoreAct } from "../src/index.ts";
import type { ActEvidence, Corroboration, DepthProfile, EvidencedRung } from "../src/types.ts";

const present = (source: string): { present: true; corroboration: Corroboration; source: string } => ({
  present: true,
  corroboration: "asserted",
  source,
});
const absent = (source = ""): { present: false; corroboration: Corroboration; source: string } => ({
  present: false,
  corroboration: "asserted",
  source,
});

const full = (fills: Partial<Record<EvidencedRung, ReturnType<typeof present>>>): DepthProfile => {
  const rung = (r: EvidencedRung) => fills[r] ?? absent();
  return { 1: rung(1), 2: rung(2), 3: rung(3), 4: rung(4), 5: rung(5), 6: rung(6) };
};

test("prefix closure vs max — the laundering counterexample", () => {
  // L1 and L4 evidenced, L2/L3 absent: the delegation-laundering profile.
  const profile = full({ 1: present("device-bound key"), 4: present("delegation credential") });
  assert.equal(prefixDepth(profile), 1, "prefix must stop at the L2 gap");
  assert.equal(maxPresentDepth(profile), 4, "max-aggregation (rejected) would read 4");
});

test("monotonicity — adding evidence never lowers depth", () => {
  const base = full({ 1: present("key") });
  const filled = full({ 1: present("key"), 2: present("binding"), 3: present("claim") });
  assert.ok(prefixDepth(filled) > prefixDepth(base));
  assert.equal(prefixDepth(base), 1);
  assert.equal(prefixDepth(filled), 3);
});

test("clamp — effect with zero evidence yields the full deficit", () => {
  const evidence: ActEvidence = {
    actId: "P-clamp",
    effectTier: 2,
    depth: full({}),
    gates: [],
  };
  const r = scoreAct(evidence);
  assert.equal(r.prefixDepth, 0);
  assert.equal(r.edm, 2);
});

test("label is bound in-band on every result", () => {
  const cases: ActEvidence[] = [
    { actId: "P1", effectTier: 1, depth: full({}), gates: [] },
    { actId: "P2", effectTier: 4, depth: full({ 1: present("k"), 4: present("d") }), gates: [] },
  ];
  for (const c of cases) {
    assert.equal(scoreAct(c).label, "self-assessed");
  }
});