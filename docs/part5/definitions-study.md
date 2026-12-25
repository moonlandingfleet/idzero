# Defining the Digital Self: Identity Registers, Proof Mechanisms, and External Anchors

This chapter adapts a 2026-12-21 study that mapped how a personal digital-identity system ("the vessel") reflects its signer: the nine distinct registers in which the reflection is recorded, the three mechanisms by which the signer proves they are acting, and the external standards that decide whether such a reflection counts as identity anywhere outside one's own disk. Personal material from the study is omitted; findings are stated as general design findings. Status tags from the source are preserved: **[U]** = unverified, could not be confirmed at check time.

---

## 1. The nine registers of a digital reflection

A personal identity corpus records its subject in nine distinct registers. They are not the same kind of knowledge, and they have very different strength. Reading them as one block is how people get misled by their own systems.

### Layer A — Civil identity

The full legal name, national ID number, education records, and thesis metadata live in a single register file. Two structural findings generalize to any such system:

- **Finding A1 — civil identity lives in exactly one place.** That single file is the bridge between the state's version of the person and the constructed version. It is also the highest-risk file in the corpus (see §5.1).
- **Finding A2 — the state layer is thin.** If the corpus holds no passport, address, or birth date, the digital persona cannot produce a link between its claimed legal identity and any body a court, registry, or bank would accept. The link is *asserted, not evidenced*. Keeping the state layer thin may be defensible by design, but the gap must be named.

### Layer B — Named office identity

The instrument constituting the office names the principal as the source of its power, and that naming sits inside the hash-sealed law layer. The legal name is thereby bound to the corpus's own integrity mechanism.

### Layer C — Persona name forms

- **Finding C1 — multiple name forms and no canonical one.** A corpus accumulates a full legal form, a short form, an office form, and a first-name-only form. Inside a private system this is harmless. For any external claim — a patent filing, a contract, a credential, a wallet — **one canonical legal string must be fixed, and it must match whatever the state holds.** This is the cheapest and highest-value fix in the whole identity layer.

### Layer D — Character and voice (self-description)

The values, voice rules, and persona cards of such a system are usually **agent-authored**: seeded by an assistant "at the principal's request and direction". They are faithful readings, but they are readings.

- **Finding D1 — most of this layer was written by agents, not by the principal.** The part that is actually the principal's is the quoted first-person text: dated mission statements and maxims.
- **Finding D2 — the blank in the principal's own hand.** The one section reserved for self-description in the principal's own words was empty. That absence is itself evidence, and it was the clearest gap in the whole reflection.

### Layer E — Behavioural identity (the strongest evidence)

Built **bottom-up from what the principal actually did** — tool transcripts, dated sessions, usage rows — rather than from what anyone believes about them. Its "signature behaviors" are each tied to a named project and a dated instance: verdict-before-build, gates-never-trust, verified-vs-claimed-always ("Never report success without the artifact"), provenance and append-only history ("if it's not in the vault, it's not real"), decision registers that carry *rejected* entries with reasons, model-shopping under recorded constraints, verification always by the principal's own clicking, liberal run-kill discipline.

- **Finding E1 — this is the most defensible identity artifact.** Not because it is flattering, but because it is *falsifiable*: it names stores, dates, and counts. A description of a person that can be checked against logs is worth more than one written by a friend. If a digital persona's claim to track a real person must be proven, this layer is where you start.

### Layer F — Authored will (verbatim, dated utterances)

The standing-law register quotes the principal **verbatim — typos preserved — each with a date**, and records where each maxim became law (e.g. "show me, wait for approval, then you get to work" → Article II; "humans judge, AI analyzes" → dated 2026-10-16). A parallel list tracks rules that are practiced repeatedly but are *not yet law*.

- **Finding F1 — this is the closest thing in the corpus to a signature of the principal's mind.** Verbatim, dated, traceable to the moment, and not drafted by counsel — the layer a legal reader would find most probative.

### Layer G — Lineage

An archive of prior ventures, one lineage tree, and the observation patterns in it: constitution-first always (every venture opens with a charter); "the meta-layer always wins" (when a product gets hard, build the tool that would build the product); and — **"there is not a single 'why I stopped' note in the archive."** Abandonment is marked by polish, then silence.

- **Finding G1 — a structural tension worth naming.** The lineage register documents a habit of starting many things and finishing few, while the constitution seals a Finisher Principle as law. The law names the failure mode. That is honest, and it is among the most useful things the vessel knows about its principal.

### Layer H — Hardware and body as identity

The identity anchor here is a **chain of objects, not an institution**: a designated USB "signet" (a physical seal that binds the code to its maker), a specific laptop, a phone, a tablet — public halves stored, private halves never leaving the device.

- **Finding H1 — the object chain is real and is also the weakest link externally,** because nothing outside the principal's house can confirm any of those objects are theirs.

### Layer I — Relationship and continuity

A springing power is drafted: named human fiduciaries, a two-of-three rule for determining incapacity, and a custodians' directive written to be readable by custodians of digital assets. Contact routes are deliberately *not* stored in the corpus.

- **Finding I1 — the continuity layer is drafted but unarmed.** There is no evidence yet that the named fiduciaries know they are fiduciaries, hold a copy, or could act. **A springing power that the springers do not know about does not spring.**

---

## 2. The institutional-fiction layer

The corpus describes an organisation: a board, C-level roles, dozens of staff agents, seat-instruction charter files, and a chain of office. The governance register then records the truth about it: control is **ex-ante** (charters, briefs, ratification) and **ex-post**; there is no instance of the principal intervening mid-run. And a key finding: **nothing authenticates the sovereign** — briefs and quorum exceptions arrive as plain text with no signature; agents distinguish "the Chairman" from "whoever can post to the shared channel" by convention only. Custody of the posting API key is, today, custody of the board.

The founding instrument closes the door the organisation might otherwise walk through:

- Article III(1): **"No es persona."** The office is not a person and shall never present itself as one.
- Article V(4): a persona elevated to principal is a non-waivable limit.
- Article IX: no agent or persona may constitute itself a principal; an act by an actor without mandate is void *ex tunc*.

**The honest asymmetry:** the organisation looks like a company of dozens of agents; the authority is one human and a handful of browser profiles. Both statements are true, and the vessel's own legal posture says so: *"not a legal entity in any jurisdiction."* For identity purposes this is the key point: the digital persona is **not** a legal subject, and its own law insists on that. It is a strength (it cannot impersonate a person) and it is the answer to the standing question — a persona cannot own the patent; only the natural person can.

---

## 3. The three mechanisms by which "you" exist digitally

The vessel has three separate ways of proving it is the principal acting. They are different, and only two of them work at all.

| Mechanism | What it proves | Where it lives | Status |
|---|---|---|---|
| **Textual identity** — `MANIFEST.sha256` over 9 law files (`hash*file` form) | the law text has not changed | `MANIFEST.sha256`; a documented seal ritual | **Working.** 9 entries, including the founding instrument and the org-posture file |
| **Authorial identity** — root Ed25519 key, the principal's terminal, three masked words | the principal signed four documents | four `.sig` files (4 × 64 B); encrypted secret key (88 B) | **Half-working.** The signatures exist. **The public key does not** — it is absent, confirmed at study time. Nobody, including the principal, can verify them. |
| **Presential identity** — device quorum + PIN | a device holding the principal's secret approved this act | two sealed decision records (one tier-3 3/3, one tier-2) | **Working, weakly.** A "device" is a browser profile: the keypair is born in the page and the secret is saved to `localStorage`. Two registry rows can be one machine. |

**Finding H2 — this is the shape of the principal digitally:** a hash of nine files, four signatures that currently cannot be verified by anyone, and four browser profiles that know a PIN. That is the whole external footprint of the authority.

---

## 4. What is missing for the reflection to be recognisable outside the disk

Ranked by how much each changes the signer's position. All are acts of the principal, not of the analysis.

1. **Publish the public half of the root key.** Without it, the four sealed signatures are unreadable. This is the single largest gap: the strongest identity act is currently unprovable by a third party. A draft export script already exists.
2. **Fix one canonical legal name string** and use it everywhere (Finding C1).
3. **Timestamp the manifest** so the text has an externally attestable date — RFC 3161 (Standards Track, verified) and/or OpenTimestamps (active, verified). The Venezuela-side equivalent in the same research: SUSCERTE / PSC, *"prueba legal de autoría y fecha cierta"*.
4. **Wrap one existing seal as a W3C `DataIntegrityProof`** (`eddsa-jcs-2022`, `did:key`). Same key, same math — this is the label that makes the output legible to an outside verifier.
5. **Get one conformance test run.** OpenID4VP / OpenID4VCI conformance suites are free and open for self-certification (OpenID announcement 2026-08-07, verified). That is the first claim an outsider can confirm rather than trust.
6. **A public identifier that is not a device.** DID Core (W3C Rec 2022-07-19) is the form; did:key is a Community Group report, **not** a Recommendation **[U]**. The identity should outlive the laptop.
7. **Arm the continuity layer** (Finding I1): the fiduciaries must know, hold a copy, and be able to present the custodians' directive.
8. **Fix the browser-profile devices** into hardware-bound keys (WebAuthn/passkey — already planned as v1.1 in the ledger).

---

## 5. Two findings the vessel does not yet know about itself

### 5.1 Civil identity committed and pushed — while the rules forbid secrets in the corpus

Checked at study time on the git-tracked copy:

- `.gitignore` contains only `__pycache__/` and `*.pyc`. Nothing about personal data.
- The formation record, memory file, authenticators file, and founding instrument are all **git-tracked**.
- The **national ID number is present in the committed tree and already on the remote branch**.
- Local state: `main…origin/main [ahead 18]` — 18 commits unpushed.
- Separately, the second copy of the corpus has **no remote at all**, while the stated three-copy rule names a git remote as the third copy. The third copy exists on one branch, not on the second machine.

**What this means.** The design's "no secrets in the corpus" rule protects credential *values* well — device public keys only, fiduciary contact details deliberately unstored, tokens flagged for removal. It has no rule about **the principal's own identifying data**, which sits in tracked, pushed history. If the repo ever becomes public, or is forked, or a token leaks, then the full name, national ID number, university, thesis title, and fiduciary names travel with it. Git history cannot be quietly edited; it has to be rewritten. The exposure warrants an explicit decision: a written ruling that PII is acceptable there, or a redaction plan.

### 5.2 The ratification question — ratified, with a fragile residue

An earlier working flag of a "ratification contradiction" was wrong and is withdrawn. The ratification entry **does exist** in the ledger, exactly as the constitution's final line demands: the founding reached quorum 3/3, the principal signed the four founding documents with the root key, and the paper ritual was retired by a recorded ruling.

But three residues remain — the documents no longer tell the truth about their own state:

1. The constitution file still shows an **unchecked attestation box** with blank signature and date, in both copies. A reader who reads only that file concludes the office has *no* authority. The correct answer is in the ledger, one file away.
2. The matrix file's header still reads **"DRAFT v0.1 — NOT YET ACTIVE"** after ratification. That header is false; the file is sealed, signed, and cited as live law.
3. The document actually signed carries its own **unchecked attestation boxes** and the "NOT YET ACTIVE" header. So the signed artifact, taken alone, states of itself that it is not active. The authority claim rests on the ledger entry, not the signed text — legitimate under the project's own law, but an unusual and fragile construction: the strongest evidence (a cryptographic signature) is attached to a document that disclaims its own force.

None of these are the analyst's to fix — amending law is the top tier, reserved to the principal. They are listed so the principal can decide whether to close them with a single attestation-and-amendment ceremony.

---

## 6. What the record itself declares it does not know

A study that only reports what is present is flattering, so the vessel's own blind-spot register matters:

- **The founding intuition is unwritten.** The core "AI as staff" idea exists only as artifacts (charters, agent designs) — never in the principal's own sentence. A ruling node in the principal's words is owed.
- Large slices of the record are **format-locked or encrypted**: some tool conversations are unreadable outside their apps; one era is "operationally empty" — not lost, but sessions that could not execute a single tool call. The silence *was* the content.
- An **unresolved pseudonym** appears in one history table and is explained by no other store. Flagged in the register as "a question, not a claim."
- The audio files are source material, not the principal's dictations; the voice-extract index is empty by design. **The principal's voice is literally absent from the corpus** except through the dated written maxims.
- A **dignity-redaction policy**: intense personal passages were read and deliberately left unstaged; originals untouched. *"A mind-vessel that hoards its owner's worst moments is not a seal, it is a liability."*

And the vessel's own fidelity test — the **REBUILD EXAM**: boot a fresh model from the vessel alone and score both axes — 20 questions it should answer **and 20 it should correctly answer "unknown."** A system that confidently invents its way through unknowns fails. That is the right instrument for testing whether a digital reflection is faithful, and it was already designed. It had not been run.

---

## 7. External sources — how a digital self is established outside one's own disk

Verified against the publishing bodies (2026-12-21). **[U]** = could not be confirmed at check time; verify before relying on it.

**Identifier and credential form**

- W3C **DID Core 1.0** — Recommendation 2022-07-19. The form of a self-sovereign identifier.
- W3C **Verifiable Credentials Data Model 2.0** — Recommendation 2025-05-15.
- W3C **VC Data Integrity 1.0** and **Data Integrity EdDSA Cryptosuites v1.0** — Recommendations 2025-05-15 (`eddsa-rdfc-2022`, `eddsa-jcs-2022`). The conformant wrapper for the Ed25519 signatures such a system already produces.
- did:key — W3C **Community Group** report, not a W3C Recommendation. Usable, weaker standing.
- **OpenID for Verifiable Presentations 1.0** — Final 2025-07-09; **OpenID for Verifiable Credential Issuance 1.0** — Final 2025-09-16; **HAIP 1.0** — Final 2025-12-24 (binds SD-JWT VC + the ISO/IEC 18013 mdoc family).
- **OpenID Federation 1.0** — Final 2026-02-17. Trust-anchor / trust-chain model for a private consortium.
- OpenID conformance test suites for OpenID4VP and OpenID4VCI — free, open self-certification (OpenID announcement 2026-08-07).

**Time and non-repudiation**

- **RFC 3161** — Time-Stamp Protocol, Standards Track, August 2001.
- **OpenTimestamps** — opentimestamps-client (active, 440 stars / 127 forks at check time), anchors into Bitcoin; no account, no vendor.
- **C2PA** — spec.c2pa.org, Joint Development Foundation. Provenance and content credentials.

**Assurance and evaluation**

- **NIST SP 800-63-3** — Digital Identity Guidelines (June 2017), superseded. 800-63-4: **★ Final July 2025 — corrected 2026-12-25 (the source's [U] was a check-time transport failure); DOI 10.6028/NIST.SP.800-63-4; citable as final.**
- **ISO/IEC 17065** — conformity assessment bodies certifying persons. **[U]**.
- **eIDAS 2.0** — Regulation (EU) **2024/1183** (a correction of an earlier note that cited 2024/1749), the EU trust-framework pattern: trust lists, qualified trust service providers, the EUDI Wallet.

**Downgraded — do not build on it**

- **"Agent Authenticator"** — `draft-ganesan-agent-authenticator-00`, 2026-11-15, status "I-D Exists", revision **00**, individual draft, 35 pages. By the project's own rule ("never depend on a draft that can break") it is quarantined. Watch, do not use.
- IEEE P3863 / P3864 (hardware identity), WIPO Global ID — **[U]**, unverified.

**Venezuela-side instruments** (only locally verifiable; government sites did not resolve from the study machine)

- **SAPI** — patent and copyright registry; *Programa de Computación y Base de Datos* registration = "prueba legal de autoría y fecha cierta"; absolute novelty (no grace period); moral rights irrenunciable and unlimited.
- **SUSCERTE** — the national certification body for electronic signatures; whether an individual can obtain a qualified certificate, and at what cost, is **unverified**.
- **PSC** — certification lists. Unverified.

---

## 8. The short reading

The study's own conclusion, generalized: the digital reflection was rich, careful, and evidence-grounded — and largely **written about the principal by others**. What was thin was the part written **by the principal**: the empty self-notes, the unwritten founding intuition, the empty voice extracts, the unfilled contact fields, the unchecked attestation boxes.

To make the digital reflection a true one, the missing material is not more analysis. It is the principal's own sentences, in the places already reserved for them.

---

*Source: study-real-identity-in-digital-2026-12-21.md (2026-12-21).*