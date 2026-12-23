# Anticipation crosswalk

*The honesty gate: what existing assurance-signaling mechanisms already carry
per-act, and what this project observes that they do not.*

Legend: ★ = verified against a primary source in the project register;
☆ = needs locator — open items are listed in the evidence register appendix.
**If the last column is empty for every rung, the metric has no residual
observation gap and the project publishes the negative result** (kill-
condition #2, see Kill conditions chapter).

| Rung | 800-63-4 IAL/AAL/FAL ★ | ISO 29115 ★ | eIDAS LoA + SCAL1/2 ☆ | acr/amr (RFC 8176 ★) | RFC 9470 ★ | PSD2 Art. 5 dynamic linking ★ | OIDC-IA evidence ☆ | Kantara IAF ★ | **What EDM observes that this does not** |
|---|---|---|---|---|---|---|---|---|---|
| L1 | AAL1 — authenticator class, verifier-side | entity auth assurance | LoA 1/substantial | amr present, no depth | `max_age` recency, no depth | SCA applies at payment step | — | authentication profile | Signer-side *record of which* authenticator class backed *this* act, persisted longitudinally |
| L2 | IAL2/3 — proofing events, at enrollment | identity proofing | notifiable scheme | — | — | — | `verified_claims` per claim, at issuance | identity profile | Proofing **age/decay at act time** (an IAL2 proof from 2019 may be stale for a tier-4 act) |
| L3 | attribute assertions | — | — | — | — | — | closest analogue ☆ | attribute profile | Signer-side *aggregation* of claim verification into one per-act depth reading |
| L4 | — (not covered) | — | — | — | — | — | — | delegation ☆ | Per-act check that authority evidence sits *above a bound identity* — no deployed protocol chains delegation to L2 |
| L5 | — | — | SCAL2 sole control ☆ | — | challenge recency only | amount+payee binding at payment | — | — | Intent evidence for **non-payment** high-effect acts (signing, assent, config changes) |
| L6 | — | — | Art. 25 presumption | — | — | — | — | — | Whether QSC-grade accountability is actually *exercised* per act vs available |
| (all) | three separate axes, verifier reads | point-in-time assessment | binary LoA per transaction | per-act, on the wire | per-act challenge | per-transaction | per-claim | service-approval scheme (assessor-based), not per-act | **Longitudinal, signer-side, cross-domain deficit profile with gating — no deployed mechanism carries this per act** |

Notes on the columns, kept from verification:

- **SP 800-63-4** is the final revision (July 2025); any 63-3 citation is
  stale. The DOI resolves to the final PDF; full-text verification of the
  syncable-authenticator language is an open ☆ item (see register).
- **RFC 9470** (OAuth 2.0 Step Up Authentication Challenge Protocol, Sept 2023,
  Proposed Standard) standardizes per-act assurance challenges
  (`acr_values`, `max_age`) — the operationalization of step-up is already an
  RFC. This is anticipated in full and admitted below.
- **Kantara IAF** (IAF-1050, Jul 2023 / upd. Jul 2024) is a service-approval
  scheme based on independent third-party assessor assessments — it confirms
  the row content: not per-act signaling.
- **OIDC Identity Assurance** remains ☆: all candidate specification paths
  404'd during verification; dead paths are logged in the register; no locator
  will be invented.

## Honest pre-admission

The assurance-*scaling principle* is anticipated: RFC 9470 standardizes per-act
assurance challenges ★, PSD2 binds effect to authentication ★, OIDC-IA
transports third-party evidence ☆. The residual claim of this project is the
**operationalization**: scalar-tier deficit + knock-out gating + longitudinal
register + open-loop corroboration inputs. An observability layer, not a new
assurance mechanism.

Source: construct-and-anticipation memo v0.1 §2 (2026-12-23).