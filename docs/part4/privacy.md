# Publication privacy

*The bundle is a surveillance-grade dossier; what leaves the author's machine
is governed, not guessed.*

## The rule

Every evidence bundle, by construction, can contain authenticator metadata,
proofing artifacts, delegation credentials, timestamps, and act-effect detail.
Published whole, it is a dossier of the signer's own acts. Therefore:

1. **Nothing unsanitized is published, ever.** No real bundle, no unsanitized
   reference case, appears in the book, the repository, or any preprint.
2. **Redaction before sharing.** Any bundle shown externally is redacted by a
   documented procedure: identifiers removed, credential material replaced by
   hashes/pointers, effect detail generalized where it identifies a counter-
   party or transaction.
3. **Selective disclosure preferred.** Where a protocol exists (SD-JWT VC
   selective disclosure), the disclosed fragment is the evidence, not the
   document.
4. **Corpus bundles are synthetic or consented.** Real-flow references are
   described at the level of the flow type, never the flow's data.

## Curation rules for this book (standing)

- No private research drafts beyond what is curated here.
- No personal notes.
- No unsanitized reference case.
- External reviews appear in the appendix **only with the author's written
  consent** (see Reviews appendix — currently empty for this reason).
- No sovereignty/guardian narrative in submissions; the metric stands alone.

## Why this is a chapter and not a footnote

A privacy venue — or any reviewer who has seen identity evidence mishandled —
will treat a published dossier as disqualifying. The threat model for
publication is part of the instrument's credibility, and the redaction
procedure ships with the artifact (`docs/PUBLICATION-PRIVACY.md` at P1), not
after the first leak scare.

Source: gitbook blueprint §4 curation rules; external review blind spots
(2026-12-23); decision D25 (Appendix A).