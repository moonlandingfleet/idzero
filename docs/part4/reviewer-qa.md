# Reviewer Q&A — pre-answered, and one question that is not

*The comment most likely to sink this project, written out verbatim, with the
pre-answer for every clause — and the one question left openly unanswered.*

## The sinking comment (expected, verbatim)

> "The ladder conflates identity assurance, authorization, intent binding, and
> legal accountability into a single ordinal scale without construct
> validation; max-aggregation lets high-rung evidence mask absent low-rung
> binding; the scalar is inert wherever gates bind, including the authors'
> only example; and no rater agreement, external criterion, or
> decision-relevance evidence is offered. The contribution reduces to a
> renaming of existing assurance signaling (acr/amr, RFC 9470, SCAL2, dynamic
> linking) with a self-assigned number."

## Clause-by-clause pre-answer

| Clause | Pre-answer | Where |
|---|---|---|
| "conflates four domains" | True, and admitted: the ladder is a **verification-dependency chain**, not a natural order; each rung is defined by its domain and what it presupposes | Ladder chapter |
| "max-aggregation masks low-rung absence" | Correct — max-aggregation was rejected; **prefix closure** is enforced by the verifier; the delegation-laundering counterexample is worked end to end | Delegation laundering chapter |
| "scalar inert where gates bind" | Accepted as design: **the scalar is declared display; the gate is the decision surface**; weight sensitivity ships with the artifact | Gates + Sensitivity chapters |
| "no rater agreement / external criterion" | Pre-registered protocol exists: ≥20-bundle corpus, blinded pilot, κ ≥ 0.6 usable / < 0.4 kill; **no agreement data exists yet** and none is claimed | Corpus + Rubric chapters |
| "no decision-relevance evidence" | Open. The project's honest position: decision-relevance is the load-bearing clause with zero evidence to date; it is the first thing external validation must attack | Kill conditions chapter |
| "reduces to renaming existing signaling" | The *scaling principle* is anticipated and admitted (RFC 9470 ★, PSD2 ★, OIDC-IA ☆). The residual claim is the operationalization: per-act signer-side deficit + gating + longitudinal register + open-loop corroboration. The crosswalk's last column is the test of whether even that survives | Crosswalk chapter |

## The question with no answer yet

The community-validation question this project cannot currently answer:

> *"Name one external party that has corroborated one rung of one of your
> acts — who, under what policy, with what liability if the attestation is
> false?"*

Current state: the open loop is a schema, not a loop. No external party has
corroborated anything. The runner-up question from wallet vendors — "doesn't
the EUDI ARF with QEAAs already give the relying party this, verifier-side,
with liability attached?" — also has no one-paragraph answer yet.

**Status: open author decision.** The adoption chapter states what a credible
answer would have to become; this chapter refuses to fake one. Kill-condition
#3 sets the date by which an answer must exist or the metric claim is
abandoned.

Source: construct-and-anticipation memo v0.1 §7 (2026-12-23).