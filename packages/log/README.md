# @idzero/log — append-only hash-chained act log

P1 of the IDZero stack. Every scored act is written into a chain where each
entry commits to its predecessor, and every entry is signed **at write time**.
Tampering with any past entry, reordering, deleting, or cutting the tail
against a recorded head is rejected with a precise reason.

## Chain rules

- `entryHash = SHA-256(canonicalJson({ seq, ts, act, prevHash }))`
- `sig = Ed25519("IDZERO/LOG/ENTRY/V1/" + entryHash)` — sign at write time
- `prevHash` = previous entry's `entryHash`; genesis = 64 zeros
- `seq` = 1-based, contiguous, no gaps, no duplicates
- Canonical JSON: recursive key sort, compact, UTF-8 — same value, same bytes

## Rejection codes

| Code | Meaning |
|---|---|
| `INVALID_ENTRY_SHAPE` | record missing/malformed required fields |
| `GENESIS_PREV_HASH_INVALID` | first record not linked to genesis |
| `PREV_HASH_MISMATCH` | entry does not link to its predecessor |
| `SEQ_NONMONOTONIC` / `DUPLICATE_SEQ` / `SEQ_GAP` | sequence violations |
| `ENTRY_HASH_MISMATCH` | content altered after signing (the E3 case) |
| `BAD_SIGNATURE` | signature invalid under the log public key |
| `HEAD_MISMATCH` | chain head differs from a recorded/anchored head |

## Honest boundary

The log detects tampering by anyone **without** the signing key, and
re-signing by a **different** key. An attacker holding the live signing key
can rewrite history undetectably at this layer — that is what external
anchoring of the chain head (P1 follow-up: `packages/anchor`, RFC 3161 /
OpenTimestamps / Rekor) and external corroboration are for. Anchoring proves
existence-at-time-T, not truth of entries. See `docs/part3/threat-model.md`.

## Hardware seam

`LogSigner` / `LogVerifier` are two-method interfaces. P1 ships software
Ed25519 keys (Node crypto, zero runtime dependencies); a PKCS#11 / HSM /
secure-element signer implements the same interface and drops in without
touching chain logic. The ceremony (key generation, public root key export,
independent fetch from another device/network) is the P1 exit criterion —
runbook: `docs/part3/ceremony.md`.

## Usage

```typescript
import { generateSigningKey, signerFromPrivateKeyPem, verifierFromPublicKeyPem, appendToChain, verifyChain, FileLogStore } from "@idzero/log";

const { privateKeyPem, publicKeyPem } = generateSigningKey(); // ceremony: export publicKeyPem, fetch it independently
const signer = signerFromPrivateKeyPem(privateKeyPem);
const store = new FileLogStore("./act-log.jsonl");

const record = appendToChain(store.readAll(), { seq: 1, ts: new Date().toISOString(), act }, signer);
store.append(record);

const verdict = verifyChain(store.readAll(), verifierFromPublicKeyPem(publicKeyPem));
// { ok: true, length, head } | { ok: false, code, seq, detail }
```

## Tests

```
node --test packages/log/test/golden.test.ts packages/log/test/properties.test.ts
```

Golden tests cover the E3 tampered-bundle fixture as a **real rejection**
(`ENTRY_HASH_MISMATCH` at seq 3) — the case the kernel could only document in
P0. Property tests cover canonicalization determinism, hash field-binding,
order sensitivity, and the documented key-holder boundary.