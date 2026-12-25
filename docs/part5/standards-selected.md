# The Selected Standards: A Verified Spine for Signer-Side Identity Assurance

This chapter presents a verified selection of open standards for a signer-side identity stack — a minimal core with layered edges, pinned only to Recommendations and Finals — and records what was checked against each publishing body. It adapts the verified-selection notes of 2026-12-22; governing principle from the project: *"stick to standards globally while we adjust locally"*, and every standard claim must have a conformance test and an evidence artifact — "testable, not aspirational".

---

## 1. Verification pass — what is actually FINAL

Each status below was checked against the publishing body itself, not a secondary summary.

| Standard | Body | Status | Date | Source |
|---|---|---|---|---|
| **Verifiable Credentials Data Model v2.0** | W3C | **Recommendation** | **15 May 2025** | w3.org/TR/vc-data-model-2.0/ |
| **Verifiable Credential Data Integrity 1.0** | W3C | **Recommendation** | **15 May 2025** | w3.org/TR/vc-data-integrity/ |
| **Data Integrity EdDSA Cryptosuites v1.0** | W3C | **Recommendation** | **15 May 2025** | w3.org/TR/vc-di-eddsa/ |
| **Decentralized Identifiers (DIDs) v1.0 / DID Core** | W3C | **Recommendation** | **19 July 2022** | w3.org/TR/did-core/ |
| **OpenID4VP 1.0** (verifiable presentations) | OpenID | **Final** | **9 July 2025** | openid.net/specs/openid-4-verifiable-presentations-1_0.html |
| **OpenID4VCI 1.0** (credential issuance) | OpenID | **Final** | **16 September 2025** | openid.net/specs/openid-4-verifiable-credential-issuance-1_0.html |
| **OpenID4VC HAIP 1.0** (high-assurance profile) | OpenID | **Final** | **24 December 2025** | openid.net/specs/openid4vc-high-assurance-interoperability-profile-1_0.html |
| **OpenID Federation 1.0** | OpenID | **Final** | **17 February 2026** | openid.net/specs/openid-federation-1_0.html |
| **RFC 3161 — X.509 Time-Stamp Protocol** | IETF | **Standards Track** | **August 2001** | datatracker.ietf.org/doc/html/rfc3161 |
| **C2PA Technical Specification** | Joint Development Foundation | published (v2.1 line) | current | spec.c2pa.org |
| **OpenTimestamps client** | OSS | active — 440 stars / 127 forks | 2026 | github.com/opentimestamps/opentimestamps-client |

### One downgrade, one correction

- **Agent Authenticator.** The real document is **`draft-ganesan-agent-authenticator-00`, "Agent Authenticator: Hardware-Bound, Origin-Bound Authentication for AI Agents", 2026-11-15, status "I-D Exists"** — revision 00, individual draft, no working-group adoption. It states the exact problem of hardware-bound, origin-bound agent authentication, so it is worth reading, but under the rule *"never depend on a draft that can break"* it is quarantined, not adopted.
- **NIST SP 800-63-4 — corrected 2026-12-25.** ~~Could not be verified (transport failure at check time)… do not cite it as final~~ **★ Final, July 2025 — DOI 10.6028/NIST.SP.800-63-4 (csrc.nist.gov). The check-time [U] was a transport failure, not absence; citable as final.** Authenticator text: SP 800-63B-4. Syncable authenticators: permitted AAL1/AAL2 (Appendix B), prohibited AAL3.

Still **[U]**, unchanged: did:key is a W3C Community Group report, not a Recommendation (DID Core *is* a Recommendation); IEEE P3863/P3864; WIPO Global ID.

### One opportunity

The OpenID Foundation announced on **7 August 2026** that the **OpenID4VP and OpenID4VCI conformance test suites are complete and open for self-certification, free of charge**, for "wallet providers, issuers, verifiers, government agencies, and vendors."

That matters more than it looks. The project's principle requires that every standard claim have a conformance test and an evidence artifact. There is now a **free, official test suite** that can be run against an implementation and recorded from — no membership, no payment, no identity disclosure. That is exactly the evidence artifact a blueprint keeps asking for.

---

## 2. The most useful finding: existing seals are already a standard proof, just unlabelled

The reference system produces signatures over a challenge — one artifact per decision, Ed25519 keys, JSON — and a detached 64-byte Ed25519 signature beside each markdown law file.

On 15 May 2025 W3C published a Recommendation for **exactly this shape**: a `DataIntegrityProof` using the **EdDSA cryptosuites** (`eddsa-rdfc-2022`, `eddsa-jcs-2022`) — Ed25519 proofs over JSON/RDF data, verified against a verification method expressed as a DID.

The seals do not need redesigning to be standard. They need **wrapping**:

```text
today    : CONSTITUTION.md  +  CONSTITUTION.md.sig   (64 raw bytes, no public key published)

standard : CONSTITUTION.md  +  a proof object {
             "type": "DataIntegrityProof",
             "cryptosuite": "eddsa-jcs-2022",
             "verificationMethod": "did:key:z6Mk…#z6Mk…",
             "proofPurpose": "assertionMethod",
             "created": "2026-11-10T23:36:09Z",
             "proofValue": "z…"              (multibase)
           }
```

Same key. Same signature math. Now it is a **W3C Recommendation-conformant proof** that any conforming verifier in any jurisdiction can check — provided the public key is published.

That is the bridge from *internally genuine, institutionally unwitnessed* to *externally checkable*, **without changing a line of the cryptography**.

---

## 3. The chosen spine — ordered, ranked, each earning its place

Rules applied: minimal core, layered edges; pin only to Recommendations/Finals; every claim needs a test and an artifact; the root stays with the signer; exit must remain possible.

### Layer 0 — the root. Everything else stands on it.

- **Tool:** the encrypted root secret key → derive the public half (libsodium `crypto_sign_ed25519_sk_to_pk`).
- **Standard:** **DID Core v1.0 (Rec 2022)** plus a **did:key** representation of the Ed25519 public key.
- **Test:** sign a known string; verify it from the published `did:key` alone.
- **Artifact:** verification transcript written into the ledger.
- **Why first:** every layer below is worthless while the public half does not exist. Today the keys directory holds only the 88-byte encrypted secret. **[V-local]**

### Layer 1 — integrity proofs on law and decisions.

- **Standard:** **VC Data Integrity 1.0 + EdDSA Cryptosuites v1.0** (both Rec, 15 May 2025).
- **Tool:** wrap the existing Ed25519 output in a `DataIntegrityProof`. PyNaCl / TweetNaCl unchanged.
- **Test:** verify each proof with a conforming verifier. A draft verification script already exists and currently exits BLOCKED purely because the public key is absent. **[V-local]**
- **Artifact:** one proof per law file, one per seal.
- **Gap to close:** the manifest lists 9 files; only 4 have `.sig`. Five are hashed but unproved. **[V-local]**

### Layer 2 — date-certain. Two independent stamps; neither substitutes for the other.

- **Stamp A — RFC 3161 (Standards Track, 2001):** a TSA timestamp token over the SHA-256 of the manifest. Seven TSAs already proved reachable, with `.tsr` tokens held. **[V-local]** In-country counterpart: SUSCERTE-accredited *estampado de tiempo* **[V-2nd / [U]]**.
- **Stamp B — OpenTimestamps:** Bitcoin-anchored, free, verifiable later without trusting any institution, and it survives every TSA disappearing. A stamping script already prints the `ots stamp / upgrade / verify` sequence. **[V-local]**
- **Test:** `ots verify` on a stamped hash; `openssl ts -verify` for the RFC 3161 token.
- **Artifact:** one `.tsr` and one `.ots` per manifest generation, both recorded in the ledger alongside the hash they attest.
- **Why both:** RFC 3161 gives *institutional* standing (recognised by courts and offices); OpenTimestamps gives *independence and exit* (no institution can withhold or revoke it). An exit-friendly design requires the second; a legal-standing goal requires the first.

### Layer 3 — the mandate as a credential.

- **Standard:** **VCDM 2.0 (Rec 2025)** for the data model; proofs via Layer 1.
- **Tool:** express a mandate as a Verifiable Credential — issuer = the principal's DID, subject = the agent's DID, `credentialSubject` = scope, expiry, permitted actions, assurance level, sub-delegation rule, revocation pointer.
- **Test:** validate against the VCDM 2.0 schema and verify the proof.
- **Artifact:** the mandate JSON with a verifiable proof, plus the validation report.

### Layer 4 — prove to a third party without handing over the asset.

- **Standard:** **OpenID4VP 1.0 (Final, 9 July 2025)**, tightened by **HAIP 1.0** when high assurance is needed.
- **Test:** the **free OpenID conformance suite**, open for self-certification since 7 August 2026.
- **Artifact:** a conformance result recorded in the ledger — the first claim that an outsider can independently confirm was *tested* rather than asserted.
- This is the technical answer to "how can a third party verify provenance without receiving the asset": selective disclosure over OpenID4VP — present the proof, keep the document.

### Layer 5 — the private consortium, if one is ever built.

- **Standard:** **OpenID Federation 1.0 (Final, 17 February 2026).** A **Trust Anchor** publishes Entity Statements; trust is mediated rather than bilateral. This *is* the public, final, OSS expression of "a private consortium with a root I control."
- Do not reach this layer before Layers 0–2 are done. It is the most tempting layer and the one that pays off least while the root is unpublished.

### Watch-list — read, do not adopt

- **`draft-ganesan-agent-authenticator-00`** (2026-11-15) — the exact problem statement, three months old, revision 00. Isolate per the project's own rule.
- **C2PA 2.1** — the right standard for media/asset provenance, wrong shape for governance decisions. Adopt when the artifacts are media or generated content.
- **SPIFFE/SPIRE** — the right answer to "which workload was actually running", which the reference system cannot currently answer. Infrastructure work, not a weekend.

---

## 4. Standards to leave alone for now, with the honest reason

- **eIDAS 2.0 / EUDI Wallet.** Regulation (EU) 2024/1183 is the **EU** framework. Excellent as a reference model for trust lists and qualified providers; it gives a non-EU national **no** standing. Study for structure, do not build against it.
- **ISO/IEC 17065.** A conformity-assessment-body accreditation — it requires an accredited body to certify the signer. Not reachable at a hobby budget. Reference only.
- **ISO/IEC JTC 1/SC 27.** Participate-to-influence, not adopt-to-use. Reading list.
- **Any blockchain beyond OpenTimestamps.** Exit-friendliness is already satisfied; anything else adds a dependency without adding proof.

---

## 5. Rulings recorded (2026-12-22)

| # | Question | Ruling | Effect |
|---|---|---|---|
| 1 | **D4** — a device class whose key lives in `localStorage`, letting one physical machine hold two "devices" | **cap_tier1** | Cap D4 to Tier 1; bar it from Tier-2 and Tier-3 quorums. Existing seals R3 and R6 stand. Enrol a replacement device before any further Tier-2 act. The registry edit and ledger entry are Tier 2 — the principal's hand and device taps only. |
| 2 | **Publication vs filing order** | *"stick to standards globally while we adjust locally"* | Interpretation adopted: open **international standards are the default layer**; national instruments (SAPI, SUSCERTE, Sencamer/FONDONORMA) are **local adjustments applied on top**, not the foundation. This ruling does not authorise publication. Venezuelan novelty is absolute, so publishing before filing still destroys that path — the sequencing risk is flagged, not resolved. |
| 3 | **Which stamp first** | *"digital find best open standards"* | Selected: **Layer 1 W3C Data Integrity EdDSA proofs + Layer 2 dual stamp (RFC 3161 token over the manifest and OpenTimestamps)**, with national registry registration as the local adjustment. Both open stamps, because each covers what the other cannot. |

---

## 6. The next five technical acts, smallest first

1. **Publish the root public half.** Derive from the encrypted secret, write the public key file, print the `did:key` and its fingerprint. Needs the holder's passphrase. **The principal's act.** The seal-verification script then exits 0 instead of BLOCKED. **[V-local]**
2. **Run the gate's own self-test.** The self-test command already exists (`server.py:449`) and has never been run. Free conformance evidence. **[V-local]**
3. **Dual-stamp the manifest.** One RFC 3161 token over `MANIFEST.sha256` plus one OpenTimestamps — covering the five law files that are hashed but unsigned. **[V-local]**
4. **Wrap one seal as a `DataIntegrityProof`** and verify it with a conforming verifier — a one-file experiment proving the bridge works before committing to it.
5. **Then** the D4 registry edit and the replacement-device enrolment (Tier 2, the principal's hand), and only after that any further Tier-2 act.

Sequence warning on the witness push: tooling directories hold live tokens, untracked in both git copies. **[V-local]** Any push happens **after** those are moved out — publication is irreversible.

---

*Source: standards-selected-2026-12-22.md (2026-12-22).*