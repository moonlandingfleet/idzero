# The assurance ladder

*What "depth behind an act" means: six evidence rungs, four distinct assurance
domains, and the prefix rule that keeps the ladder honest.*

## The four domains, named honestly

The L1–L6 ladder draws evidence from four distinct assurance domains. We state
this rather than hide it, because the conflation critique is correct **as a
critique of undefined constructs** — the defense is to define each rung by the
domain it belongs to and by what it presupposes:

| Rung | Domain | Native frameworks | Question it answers |
|---|---|---|---|
| L1 possession | Authenticator assurance | NIST AAL1; eIDAS LoA low | Does *some* authenticator exist? |
| L2 binding | Identity proofing | NIST IAL2/IAL3; eIDAS notifiable scheme | Is the authenticator bound to *this person*? |
| L3 claims | Attribute verification | NIST IAL2 attributes; OIDC-IA `verified_claims` | Are asserted attributes third-party verified? |
| L4 authority | Delegation / access control | OAuth (RFC 8693 ★), AP2 mandate chains ★ (v0.2 — FIDO Alliance; agent-to-agent out of scope) | Is this actor *authorized* to act for the persona? |
| L5 intent | Transaction binding | WYSIWYS (academic — Landrock & Pedersen 1998 ★), ~~SCAL2 (EN 419 241-2)~~ struck — nonexistent (register), PSD2 dynamic linking ★ | Was the signer shown *this* effect? |
| L6 accountability | Legal effect / non-repudiation | eIDAS Art. 25(2) qualified-signature effect ★; QSC (QTSP liability Art. 13/24) | Would a court attach liability to this act? |

Four domains, no claimed natural order. The defense of the ordering is the
dependency relation, below.

## Prefix closure

**Definition.** For an act *a*, depth(a) = the length of the longest contiguous
evidenced prefix ⟨L1, L2, …, Lk⟩ such that every rung 1..k is evidenced. The
verifier enforces this; the aggregator never takes `max`.

**Justification of the order — the dependency relation.** The order is not
claimed to be natural or cardinal; it is claimed to be a **verification-
dependency chain**: each rung's evidence is only *meaningful for persona
attribution* if the rungs below it hold.

- L4 evidence (a delegation credential) over an unbound key (no L2) does not
  evidence persona assurance — it *launders* the absence. Prefix closure is
  exactly what catches this (worked in the next chapter).
- L6 evidence (a QSC) over no L2 binding certifies the *certificate holder*,
  whom the CA vetted — not "our" persona. The dependency claim: without L2, L6
  attests someone else's binding.

## The QSC stress case (acknowledged cost)

A qualified-signature ceremony can present L5/L6 evidence (QSC + intent
ceremony) with shallow L3 claims. Under strict prefix closure, depth stops
below the gap and L5/L6 evidence is *recorded but not credited*. This is
deliberate: the metric asks "how much **of your persona** stands behind this
act," not "what certificates exist."

**Open point (author's decision, pending):** whether to add a **derived-rung
annotation** — record L5/L6 as corroborated-but-non-prefix, visible in the
evidence bundle, never in depth(a) — or leave the strict behavior with a
documented note. The recommendation is to annotate, because the evidence is
real and hiding it invites the "you discarded valid evidence" comment — but it
must never enter the prefix.

## What this chapter does not claim

- That the four domains form a cardinal scale. They form a dependency chain
  for *persona attribution*; nothing more.
- That depth(a) measures assurance quality. It measures *evidenced depth under
  prefix closure*; quality and corroboration are separate axes (see the
  validation chapters and the corroboration axis in the kernel spec).

Source: construct-and-anticipation memo v0.1 §1 (2026-12-23); construct fix
decided 2026-12-23 (Appendix A, D21).