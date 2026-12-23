# The reuse-first stack

*Design principle: reuse the saturated layers; build only the empty one.*

## The empty layer

Layers 1–4 of the digital-identity stack — authentication, payments, PKI,
e-signature — have mature open-source implementations. Layer 5 — per-act
evidence, delegation authority, and oversight of the effect–assurance gap —
has none. IDZero is a **thin layer, not a platform**: it observes and scores
acts; it delegates nothing and certifies nothing.

## The stack

| Layer | Role | Component | License | Verification |
|---|---|---|---|---|
| AuthN / sessions | User + agent login, passkeys, OIDC | **Keycloak** (primary pick); **Zitadel** alternative (AGPL ⇒ API-only integration, never bundled) | Apache-2.0 / AGPL-3.0 | ★ live-checked 2026-12-23 |
| Credentials / VCs | SD-JWT VC issuance & verification | **EUDI reference implementation** + **digitalbazaar/vc** as JS fallback | EUPL / BSD-3 | ★ org-level; repo-level ☆ |
| PKI / signing | Key ceremony, certificates, revocation | **step-ca** ☆, **EJBCA Community** (LGPL-2.1+), **OpenSC** ☆ for PKCS#11/HSM | LGPL-2.1+ / mixed | ★ EJBCA license; ☆ rest |
| Anchoring / oversight | External anchor of the evidence-chain head | **Sigstore Rekor** ☆-fit; or RFC 3161 TSA / OpenTimestamps (no dependency) | Apache-2.0 | ★ repo; fit judgment ☆ |
| Payments (optional lane) | Only if scored acts include payment orchestration | **Hyperswitch** — orchestration only, never custody | Apache-2.0 | ★ |
| SSI network (reference only) | How a live OSS identity network operates in practice | **Nuts node** (GPL-3.0, healthcare domain) — study, don't integrate | GPL-3.0 | ★ |
| **Build** | Per-act EDM evidence console: ANCHOR → MANDATE → SCORE → PROVE | `idzero` (this project) | Apache-2.0 (proposed) | — |

## License rule

Apache-2.0 for IDZero proper. AGPL/GPL/LGPL components (Zitadel AGPL, Nuts
GPL, EJBCA Community LGPL-2.1+) are integrated over network APIs only — never
linked or vendored. **The stack is not uniformly Apache**, and is never
described that way. (EJBCA Community's license was corrected from an earlier
assumption on 2026-12-23; see the evidence register.)

## Honest boundaries

Not custody, not a crypto-asset service, not certification. Scores stay
local; evidence bundles export evidence + verification instructions + a
signed "self-assessed, verifier must verify independently" label — never the
composite number. Author ≠ certifier. Nothing here is legal advice.

Source: IDZero OSS stack v0.1 §1–§2, §6 (2026-12-23); EJBCA license ★
corrected per external review 2026-12-23 (Appendix A, D20).