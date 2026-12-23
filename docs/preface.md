# Preface & reading guide

This book is the public, citable face of **IDZero** — an open research project on
digital identity assurance. It collects, in reading order: the construct (what
assurance actually means behind a signing act), the evidence plan (how that
construct would be validated), the instrument (the open-source tool that
observes it), the community plan (how it would be adopted), and the literature
it stands on.

## How to read it

- **One paragraph of thesis:** the persona assurance evidenced behind a digital
  signing or authorization act can be captured per-act as an evidence-or-zero
  profile, and the disclosed gap between that profile and the act's effect tier
  is a decision-relevant risk signal. Everything in this book either supports,
  qualifies, or tests that sentence.
- **Part I** is the paper core. Read it first. It is honest about what is
  established and what is hypothesis.
- **Part II** is the validation plan. It is the section that decides whether
  the metric claim survives; if you only read one part after Part I, read this.
- **Part III** is the code. The tool is deliberately thin: it observes and
  discloses, it does not certify.
- **Part IV** is about you, the reader who might adopt, contribute, or review.
- **Part V** is the literature. ★/☆ markers are kept visible throughout: ★ means
  verified against a primary source with a locator; ☆ means unverified, with the
  reason logged. That discipline is part of the contribution.

## Status of this book

Draft. The construct chapters derive from the construct-and-anticipation memo
(v0.1, round 2 in progress); the instrument chapters from the OSS stack
specification. Chapters marked TODO are written with the phase that needs them,
not ahead of it.

## What this book is not

It is not a certification scheme, not a product, and not a claim of
compliance. The reference case (a failed signing ceremony scoring 39/100,
Tier 1, gate-capped) appears sanitized, as evidence that the gate fires — and
nothing more. See *What this is not*.