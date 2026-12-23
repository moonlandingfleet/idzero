# Threat model

*What the instrument defends, what it detects, and — the mandatory section —
what it cannot see.*

## Adversary classes

1. **Post-hoc tamperer.** Alters a log entry or bundle after signing.
   *Defense:* hardware-held key signatures at write time + hash chain +
   external anchor. *Detection:* verifier rejects with precise reason;
   tampered-bundle golden test E3.
2. **Capture-time liar.** The endpoint is compromised at the moment the act
   is signed; the evidence recorded is fabricated at capture. **This is the
   class the tool cannot detect.** Anchoring proves existence-at-time-T of the
   chain head — not the truth of its entries. Only external corroboration
   touches semantics, which is why the asserted-vs-corroborated axis exists
   and why the corpus carries corroboration twins.
3. **Dossier discloser.** The bundle itself is published and the metadata
   becomes the harm. *Defense:* redaction and selective disclosure before any
   publication (publication-privacy chapter); the ethics paragraph.
4. **Delegation launderer.** Presents high-rung authority evidence over an
   unbound key. *Defense:* prefix closure + the "authorization over unbound
   key" knock-out rule (Delegation laundering chapter).

## Anchoring honesty (mandatory disclosure)

Rekor / RFC 3161 / OpenTimestamps prove **existence-at-time-T** of the chain
head, not the truth of its entries. Hardware signatures plus anchoring detect
post-hoc tampering; they do **not** detect lying at capture under endpoint
compromise. Any document in this project that oversells anchoring is corrected
on sight. The reference case's real gap was not the failed anchor export — it
was that **no external party has corroborated anything**.

## What this tool cannot see

- Whether the evidence described in a bundle is true at capture time.
- Whether the signer's endpoint was compromised when the act was signed.
- Whether any third party acted on the score (the consumer question — see
  Reviewer Q&A chapter; the honest answer today is "unknown").
- Anything outside the acts the author chose to record. The instrument has no
  ambient collection; that is a property, not a gap to fill.

Source: IDZero OSS stack v0.1 §8 (anchoring honesty); construct-and-anticipation
memo v0.1 §5, §7 (2026-12-23); external expert review inputs (Appendix A, D13).