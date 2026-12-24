import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { ActEvidence } from "../../core/src/types.ts";
import {
  appendToChain,
  canonicalJson,
  entryHashOf,
  generateSigningKey,
  signatureInput,
  signerFromPrivateKeyPem,
  verifyChain,
  verifierFromPublicKeyPem,
  type LogEntry,
  type LogRecord,
} from "../src/index.ts";

const TEST_VECTORS = join(fileURLToPath(import.meta.url), "../../../..", "test-vectors");

function fixtureAct(name: string): ActEvidence {
  const file = readFileSync(join(TEST_VECTORS, name), "utf8");
  return (JSON.parse(file) as { act: ActEvidence }).act;
}

const TS = "2026-12-24T00:00:00Z";

/** Mutable view for the deliberate-tampering tests (chain types are readonly by design). */
type MutableRecord = { -readonly [K in keyof LogRecord]: LogRecord[K] };

test("property: canonicalization is insertion-order independent and recursive", () => {
  const a = { b: 1, a: { d: 2, c: [3, { f: 4, e: 5 }] } };
  const b = { a: { c: [3, { e: 5, f: 4 }], d: 2 }, b: 1 };
  assert.equal(canonicalJson(a), canonicalJson(b));
  assert.equal(canonicalJson(a), '{"a":{"c":[3,{"e":5,"f":4}],"d":2},"b":1}');
});

test("property: array order is preserved by canonicalization (gates are ordered)", () => {
  const act = fixtureAct("E1-pass.json");
  const withGates: ActEvidence = { ...act, gates: [{ id: "G1", pass: true, reason: "" }, { id: "G2", pass: false, reason: "x" }] };
  const reordered: ActEvidence = { ...act, gates: [{ id: "G2", pass: false, reason: "x" }, { id: "G1", pass: true, reason: "" }] };
  assert.notEqual(canonicalJson(withGates), canonicalJson(reordered));
});

test("property: entry hash binds every field (seq, ts, act, prevHash)", () => {
  const act = fixtureAct("E1-pass.json");
  const base = entryHashOf(1, TS, act, "0".repeat(64));
  assert.notEqual(base, entryHashOf(2, TS, act, "0".repeat(64)));
  assert.notEqual(base, entryHashOf(1, TS + "0", act, "0".repeat(64)));
  assert.notEqual(base, entryHashOf(1, TS, { ...act, actId: "other" }, "0".repeat(64)));
  assert.notEqual(base, entryHashOf(1, TS, act, "1".repeat(64)));
  // Determinism: same inputs, same hash.
  assert.equal(base, entryHashOf(1, TS, structuredClone(act), "0".repeat(64)));
});

test("property: reordered intact records are rejected (order is load-bearing)", () => {
  const { privateKeyPem, publicKeyPem } = generateSigningKey();
  const signer = signerFromPrivateKeyPem(privateKeyPem);
  const entries: LogEntry[] = [1, 2, 3].map((seq) => ({ seq, ts: TS, act: fixtureAct("E1-pass.json") }));
  const records: LogRecord[] = [];
  for (const entry of entries) records.push(appendToChain(records, entry, signer));
  const swapped = structuredClone(records);
  const tmp = swapped[1];
  swapped[1] = swapped[2];
  swapped[2] = tmp;
  const result = verifyChain(swapped, verifierFromPublicKeyPem(publicKeyPem));
  assert.equal(result.ok, false);
  if (result.ok) return;
  // After swapping, index 1 holds seq 3 where seq 2 is expected.
  assert.equal(result.code, "SEQ_GAP");
});

test("boundary: an attacker holding the signing key can rewrite history undetectably — anchoring is the answer", () => {
  // This test documents an honest limitation, not desired behavior. The log
  // proves integrity against everyone WITHOUT the key; the key holder can
  // re-sign a rewritten chain and only an external anchor of the head, or
  // external corroboration of entries, exposes it (tutor delta: anchoring
  // proves existence-at-time-T, not truth).
  const { privateKeyPem, publicKeyPem } = generateSigningKey();
  const signer = signerFromPrivateKeyPem(privateKeyPem);
  const records: LogRecord[] = [];
  for (const seq of [1, 2, 3]) {
    records.push(appendToChain(records, { seq, ts: TS, act: fixtureAct("E1-pass.json") }, signer));
  }
  const rewritten = structuredClone(records) as MutableRecord[];
  const act = rewritten[1].act as unknown as { actId: string };
  act.actId = "lie-at-capture-time";
  rewritten[1].entryHash = entryHashOf(rewritten[1].seq, rewritten[1].ts, rewritten[1].act, rewritten[1].prevHash);
  for (let i = 2; i < rewritten.length; i++) {
    rewritten[i].prevHash = rewritten[i - 1].entryHash;
    rewritten[i].entryHash = entryHashOf(rewritten[i].seq, rewritten[i].ts, rewritten[i].act, rewritten[i].prevHash);
  }
  // The attacker re-signs with the genuine key: the chain verifies.
  for (let i = 0; i < rewritten.length; i++) {
    rewritten[i].sig = Buffer.from(signer.sign(signatureInput(rewritten[i].entryHash))).toString("base64");
  }
  const result = verifyChain(rewritten, verifierFromPublicKeyPem(publicKeyPem));
  assert.equal(result.ok, true, "boundary: key-holder rewrite verifies — this is why the head must be anchored externally");
});

test("property: signatures are deterministic and verify under the matching public key only", () => {
  const a = generateSigningKey();
  const b = generateSigningKey();
  const signerA = signerFromPrivateKeyPem(a.privateKeyPem);
  const data = new TextEncoder().encode("same bytes");
  const sig1 = signerA.sign(data);
  const sig2 = signerA.sign(data);
  assert.deepEqual(sig1, sig2);
  const verifierA = verifierFromPublicKeyPem(a.publicKeyPem);
  const verifierB = verifierFromPublicKeyPem(b.publicKeyPem);
  assert.equal(verifierA.verify(data, sig1), true);
  assert.equal(verifierB.verify(data, sig1), false);
});