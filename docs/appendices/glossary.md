# Appendix D — Glossary

Compact definitions, in the order a reader meets them.

| Term | Meaning |
|---|---|
| **Act** | A discrete digital signing or authorization event by the signer; the unit of observation. |
| **Effect tier (T1–T4)** | What the act does: 1 attribution · 2 assent · 3 authorization · 4 transaction. |
| **Depth tier (L0–L6)** | Persona-assurance evidence rungs: L1 possession · L2 binding · L3 claims · L4 authority · L5 intent · L6 accountability. |
| **Prefix closure** | depth(a) = length of the longest contiguous evidenced prefix ⟨L1…Lk⟩; verifier-enforced; replaces max-aggregation. |
| **EDM** | Effect–Depth Mismatch: an index (effect − depth, clamped ≥ 0, stipulated weights, gated) — declared display, not a measurement. |
| **Gate / knock-out rule** | Underwriting-style hard condition; failure caps the tier display and forces a flag; gates never raise EDM. |
| **Corroboration** | Axis per rung: `asserted` vs `externally-corroborated`. Anchoring proves existence-at-time-T, not truth. |
| **Evidence bundle (PROVE)** | Exportable package: evidence + verification instructions + signed "self-assessed" label. Never carries the composite score. |
| **Anchor** | External posting of the evidence-chain head (RFC 3161 TSA, OpenTimestamps, or Sigstore Rekor). |
| **Transparency log** | Append-only, publicly auditable log (Rekor model); existence proofs, not truth proofs. |
| **QSC** | Qualified Signature Creation device/data (eIDAS); L6-grade evidence, subject to the QSC stress case. |
| **IAL / AAL / FAL** | NIST SP 800-63-4 identity, authenticator, and federation assurance levels. 63-4 is final (July 2025). |
| **LoA** | eIDAS assurance level (low / substantial / high). |
| **SCAL1 / SCAL2** | ~~EN 419 241-2 signature-creation activation levels~~ **struck 2026-12-24: no 419xxx series exists in ETSI's deliverables; do not cite** (register). |
| **acr / amr** | OIDC authentication-context reference / authentication-methods reference claims (RFC 8176). |
| **Step-up** | Re-authentication at higher assurance during a session; operationalized per-act by RFC 9470 (`acr_values`, `max_age`). |
| **Dynamic linking** | PSD2 RTS Art. 5 binding of SCA to amount + payee per transaction. |
| **WYSIWYS** | "What You See Is What You Sign" — intent-binding property for displayed content. Academic origin ★: Landrock & Pedersen 1998; no standards-body definition. |
| **verified_claims** | OIDC Identity Assurance third-party claim-verification evidence structure. ★ Final 2024-10-01 (openid.net; register). |
| **SD-JWT VC** | Selective-disclosure JWT Verifiable Credential; basis for redacted bundle disclosure. |
| **Device-bound vs synced** | Authenticator classes: non-exportable vs synchronizable. ★ Verified 2026-12-24 (SP 800-63-4): syncable permitted AAL1/AAL2 per Appendix B, prohibited AAL3; "device-bound" maps to the WebAuthn Backup Eligible flag. |
| **PKCS#11 / HSM** | Key-protection interfaces; hardware-held signing keys for the act log. |
| **Delegation laundering** | High-rung authority evidence (L4) over an unbound key (no L2) masking the gap; neutralized by prefix closure. |
| **Open loop** | Corroboration input from an external party; currently a schema, not a loop (no corroboration exists yet). |
| **κ / α** | Weighted Cohen's κ / Krippendorff's α — rater-agreement statistics; κ ≥ 0.6 usable, < 0.4 kill. |
| **★ / ☆** | Verification markers: ★ verified against primary source; ☆ not verified, reason logged. |
| **Dogfood** | The author is customer #1: the console scores the author's own live acts, producing the reference case. |