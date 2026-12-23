# Build phases

*The monorepo shape and the P0–P4 sequence, each phase gated by pre-declared
exit criteria — validation before UX.*

## Monorepo skeleton (proposed; nothing created yet)

```
idzero/
├─ packages/
│  ├─ core/            # types + EDM metric (pure, no I/O) — the publishable kernel
│  ├─ log/             # hardware-signed append-only hash-chained act log
│  ├─ anchor/          # chain-head anchoring: RFC3161 | OTS | rekor adapter
│  ├─ mandate/         # short-lived scoped mandates; signing-boundary caps
│  ├─ bundle/          # PROVE bundles: evidence + verification instructions, NO composite score
│  ├─ verify/          # standalone verifier (~200-line target): clean-machine, no idzero deps
│  └─ console/         # CLI/dashboard: ANCHOR/MANDATE/SCORE/PROVE (local-only by default)
├─ ceremony/           # key-ceremony runbook + definition-of-done checklist
├─ docs/               # SPEC, THREAT-MODEL, CEREMONY, PUBLICATION-PRIVACY, TERMS
├─ test-vectors/       # golden cases E1–E4 seeds → ≥20, incl. tampered-bundle negative
└─ LICENSE             # Apache-2.0 · DISCLAIMER · SECURITY.md
```

## Phases and exit criteria

| Phase | Ships | Exit criteria (pre-declared) |
|---|---|---|
| P0 kernel | `core` + tests, no I/O | EDM golden tests pass, incl. the G2-cap case reproducing the capped reference result |
| P1 ANCHOR | ceremony runbook + `log` + first anchor | public root key exported **and independently fetched from another device/network**; score re-runs above the cap |
| P2 MANDATE | short-lived scoped mandates | one full expiry/re-issue cycle; caps enforced at the signing boundary, not by the agent |
| P3 SCORE | console dashboard | N acts scored live (N declared before start) |
| P4 PROVE | bundles + standalone verifier | **a stranger verifies a real bundle on a clean machine; a tampered bundle is rejected** |

## Sequencing rule

Docs are written **with** the phase that needs them: P0 = SPEC + test-vectors;
P1 = CEREMONY + THREAT-MODEL; P4 = README + TERMS + SECURITY + CONTRIBUTING.
No doc is written ahead of its phase — that is how solo projects rot.

## Scope discipline

This is a thin observation layer. Feature growth during the research phase is
the named failure mode: the book and the register compound; the tool's scope
is capped at log + verifier + bundle export. Everything else is integration,
not research.

Source: IDZero OSS stack v0.1 §3, §5 (2026-12-23).