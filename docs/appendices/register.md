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
| EN 419 241-2 (SCAL2) sole-control text | primary text not yet located |
| WYSIWYS formalization | candidate papers not yet pinned |
| AP2 mandate chains | specification text not yet located |
| eIDAS Art. 25 / Art. 41 liability text | EUR-Lex fetch pending |
| SP 800-63-4 syncable-authenticator language (AAL2) | PDF extraction pending; DOI resolves to final PDF |
| OIDC Identity Assurance (`verified_claims` spec) | **all candidate spec paths 404'd during verification; dead paths logged; no locator will be invented**; next attempts: openid.net index, Wayback CDX |
| step-ca, OpenSC repo-level details | starred at org level only |
| EUDI reference implementation repo-level | org-level ★ only |
| Rekor fit judgment | repo ★; the "fits anchoring" judgment is ☆ |
| WEIS 2027 dates (Munich, Jun 16–17 2027 tbc) | sources conflict (deadline Jan 21 vs Mar 11); verify CFP before planning |
| PoPETs 2028 Issue 1 CFP | not yet posted; expected ~May 2027 on the fixed quarterly cycle |

## Rule

No ☆ item is cited as verified anywhere in this book. If a ☆ item closes, the
closure is appended with its locator; if it stays open at submission time, the
submission says so.

Source: construct-and-anticipation memo v0.1 §8 (round-2 closures and open
items); IDZero OSS stack v0.1 verification notes; decisions D20, D25.