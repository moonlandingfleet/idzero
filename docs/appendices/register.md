# Appendix B — Evidence register (★ / ☆)

*The project's verification discipline, made public. ★ = verified against a
primary source on the stated date. ☆ = not verified; reason given. Entries
are logged, never overwritten; corrections are appended.*

## ★ Verified (primary source, 2026-12-22/23 unless noted)

| Fact | Source |
|---|---|
| PoPETs 2027 Issue 4 deadline 2027-02-28; rebuttal Apr 10–16; notification May 1 2027; PETS 2027 symposium Delft | petsymposium.org CFP page |
| IIW XLIV, Apr 27–29 2027, Computer History Museum, Mountain View; registration open | internetidentityworkshop.com |
| SP 800-63-4 final, July 2025; rev 3 superseded Aug 1 2025 — any 63-3 cite is stale | csrc.nist.gov |
| RFC 9470 — OAuth 2.0 Step Up Authentication Challenge Protocol, Sept 2023, Proposed Standard (`acr_values`, `max_age`) | rfc-editor.org, direct fetch |
| RFC 8176 — OAuth Extensions for Authentication Method References (`amr`) | rfc-editor.org |
| Kantara IAF-1050 (Jul 2023, upd. Jul 2024) — service-approval scheme, independent assessor assessments, not per-act signaling | kantara ecosystem page |
| EJBCA Community license = LGPL-2.1+ (corrected from an Apache assumption) | ejbca.org/license |
| PSD2 RTS Art. 5 — dynamic linking / SCA binding of amount + payee | EUR-Lex / EBA RTS text |
| 2020 persona-depth citation: Satybaldy, Nowostawski, Ellingsen, DOI 10.1007/978-3-030-42504-3_28 | DOI resolution |
| OSS repo state: Keycloak (Apache-2.0), Zitadel (AGPL-3.0), Hyperswitch (Apache-2.0), Nuts node (GPL-3.0), EUDI reference implementation (eu-digital-identity-wallet, official EC), digitalbazaar/vc (BSD-3) | GitHub pages, live 2026-12-23 |

## ☆ Open (not verified; reason given)

| Item | Reason / dead paths |
|---|---|
| EN 419 241-2 (SCAL2) sole-control text | **closed 2026-12-24 — decisive negative:** no 419xxx series exists; struck, do not cite (closures below) |
| WYSIWYS formalization | **closed 2026-12-24 — academic origin pinned (closures below)** |
| AP2 mandate chains | **closed 2026-12-24 — v0.2 located, donated to FIDO Alliance (closures below)** |
| eIDAS Art. 25 / Art. 41 liability text | **closed 2026-12-24 — CELEX locators appended (closures below)** |
| SP 800-63-4 syncable-authenticator language (AAL2) | **closed 2026-12-24 — text extracted (closures below)** |
| OIDC Identity Assurance (`verified_claims` spec) | **closed 2026-12-24 — Final 2024-10-01 located (closures below); the logged 404s were dead paths, not absence** |
| step-ca, OpenSC repo-level details | starred at org level only |
| EUDI reference implementation repo-level | org-level ★ only |
| Rekor fit judgment | repo ★; the "fits anchoring" judgment is ☆ |
| WEIS 2027 dates (Munich, Jun 16–17 2027 tbc) | sources conflict (deadline Jan 21 vs Mar 11); verify CFP before planning |
| PoPETs 2028 Issue 1 CFP | not yet posted; expected ~May 2027 on the fixed quarterly cycle |

## ★ Closures appended (2026-12-24, round 2)

Per the rule below, closures are appended, not overwritten. Locators:

| Item | Closure | Locator |
|---|---|---|
| SP 800-63-4 syncable language | ★ text extracted: syncable permitted AAL1/AAL2 per Appendix B (normative, pp. 90–98); prohibited AAL3 (§2.3.2, §3.1.7.4, §3.2.13 — syncable keys "inherently exportable"); "device-bound" = WebAuthn Backup Eligible flag (B.3), not a glossary term | DOI 10.6028/NIST.SP.800-63-4; authenticator text SP 800-63B-4 (DOI 10.6028/NIST.SP.800-63B-4) |
| OIDC Identity Assurance | ★ "OpenID Connect for Identity Assurance 1.0," Final 2024-10-01; `verified_claims` sibling final spec. Caveat: boilerplate "not an OIDF International Standard" despite Final header | openid.net/specs/openid-connect-4-identity-assurance-1_0-final.html; openid-ida-verified-claims-1_0-final.html |
| SCAL2 / EN 419 241-2 | ❌ decisive negative — no 419xxx series in ETSI's deliverables (full listing checked); TS 119 471 V1.1.1 (2025-05) is attribute attestation, not signature creation; struck, do not cite | ETSI deliverables listing |
| eIDAS articles | ★ QES effect = Art. 25(2); Art. 41 = qualified time stamps (not QES); QTSP liability = Art. 13, obligations Art. 24 (24(2)(c) insurance), Arts. 29–31 QESCD. eIDAS 2.0 Reg (EU) 2024/1183: no renumbering; Art. 24a mutual recognition; Arts. 5a–5e EUDI Wallet | CELEX:32014R0910; CELEX:32024R1183 |
| WYSIWYS | ★ academic origin: Landrock & Pedersen, "WYSIWYS? — What you see is what you sign?", Information Security Technical Report 3(2), Jan 1998, pp. 55–61; no ETSI/NIST/ISO definition | DOI 10.1016/S0167-4048(98)80005-8 |
| AP2 mandate chains | ★ Agent Payments Protocol, Google — Apache-2.0, v0.2 donated to FIDO Alliance; Checkout + Payment Mandates as VDCs, chained audit trail; Human Present vs Not Present (agent pubkey as `cnf`); agent-to-agent delegation out of scope v0.2 | github.com/google-agentic-commerce/AP2; ap2-protocol.org |

## Rule

No ☆ item is cited as verified anywhere in this book. If a ☆ item closes, the
closure is appended with its locator; if it stays open at submission time, the
submission says so.

Source: construct-and-anticipation memo v0.1 §8 (round-2 closures and open
items); IDZero OSS stack v0.1 verification notes; decisions D20, D25.