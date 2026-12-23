import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { scoreAct } from "../src/index.ts";
import type { ActEvidence } from "../src/types.ts";

const fixturesDir = fileURLToPath(new URL("../../../test-vectors/", import.meta.url));

interface Fixture {
  case: string;
  name: string;
  scored: boolean;
  act?: ActEvidence;
  expected: Record<string, unknown>;
}

function load(name: string): Fixture {
  return JSON.parse(readFileSync(path.join(fixturesDir, name), "utf8")) as Fixture;
}

test("E1 — clean PASS scores 0 with no flags", () => {
  const f = load("E1-pass.json");
  assert.equal(f.scored, true);
  const r = scoreAct(f.act!);
  assert.equal(r.prefixDepth, f.expected.prefixDepth);
  assert.equal(r.edm, f.expected.edm);
  assert.equal(r.capped, f.expected.capped);
  assert.deepEqual(r.cappedByGates, f.expected.cappedByGates);
  assert.equal(r.label, f.expected.label);
});

test("E2 — gate G2 fails: capped, deficit flagged (reference case)", () => {
  const f = load("E2-gate-cap.json");
  assert.equal(f.scored, true);
  const r = scoreAct(f.act!);
  assert.equal(r.prefixDepth, f.expected.prefixDepth);
  assert.equal(r.edm, f.expected.edm);
  assert.equal(r.capped, f.expected.capped);
  assert.deepEqual(r.cappedByGates, f.expected.cappedByGates);
});

test("E4 — delegation laundering: prefix stops at L1, knock-out fires", () => {
  const f = load("E4-delegation-laundering.json");
  assert.equal(f.scored, true);
  const r = scoreAct(f.act!);
  assert.equal(r.prefixDepth, f.expected.prefixDepth);
  assert.equal(r.edm, f.expected.edm);
  assert.equal(r.capped, f.expected.capped);
  assert.deepEqual(r.cappedByGates, f.expected.cappedByGates);
});

test("E3 — tampered bundle is not scored by the kernel (verifier boundary, P4)", () => {
  const f = load("E3-tampered.json");
  assert.equal(f.scored, false);
  assert.equal((f.expected as { notScored: boolean }).notScored, true);
});