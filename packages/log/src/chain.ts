/**
 * Append-only hash-chained act log — pure logic, no I/O.
 *
 * Chain rules (P1, per docs/part3/threat-model.md and the OSS stack §4):
 *   - entryHash = SHA-256(canonicalJson({ seq, ts, act, prevHash }))
 *   - sig       = Ed25519 sign AT WRITE TIME over "IDZERO/LOG/ENTRY/V1/" + entryHash
 *   - prevHash  = previous entry's entryHash; genesis = 64 zeros
 *   - seq       = 1-based, contiguous, no gaps, no duplicates
 *
 * Honest boundary (do not oversell): the log detects tampering by anyone
 * without the signing key, and re-signing by a different key. An attacker
 * holding the live signing key can rewrite history undetectably at this
 * layer — that is what external anchoring of the chain head and
 * external corroboration are for (tutor delta: anchoring proves
 * existence-at-time-T, not truth of entries).
 */
import { createHash } from "node:crypto";
import type { ActEvidence } from "../../core/src/types.ts";
import { canonicalJson } from "./canonical.ts";
import { verifierFromPublicKeyPem, type LogSigner, type LogVerifier } from "./keys.ts";

export const GENESIS_PREV_HASH = "0".repeat(64);

const DOMAIN = "IDZERO/LOG/ENTRY/V1/";

/** What the author writes. */
export interface LogEntry {
  readonly seq: number;
  readonly ts: string;
  readonly act: ActEvidence;
}

/** What the chain stores: the entry plus its chain link, hash, and signature. */
export interface LogRecord extends LogEntry {
  readonly prevHash: string;
  readonly entryHash: string;
  /** Base64 Ed25519 signature over DOMAIN + entryHash. */
  readonly sig: string;
}

export function entryHashOf(seq: number, ts: string, act: ActEvidence, prevHash: string): string {
  const payload = canonicalJson({ seq, ts, act, prevHash });
  return createHash("sha256").update(payload, "utf8").digest("hex");
}

export function signatureInput(entryHash: string): Uint8Array {
  return new TextEncoder().encode(DOMAIN + entryHash);
}

/** Sign-at-write-time: hash the entry, sign the hash, return the record. */
export function signRecord(entry: LogEntry, prevHash: string, signer: LogSigner): LogRecord {
  const entryHash = entryHashOf(entry.seq, entry.ts, entry.act, prevHash);
  const sig = signer.sign(signatureInput(entryHash));
  return { ...entry, prevHash, entryHash, sig: Buffer.from(sig).toString("base64") };
}

export type RejectionCode =
  | "INVALID_ENTRY_SHAPE"
  | "GENESIS_PREV_HASH_INVALID"
  | "PREV_HASH_MISMATCH"
  | "SEQ_NONMONOTONIC"
  | "DUPLICATE_SEQ"
  | "SEQ_GAP"
  | "ENTRY_HASH_MISMATCH"
  | "BAD_SIGNATURE"
  | "HEAD_MISMATCH";

export interface ChainRejection {
  readonly ok: false;
  readonly code: RejectionCode;
  readonly seq: number | null;
  readonly detail: string;
}

export interface ChainVerified {
  readonly ok: true;
  readonly length: number;
  readonly head: string | null;
}

export type ChainVerification = ChainVerified | ChainRejection;

const HEX64 = /^[0-9a-f]{64}$/;

function shapeValid(r: unknown): r is LogRecord {
  if (r === null || typeof r !== "object") return false;
  const x = r as Record<string, unknown>;
  return (
    Number.isInteger(x["seq"]) &&
    (x["seq"] as number) >= 1 &&
    typeof x["ts"] === "string" &&
    (x["ts"] as string).length > 0 &&
    typeof x["act"] === "object" &&
    x["act"] !== null &&
    typeof x["prevHash"] === "string" &&
    HEX64.test(x["prevHash"] as string) &&
    typeof x["entryHash"] === "string" &&
    HEX64.test(x["entryHash"] as string) &&
    typeof x["sig"] === "string" &&
    (x["sig"] as string).length > 0
  );
}

/**
 * Walk the chain from genesis and verify every rule. Returns the first
 * violation with a precise reason, or the verified head.
 */
export function verifyChain(records: readonly LogRecord[], verifier: LogVerifier): ChainVerification {
  let prevHash = GENESIS_PREV_HASH;
  for (let i = 0; i < records.length; i++) {
    const r = records[i];
    if (!shapeValid(r)) {
      return {
        ok: false,
        code: "INVALID_ENTRY_SHAPE",
        seq: r !== null && typeof r === "object" && Number.isInteger((r as { seq?: unknown }).seq)
          ? (r as { seq: number }).seq
          : null,
        detail: `record at index ${i} does not have the required LogRecord shape`,
      };
    }
    const expectedSeq = i + 1;
    if (r.seq !== expectedSeq) {
      const previousSeq = i === 0 ? 0 : records[i - 1].seq;
      const code: RejectionCode =
        r.seq < expectedSeq
          ? r.seq === previousSeq
            ? "DUPLICATE_SEQ"
            : "SEQ_NONMONOTONIC"
          : "SEQ_GAP";
      return {
        ok: false,
        code,
        seq: r.seq,
        detail: `expected seq ${expectedSeq}, found ${r.seq}`,
      };
    }
    if (r.prevHash !== prevHash) {
      return i === 0
        ? {
            ok: false,
            code: "GENESIS_PREV_HASH_INVALID",
            seq: r.seq,
            detail: `genesis record must have prevHash ${GENESIS_PREV_HASH}, found ${r.prevHash}`,
          }
        : {
            ok: false,
            code: "PREV_HASH_MISMATCH",
            seq: r.seq,
            detail: `prevHash ${r.prevHash} does not link to previous entryHash ${prevHash}`,
          };
    }
    const recomputed = entryHashOf(r.seq, r.ts, r.act, r.prevHash);
    if (recomputed !== r.entryHash) {
      return {
        ok: false,
        code: "ENTRY_HASH_MISMATCH",
        seq: r.seq,
        detail: `stored entryHash ${r.entryHash} does not match recomputed ${recomputed} — entry content was altered after signing`,
      };
    }
    if (!verifier.verify(signatureInput(r.entryHash), Buffer.from(r.sig, "base64"))) {
      return {
        ok: false,
        code: "BAD_SIGNATURE",
        seq: r.seq,
        detail: `signature at seq ${r.seq} does not verify under the log public key`,
      };
    }
    prevHash = r.entryHash;
  }
  return {
    ok: true,
    length: records.length,
    head: records.length > 0 ? records[records.length - 1].entryHash : null,
  };
}

/**
 * Truncation check: verify the chain, then compare its head against a
 * recorded/anchored head. Without an external head reference, cutting the
 * tail is indistinguishable from a shorter chain — that is the anchor's job.
 */
export function verifyAgainstHead(
  verification: ChainVerification,
  expectedHead: string | null,
): ChainVerification {
  if (!verification.ok) return verification;
  if (verification.head !== expectedHead) {
    return {
      ok: false,
      code: "HEAD_MISMATCH",
      seq: null,
      detail: `chain head ${verification.head ?? "null"} does not match recorded/anchored head ${expectedHead ?? "null"}`,
    };
  }
  return verification;
}

/**
 * Append-only write path: validate the new entry against the current chain,
 * sign at write time, and refuse to produce a record the chain would reject.
 */
export function appendToChain(
  existing: readonly LogRecord[],
  entry: LogEntry,
  signer: LogSigner,
): LogRecord {
  const expectedSeq = existing.length + 1;
  if (entry.seq !== expectedSeq) {
    throw new Error(`append rejected: expected seq ${expectedSeq}, got ${entry.seq}`);
  }
  const last = existing[existing.length - 1];
  const prevHash = last ? last.entryHash : GENESIS_PREV_HASH;
  const record = signRecord(entry, prevHash, signer);
  const check = verifyChain([...existing, record], verifierFromPublicKeyPem(signer.publicKeyPem));
  if (!check.ok) {
    throw new Error(`append rejected: ${check.code} at seq ${check.seq}: ${check.detail}`);
  }
  return record;
}