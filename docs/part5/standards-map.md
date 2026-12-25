# Standards Map: What a Quorum Signing Protocol Implements, and What Backs It

This chapter maps a multi-device, quorum-based signer-authentication protocol onto published standards, groups the relevant open-source landscape by function, and ranks what actually backs the system's identity claims today. It adapts the research notes recorded on 2026-12-22. Verification tags from the source are preserved: **[V-local]** = read directly from a primary local file; **[V-2nd]** = secondary source, needs primary verification; **[U]** = unverified; **[X]** = wrong as currently stated.

---

## 1. The mechanism, stated precisely

The reference implementation under study is a small authentication server (`tooling/auth/server.py`, 24,212 B) and a device-side browser script (`static/app.js`, 5,373 B). **[V-local]**

**Device side.** Every device's Ed25519 keypair is generated in the browser and lives in `localStorage`. The private half never leaves the browser profile; the server never sees it:

```
app.js:39   const kp = nacl.sign.keyPair();   // born here, never uploaded
app.js:43   saveDevice({ id: r.id, name, secret: b64(kp.secretKey), pubkey });
app.js:62   const sig = b64(nacl.sign.detached(msg, sk));
```

**Server side.** The server issues a challenge, verifies signatures against enrolled public keys, gates on a knowledge factor, rate-limits, and writes a sealed artifact per decision:

```
server.py:123  # The challenge is SHA-512 (tweetnacl's nacl.hash is SHA-512; must match the browser exactly)
server.py:124  # The payload itself is SHA-256 of the bytes being approved
server.py:146  vk = nacl.signing.VerifyKey(unb64(dev["pubkey"]))
server.py:148  vk.verify(challenge(req), unb64(signature_b64))
server.py:269  derived = hashlib.pbkdf2_hmac("sha256", pin, bytes.fromhex(auth["pin_salt"]), 100_000, 32)
server.py:61   RATE_LIMITS = {"approve": 10, "enroll": 5, "bad_sig": 5, "bad_pin": 5}
server.py:370  cmd_finalize → "has not reached quorum" guard → seals/<R>.json
server.py:449  cmd_selftest
```

**The ceremony:** a request is created with a tier, a quorum, a title, and a SHA-256 payload hash. Each approver device signs `SHA-512(request)` with its own Ed25519 secret key, plus the principal's PIN. The server verifies each signature against that device's enrolled public key. At quorum, `finalize` writes a durable `seals/Rn.json` containing the challenge hash, the payload hash, and the collected signatures.

In summary, the mechanism is a **k-of-n Ed25519 quorum over device-bound keys**, with a knowledge-factor gate (PIN, PBKDF2 100k iterations), rate limiting, append-only access/breach logging, and a sealed durable artifact per decision. That is a coherent design, not an ad hoc one.

### Properties that must be named honestly

1. **Trust-on-first-use.** No certificate, no CA, no attestation. A public key is trusted because the principal enrolled it.
2. **The server is the arbiter.** Device keys are unforgeable, but the server chooses what the challenge covers, whether quorum is reached, and what is finalized. The gate is honest, not outsider-verifiable.
3. **The strongest part is the seal artifact.** `seals/R3.json` (1,458 B, 3 signatures) and `seals/R6.json` (1,150 B, 2 signatures) are real, re-verifiable records. Their weakness is not the cryptography; it is that no published root public key exists (§4 below).
4. **A known defect: one device class is a credential, not a box.** The device script stores the secret in `localStorage`, so a second browser profile on the same physical machine produces a second "device". Two registry entries can be one laptop; a Tier-2 quorum (2 of 3) can therefore close on a single physical device. **[V-local]**

---

## 2. Where the protocol maps onto public standards

| Mechanism in the protocol | Public standard naming the same thing | Status |
|---|---|---|
| Device-bound Ed25519 keypair per approver | IETF **Agent Authenticator** draft; FIDO2/WebAuthn resident credentials | draft / final |
| Signature over a challenge derived from the exact payload | **challenge–response binding** (core of WebAuthn; RFC 9126 ACME replay defence) | final |
| `seals/Rn.json` = decision + signatures + hashes | **W3C VCDM 2.0** verifiable presentation; C2PA assertion | final / final |
| Making a decision re-verifiable after the fact | **RFC 3161** timestamp token; OpenTimestamps | final |
| A root that accredits downstream keys | **OpenID Federation 1.0** Trust Anchor → Entity Statements; eIDAS trusted lists | final / regulation |
| Strike-through revocation, never delete | **W3C DID Core** + revocation registries; CRL/OCSP pattern | final |
| `did:key` derived from the published root key | **did:key** method (W3C) | final |
| "How sure are we it is the signer" | **NIST SP 800-63-4 ★** (Final July 2025, DOI 10.6028/NIST.SP.800-63-4), AAL1/AAL2/AAL3 — 63-3 superseded (was tagged [X] "not published"; corrected 2026-12-25) | final |

---

## 3. The open-source landscape, grouped by what it would change

Nothing installed; grouped by function.

**A. Libraries the system already runs**

- **PyNaCl** (`pynacl`) → libsodium. Study `crypto_sign_ed25519_sk_to_pk`: recovering the public half from the encrypted secret key is precisely the fix for the unpublished-root gap (§4).
- **TweetNaCl.js** — already in `static/app.js`.
- **libsodium** itself.

**B. Identity and credentials (the interop layer)**

- **Hyperledger Identix** — W3C VCDM issuer/verifier with OpenID4VCI / OpenID4VP.
- **Digital Bazaar** `vc-data-model`, `credentials` — reference VCDM implementations.
- **Spruce ID** `didkit`, `credential-status` — DID methods and revocation.
- Any **did:key** implementation — for the root.
- Read once: **W3C DID Core**, **W3C VCDM 2.0**.

**C. Federation / trust anchors — the closest public analogue to a private consortium**

- **OpenID Federation 1.0** reference implementations (Sunscrape `pre-authorization-request`, Swedish e-legitimation federation code).
- **Keycloak** — a mature IdP, useful to see how trust chains are actually operated.
- **OpenID4VP / OpenID4VCI** reference stacks.

**D. Workload identity — the agents themselves**

- **SPIFFE / SPIRE** — short-lived, attested identity for a running workload.
- **Sigstore / cosign** — sign artifacts into a public transparency log.
- **minisign** — simple sign/verify. **[X]** The project's C1 charter Article 5 names minisign; the actual `sign.py` produces a raw 64-byte Ed25519 detached signature. Different format, different tool — the charter text must be corrected.

**E. Provenance and date-certain (the IP question)**

- **opentimestamps-client** (`ots`) — the project's own `kit/ip/stamp.py` already prints the exact sequence.
- **C2PA** toolkits (`c2pa-python`, `c2pa-rs`).
- **RFC 3161 TSA clients** — tokens already obtained from FreeTSA, GlobalSign, Sectigo, Entrust, DigiCert, Apple and GitHub. **[V-local]** The work is done; it has not been connected to the ledger.
- **Git commit signing** (GPG or SSH) — the cheapest publicly checkable chain already owned.

**F. Evidence integrity (the audit spine)**

- **TUF (theupdateframework)** — how mature projects protect metadata from tampering; directly relevant to a `MANIFEST.sha256` file.
- Merkle tooling (`merkletools`, or plain `hashlib`) — a tree over the corpus instead of a flat list.
- Certificate Transparency concepts — the pattern for "append-only, publicly auditable".

**G. Standards bodies to read once (not software)**

W3C (DID Core, VCDM), IETF (OIDC/OAuth, Agent Authenticator draft), ISO/IEC JTC 1/SC 27 (identity and pseudonymity), IEEE SA (P3863 / P3864 **[U]** — unverified), NIST.

---

## 4. What is actually backing the system, ranked

**Strong — real and checkable today**

1. `seals/R3.json` and `seals/R6.json` — Ed25519 signatures over a SHA-512 challenge. **[V-local]**
2. Four `.sig` files (CARTAS-PATENTES, CONSTITUTION, MATRIX, IDENTITY), 64 bytes each. **[V-local]**
3. `MANIFEST.sha256` — nine law files hashed. **[V-local]**
4. Append-only records: `LEDGER.md`, `access.log`, `breach.log`, `ledger.jsonl`. **[V-local]**
5. The PIN knowledge factor — PBKDF2 100k + 16-byte salt. **[V-local]**
6. Downloaded primary texts: Reg (EU) 2024/1183, Reg 910/2014, SAPI pages, seven TSA tokens. **[V-local]**

**Medium — real but self-referential**

7. Device public keys recorded in the ledger — verifiable only if the ledger is accepted.
8. A public GitHub witness repository — genuine, **but 18 commits unpushed**; the remote tip lags the local one. The witness cited as a seal-of-publication is stale. **[V-local]**

**Weak — the load-bearing gap**

9. **The root public key file does not exist.** Only `root_sk.enc` (88 B) is present. The four `.sig` files and the root portion of every seal are unverifiable by anyone but the holder of the secret. A verify script that promises "anyone can verify from the ledger, forever" reports BLOCKED today. **[V-local]**

**Absent — nothing backs these yet**

10. Legal standing of the office as an entity: nothing. Its own charter says the office is not a person.
11. A patent: nothing has been filed, anywhere.
12. Third-party recognition of the signer's authority: none.

**One sentence:** the chain is technically genuine and institutionally unwitnessed. Publishing the public key, pushing the commits, and registering the code with the national copyright registry are three acts — all of the principal's, none expensive — that turn internal proof into external proof.

---

## 5. Patents and standardization: two separate answers

### Count 1 — no standard makes a patent exist

Patents are national grants. What is standardized is *form, classification and clock*:

- **PCT** — one filing, up to ~150 contracting states, but it **never grants**; it buys 30/31 months to enter national phases. **[V-local]**
- **Paris Convention** — 12-month priority from a first filing.
- **TRIPS/ADPIC** — minimum substantive rules members must implement.
- **Strasbourg Arrangement (IPC)** — the classification standard.

So the standardized object is the filing format and the priority clock, not the authority of any signing office.

### Count 2 — the office cannot be the applicant, and does not need to be

```
office       = an institution constituted by letters patent (its own charter)
patent       = a grant to an inventor; inventorship requires a natural person
               Thaler v. Vidal (Fed. Cir. 2022); EPO J 8/2023
C1 Art. 1    = rights vest in a natural person
C1 Art. 3    = only the principal's signature moves title
```

The correct construction, technically:

```
Inventorship   : a natural person — mandatory, non-substitutable
Ownership      : that person, then assigned in writing to whatever vehicle
                 is created (35 U.S.C. §261 requires a written assignment)
Attribution    : the natural person — in Venezuela moral rights are
                 IRRENUNCIABLE, unlimited in time
                 ("son irrenunciables y no pueden cederse") **[V-local]**
Execution      : the signing office drafts, evidences, queues, files on instruction
Authorization  : the principal's signature on the root key — never delegated
```

Because paternity of an invention cannot be transferred and has no time limit, the attribution cannot drift to the tool: the law refuses to sever it. **[V-local]**

### What can be standardized, with the test and the artifact for each claim

| Claim to make | Standard | Conformance test | Artifact produced |
|---|---|---|---|
| "I hold the root" | did:key (W3C) | verify a signature via `did:key` from the published public key | verification transcript |
| "My law existed at time T" | RFC 3161 / OpenTimestamps | `ots verify` on each law hash | `.tsr` token / OTS calendar proof (seven already held) |
| "This decision was authorized" | VCDM-style presentation | re-verify `seals/Rn.json` against enrolled public keys | verify report |
| "This agent acted under a mandate" | SPIFFE attestation / IETF Agent Authenticator | agent presents a short-lived attestation bound to a mandate id | attestation record |
| "This code is mine, dated" | national registry + sha256 | registry certificate against the ledger row | registration certificate |
| "My claim is a mechanism, not a business method" | registry / EPO / USPTO subject-matter screens | claim written as mechanism; exclusion screen written down | claim set + screen memo |

### The ordered technical sequence

1. **Publish the root public half.** Derive it from `root_sk.enc` with libsodium `crypto_sign_ed25519_sk_to_pk`; write the public key file; print the `did:key`. It needs the holder's passphrase. After this, the seal-verification script exits 0 instead of BLOCKED.
2. **Publish the witness.** Push the unpushed commits so the public mirror is current. Any push must be preceded by moving live tokens out of tooling directories — publication is irreversible. **[V-local]**
3. **Seal the corpus publicly.** One RFC 3161 token over `MANIFEST.sha256` (seven TSAs already proved reachable) plus OpenTimestamps. That gives the five hashed-but-unsigned law files an external date-certain even before the root signatures become verifiable.
4. **Fix C1 Article 5** (minisign → the actual Ed25519 envelope) before the charter is ratified.
5. **File before publishing.** Venezuelan novelty is absolute with no grace period; a US provisional is the cheap clock-stopper.

Until steps 1 and 2, "backed by evidence" means internally backed. After steps 1–3 it means externally checkable. That difference costs no money and is the whole point.

---

## 6. Two technical notes worth keeping

- **The SHA-512 challenge / SHA-256 payload split is deliberate and correct.** The comment at `server.py:123-124` exists because tweetnacl's `nacl.hash` is SHA-512, and the browser and server must match exactly. Anyone porting the gate must preserve that, or every signature fails.
- **The gate has a self-test** (`cmd_selftest`, `server.py:449`): it builds three throwaway keys, signs a synthetic tier-3 request, verifies all three, then verifies a deliberately bad signature and expects rejection. That is a genuine conformance test already sitting on disk and not being run. It should be part of any "the system works" claim.

---

## 7. Instruments in three families

**Family 1 — the project's own law.** Real, binding on the agents, not on third parties. The constitution, identity, matrix, protocol, tiers, and the patent-letter instrument (Article III "No es persona"; Article IX *delegata potestas non potest delegari*, *ultra vires* void *ex tunc*; the equal-dignity rule: revocation needs at least the formality of the grant). The quorum ladder: Tier 3 = 3/3 devices · 168 h; Tier 2 = 2/3 · 24 h; Tier 1 = 1/3 · 1 h; Tier 0 = no taps. Incapacity is decided by two of the three named humans, never a device count. **[V-local]**

**Family 2 — public standards it is aligned to but not conformant with.** DID, VCDM, OpenID4VP, OpenID Federation, SPIFFE, RFC 3161, C2PA. The system is *structurally similar* to several. "Conformance" is a claim not yet earned; by the project's own principle ("testable, not aspirational") each claim needs a conformance test and an artifact.

**Family 3 — state instruments available.** **[V-2nd / V-local, primary verification pending]**

- National copyright registry (SAPI) — registration of a computer program yields *"prueba legal de autoría y fecha cierta"*. **[V-local]**
- Patents / industrial models — **absolute novelty**; business plans are expressly not inventions. **[V-local]**
- The State root CA (SUSCERTE) — accredits certification service providers, including timestamping (*estampado de tiempo*). **[V-2nd]** Current operating status **[U]**.
- Technical regulations (Sencamer) and normalization/accreditation bodies (FONDONORMA / CVN).

### Correction on the record

The eIDAS 2.0 amending regulation is **Regulation (EU) 2024/1183** of 11 April 2024, amending Regulation (EU) No 910/2014 — verified against the downloaded primary text (line 235 of the capture). An earlier working note cited 2024/1749; that was wrong. The recitals at issue (sole control of the signatory; remote QSCD ⇒ qualified trust service provider rules) remain valid and now carry the correct number. **[V-local]**

---

*Source: notes-standards-map-2026-12-22.md (2026-12-22).*