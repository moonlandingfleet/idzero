# Adoption — an honest plan, not a track record

*Who could consume a per-act assurance signal, what they would consume, and
the question this project has not yet answered.*

## Status declaration

There are **no consumers today**. No relying party, wallet vendor, or
verifier-side platform has been approached about consuming a signer-side
EDM signal. This chapter is a plan; anything that reads as traction would be
fabrication. The kill-condition on consumers (Kill conditions chapter, #3)
exists precisely because the question is open.

## What a consumer could be

1. **A relying party in a high-effect flow** that wants, at decision time, a
   signal of "how much persona stands behind this authorization" — today it
   would have to derive that from acr/amr fragments and its own policy
   plumbing. The crosswalk's residual column is the gap such a consumer would
   fill.
2. **A verifier-side assurance broker** (the EUDI ARF / QEA direction) that
   wants corroboration inputs about the *signer's* side of an act, not only
   the authenticator's. The honest counter — and this project must survive
   it — is that the ARF direction already delivers verifier-side assurance
   with liability attached; the answer must explain why a *signer-side,
   per-act, longitudinal* signal adds anything for a given consumer.
3. **The author's own tooling** (dogfood): the console as customer #1 while
   the reference case is produced. This is real today and is the only
   adoption claim the instrument currently supports.

## Contribution path

Code contribution, external verification, and any public "try it" surface are
deferred until phase P4 exit (a stranger verifies a real bundle on a clean
machine). Until then the repository is research material, not a product.

## The open question

The community-validation event will ask: *"Name one external party that has
corroborated one rung of one of your acts — who, under what policy, with what
liability if the attestation is false?"* This project's current answer is:
**none, and the consumer-and-liability story is an open author decision**
(see Reviewer Q&A chapter). The plan above is what a credible answer would
have to become.

Source: gitbook blueprint Part IV; construct-and-anticipation memo v0.1 §7
(2026-12-23); decisions D13, D22 (Appendix A).