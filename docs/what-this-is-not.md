# What this is not

Stated plainly, because identity work attracts both over-claiming and
under-reading.

**This is not a certification authority.** IDZero does not issue, revoke, or
vouch for identity credentials. It observes the assurance evidence that
*already exists* behind a signing or authorization act and discloses the gap
between that evidence and the act's effect. It is an observability layer, not a
trust anchor.

**This is not a score you can buy, game, or appeal.** The metric is
self-assessed by the signer at the moment of the act, labeled `self-assessed`,
and gated by underwriting knock-out rules that never average away a failure. A
high number is not an endorsement; a low number is not a verdict.

**This is not a surveillance tool.** The evidence bundle is, by construction, a
detailed dossier of your own acts. That is exactly why the publication-privacy
chapter exists: bundles are redacted and selectively disclosed before they ever
leave a signer's control. The design treats the signer as the data subject, not
the data source.

**This is not a replacement for eIDAS, NIST, or ISO assurance.** It does not
compete with qualified signatures or IAL/AAL levels. It crosswalks against them
and reports what they do *not* carry per-act. If a relying party already has
liability-attached assurance from a qualified trust provider, this instrument
has nothing to add to that transaction.

**This is not finished.** The validation that would make the metric claim
defensible — inter-rater agreement, a decision-relevance criterion, a corpus
that includes clean passes — does not exist yet. This book publishes the
construct and the plan so that others can attack them. The tool and the claim
advance only as fast as the evidence does.

If you are looking for a product to buy, a standard to certify against, or a
finished result: this is none of those, not yet, and possibly never in that
form. If you are looking for an open, attackable, honestly-scoped attempt to
make signer-side assurance observable: that is what is here.