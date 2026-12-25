# IDZero

Open research project on **signer-side identity assurance**: the construct
(what assurance actually means behind a signing or authorization act), the
instrument (a deliberately thin observation tool), and the evidence plan (how
the construct would be validated before any metric claim is made).

**Status: draft.** The book is assembled (31 chapters); the P0 kernel
(`packages/core/`) and the P1 act log (`packages/log/`) are built with all
tests green. Chapters beyond Orientation land as their source artifacts
freeze.

## Positioning — tracing, not tracking

The digital trace already exists; the question is who holds it. Corporate and
state rails *track* you: they assemble your pattern into a profile they custody,
and you rent access back to yourself. IDZero sits on the opposite axis:
*tracing* — you keep the evidence trail of your own acts, signer-side and
non-custodial, and disclose a proof without handing over the asset.

The work builds only on open, **final** standards — W3C VC / Data Integrity,
OpenID4VP / VCI / Federation, RFC 3161 + OpenTimestamps, NIST 800-63 — so it
stays auditable, forkable, and lock-in-free: safety by openness, not by
promise. Where a service is offered atop this core, it anchors and verifies;
it never takes custody of keys or data.

## Layout

- `docs/` — the book (paper spine, instrument, literature, rollout).
  `docs/SUMMARY.md` is the navigation.
- `packages/core/` — the publishable kernel (P0): effect–depth mismatch with
  prefix closure and knock-out gates. Pure, no I/O. See its README.
- `packages/log/` — append-only hash-chained act log (P1): sign-at-write-time,
  precise tamper rejection, hardware-pluggable signing seam. Zero runtime
  dependencies. See its README.
- `test-vectors/` — golden fixtures E1–E4, shared by the book, the kernel, and
  the log tests (E3 is the tampered-bundle negative case the log rejects).
- Root README — this file.

## Reading

The book starts at [`docs/preface.md`](docs/preface.md). The honest scope
statement is [`docs/what-this-is-not.md`](docs/what-this-is-not.md).

## Conventions

- **★** = verified against a primary source, with locator.
- **☆** = unverified; the reason and all dead paths are logged.
- The metric is **self-assessed** and gated by underwriting knock-out rules;
  it is an observability layer, not a certification scheme.

## License

TBD — license stack decision is pending (coordination log D5). Do not assume
reuse rights yet.

---

Research branch of record: this repository's `main`. Work in flight uses
short-lived `feat/*` / `research/*` branches; published material lives on
`main` only.