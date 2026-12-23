# @idzero/core — the publishable kernel

Pure, no I/O. Effect–depth mismatch (EDM) with **prefix-closed depth** and
**underwriting knock-out gates**. Construct source of truth: the book in
[`docs/`](../../docs/SUMMARY.md) — Part I (ladder, gates, worked examples)
and Part III (kernel, threat model).

## Invariants (enforced by tests)

1. **Prefix closure, never max.** `prefixDepth` stops at the first unevidenced
   rung. A signed delegation at L4 over an unbound key (L2 absent) scores
   depth 1, not 4 — the delegation-laundering case,
   [`docs/part1/delegation-laundering.md`](../../docs/part1/delegation-laundering.md).
   `maxPresentDepth` exists **only** as a named counterexample in tests.
2. **Gates never raise EDM.** Knock-outs flag and cap interpretation; they
   never change the arithmetic and never average into it.
3. **Label bound in-band.** Every result carries `label: "self-assessed"`.
4. **EDM is an index, not a measurement.** Stipulated weights; no
   decision-relevance claim until κ exists (docs/part2/).

## Scope boundaries (what this kernel is NOT)

- **No log integrity.** The append-only hash-chained log is P1; this package
  never touches I/O.
- **No chain verification.** Tamper detection (fixture E3) is the verifier's
  job, P4. The kernel cannot see a tampered bundle — that blindness is
  documented, not hidden (`test-vectors/E3-tampered.json`).
- **No capture-time corroboration.** Lying at capture under endpoint
  compromise is out of scope; see `docs/part3/threat-model.md`.

## Running

Zero runtime dependencies. Node ≥ 23.6 runs the TypeScript directly
(native type stripping); a compiled `tsc` build ships at publication.

```sh
npm test        # node --test on the .ts suites
npm run typecheck
```

## Status

**P0 — kernel + golden tests.** Exit criteria: golden tests E1/E2/E4 pass,
including the G2-cap case (the reference ceremony state, historical display
39/100 Tier 1 capped — the retired 100-point composite is a fixture note,
not re-fabricated here).