# The key ceremony

*How a signing identity is founded, and the definition-of-done that makes the
founding verifiable by someone else.*

## The reference case (sanitized)

The project's founding act — the ceremony that established the first signing
identity and the evidence log — **failed its own gate**. The public anchor was
never exported; gate G2 ("public anchor discoverable by independent fetch")
fired, and the act was scored FAIL-capped. That failure is the instrument's
first and strongest data point: the gate fires on its author.

## The runbook (draft)

1. **Generate.** Key generated on a device-bound authenticator or HSM;
   private material never leaves the boundary.
2. **Bind.** Binding statement produced and verified at L2 (proofing artifact
   recorded, age stamped).
3. **Sign the genesis act.** First log entry signed at write time with the
   hardware-held key; chain head computed.
4. **Export and anchor.** Chain head posted to the external anchor
   (RFC 3161 / OpenTimestamps / Rekor); receipt recorded in the log.
5. **Independent fetch.** A second device or network — not the founding
   machine — fetches the public root and anchor receipt. This is the
   definition-of-done.
6. **Re-score.** The founding act is re-scored after the anchor export; the
   before/after demonstration (the G2 flip) ships with the artifact.

## Definition-of-done

**The public root key is exported AND independently fetched from another
device/network.** A ceremony without step 5 is an unfinished ceremony,
regardless of how good steps 1–4 look. The reference case failed exactly
here, which is why this chapter exists and why the gate registry carries it
as G2.

## Why the ceremony matters to the study

It is the one act the project has end-to-end: its evidence, its gate failure,
its re-scoring path. It is simultaneously the strongest narrative asset (the
instrument caught its author) and the weakest evidence (a failed gate proves
the gate fires, nothing more). The corpus expansion exists to make the
instrument prove more than that.

Source: IDZero OSS stack v0.1 §5 (P1 exit criteria); external expert review
inputs (Appendix A, D13); construct-and-anticipation memo v0.1 §3 (E2).