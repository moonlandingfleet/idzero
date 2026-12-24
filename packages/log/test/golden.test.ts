import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { ActEvidence } from "../../core/src/types.ts";
import {
  GENESIS_PREV_HASH,
  appendToChain,
  entryHashOf,
  generateSigningKey,
  signatureInput,
  verifyAgainstHead,
  verifyChain,
  FileLogStore,
  signerFromPrivateKeyPem,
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

function entriesFromFixtures(): LogEntry[] {
  return ["E1-pass.json", "E2-gate-cap.json", "E3-tampered.json", "E4-delegation-laundering.json"].map(
    (name, i) => ({ seq: i + 1, ts: TS, act: fixtureAct(name) }),
  );
}

/** Mutable view for the deliberate-tampering tests (chain types are readonly by design). */
type MutableRecord = { -readonly [K in keyof LogRecord]: LogRecord[K] };

function buildChain(): { records: LogRecord[]; publicKeyPem: string } {
  const { privateKeyPem, publicKeyPem } = generateSigningKey();
  const signer = signerFromPrivateKeyPem(privateKeyPem);
  const records: LogRecord[] = [];
  for (const entry of entriesFromFixtures()) {
    records.push(appendToChain(records, entry, signer));
  }
  return { records, publicKeyPem };
}

test("golden: append four fixture acts, chain verifies, head is stable", () => {
  const { records, publicKeyPem } = buildChain();
  const verifier = verifierFromPublicKeyPem(publicKeyPem);
  const result = verifyChain(records, verifier);
  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.length, 4);
  assert.equal(result.head, records[3].entryHash);
  assert.equal(records[0].prevHash, GENESIS_PREV_HASH);
  for (let i = 1; i < 4; i++) {
    assert.equal(records[i].prevHash, records[i - 1].entryHash);
  }
});

test("golden: E3-style tampered past entry is rejected with precise reason at seq 3", () => {
  const { records, publicKeyPem } = buildChain();
  const tampered = structuredClone(records) as MutableRecord[];
  // E3 fixture: integrity failure at seq 3 — the tampering lives in the chain.
  const act = tampered[2].act as unknown as { depth: Record<string, { source: string }> };
  act.depth["3"]!.source = "tampered after signing";
  const result = verifyChain(tampered, verifierFromPublicKeyPem(publicKeyPem));
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "ENTRY_HASH_MISMATCH");
  assert.equal(result.seq, 3);
});

test("golden: tamper with recomputed hash but wrong signing key is rejected (BAD_SIGNATURE)", () => {
  const { records, publicKeyPem } = buildChain();
  const tampered = structuredClone(records) as MutableRecord[];
  const act = tampered[1].act as unknown as { depth: Record<string, { source: string }> };
  act.depth["1"]!.source = "rewritten by someone without the key";
  tampered[1].entryHash = entryHashOf(tampered[1].seq, tampered[1].ts, tampered[1].act, tampered[1].prevHash);
  // Re-link the rest of the chain to the forged hash so only the signature fails.
  for (let i = 2; i < tampered.length; i++) {
    tampered[i].prevHash = tampered[i - 1].entryHash;
    tampered[i].entryHash = entryHashOf(tampered[i].seq, tampered[i].ts, tampered[i].act, tampered[i].prevHash);
  }
  const result = verifyChain(tampered, verifierFromPublicKeyPem(publicKeyPem));
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "BAD_SIGNATURE");
  assert.equal(result.seq, 2);
});

test("golden: removed middle entry is rejected (SEQ_GAP)", () => {
  const { records, publicKeyPem } = buildChain();
  const truncated = records.filter((_, i) => i !== 1);
  const result = verifyChain(truncated, verifierFromPublicKeyPem(publicKeyPem));
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "SEQ_GAP");
  assert.equal(result.seq, 3);
});

test("golden: broken chain link is rejected (PREV_HASH_MISMATCH)", () => {
  const { records, publicKeyPem } = buildChain();
  const broken = structuredClone(records) as MutableRecord[];
  broken[2].prevHash = "f".repeat(64);
  const result = verifyChain(broken, verifierFromPublicKeyPem(publicKeyPem));
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "PREV_HASH_MISMATCH");
  assert.equal(result.seq, 3);
});

test("golden: tampered genesis prevHash is rejected (GENESIS_PREV_HASH_INVALID)", () => {
  const { records, publicKeyPem } = buildChain();
  const broken = structuredClone(records) as MutableRecord[];
  broken[0].prevHash = "a".repeat(64);
  const result = verifyChain(broken, verifierFromPublicKeyPem(publicKeyPem));
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "GENESIS_PREV_HASH_INVALID");
  assert.equal(result.seq, 1);
});

test("golden: tail truncation is detected against a recorded head (HEAD_MISMATCH)", () => {
  const { records, publicKeyPem } = buildChain();
  const verifier = verifierFromPublicKeyPem(publicKeyPem);
  const full = verifyChain(records, verifier);
  assert.equal(full.ok, true);
  if (!full.ok) return;

  // Against the true head: accepted.
  assert.equal(verifyAgainstHead(full, full.head).ok, true);

  // Against a stale/anchored head: the cut tail is exposed.
  const cut = verifyAgainstHead(full, "b".repeat(64));
  assert.equal(cut.ok, false);
  if (cut.ok) return;
  assert.equal(cut.code, "HEAD_MISMATCH");
});

test("golden: appendToChain refuses wrong seq and duplicate seq", () => {
  const { privateKeyPem } = generateSigningKey();
  const signer = signerFromPrivateKeyPem(privateKeyPem);
  const act = fixtureAct("E1-pass.json");
  const first = appendToChain([], { seq: 1, ts: TS, act }, signer);
  assert.throws(() => appendToChain([first], { seq: 3, ts: TS, act }, signer), /expected seq 2, got 3/);
  assert.throws(() => appendToChain([first], { seq: 1, ts: TS, act }, signer), /expected seq 2, got 1/);
});

test("golden: FileLogStore round-trips and the stored file re-verifies", () => {
  const dir = mkdtempSync(join(tmpdir(), "idzero-log-"));
  try {
    const path = join(dir, "act-log.jsonl");
    const { privateKeyPem, publicKeyPem } = generateSigningKey();
    const signer = signerFromPrivateKeyPem(privateKeyPem);
    const store = new FileLogStore(path);
    const records: LogRecord[] = [];
    for (const entry of entriesFromFixtures()) {
      const record = appendToChain(records, entry, signer);
      store.append(record);
      records.push(record);
    }
    const loaded = store.readAll();
    assert.equal(loaded.length, 4);
    const result = verifyChain(loaded, verifierFromPublicKeyPem(publicKeyPem));
    assert.equal(result.ok, true);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("golden: signature input is domain-separated (raw entryHash signature fails)", () => {
  const { privateKeyPem, publicKeyPem } = generateSigningKey();
  const signer = signerFromPrivateKeyPem(privateKeyPem);
  const record = appendToChain([], { seq: 1, ts: TS, act: fixtureAct("E1-pass.json") }, signer);
  const forged = { ...record, sig: Buffer.from(signer.sign(new TextEncoder().encode(record.entryHash))).toString("base64") };
  const result = verifyChain([forged], verifierFromPublicKeyPem(publicKeyPem));
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.code, "BAD_SIGNATURE");
});