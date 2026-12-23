# Identity Landscape Matrix: Who Issues, Who Governs, Whom You Trust

This chapter surveys the four structural "rails" of digital identity — government, corporate, open-standard/OSS, and self-sovereign wallet — scores each against a fixed set of criteria, and distils a ten-point checklist applicable to any candidate rail or blueprint. It adapts the landscape matrix of 2026-12-21; judgments marked **(judgment)** are the author's assessments, not sourced fact, and every factual claim cites a source at the bottom.

---

## 1. The four rails

| Rail | Examples | Nature |
|---|---|---|
| **A. Government / sovereign** | EU EUDI Wallet (eIDAS 2.0, Reg. (EU) 2024/1183), national eIDs (DE nPA, IT SPID, ES Cl@ve, EE-ID/e-Residency), India Aadhaar + AEPS, US CAC/PIV, ICAO PKD e-passports | Law + state |
| **B. Corporate CIAM / enterprise IAM** | Microsoft Entra, Okta, Ping Identity, CyberArk, Auth0 | Contracts + vendor |
| **C. Open standards + open source, self-hosted** | OpenID4VP/4VCI, W3C VC/DID/DataIntegrity; OSS: Keycloak, Ory, Janssen/Gluu, WSO2, X-Road, Walt.id wallets, OpenWallet Foundation (LF) | Open license + community |
| **D. Self-sovereign / wallet (VC model)** | did:key / did:web + VC + selective disclosure (SD-JWT, BBS), DIDKit, Veramo, AnonCreds lineage | Your keys, you issue to yourself, third parties countersign |

### Rail A — Government / sovereign

Identity issued under law by a state or supranational framework. The exemplar stack today is the EU EUDI Wallet under eIDAS 2.0 (Regulation (EU) 2024/1183), alongside national eID schemes (Germany's nPA, Italy's SPID, Spain's Cl@ve, Estonia's e-Residency), India's Aadhaar and AEPS, US CAC/PIV credentials, and ICAO PKD e-passports. Its backing is law plus state trust lists: the strongest position in a courtroom, the weakest in exit.

### Rail B — Corporate CIAM / enterprise IAM

Identity as a purchased service: Microsoft Entra, Okta, Ping Identity, CyberArk, Auth0. Backing is contractual — MSA/SLA, vendor obligations, audit reports — with no statutory force of its own, but strong engineering assurance and global recognition by contract.

### Rail C — Open standards + open source, self-hosted

The protocols (OpenID4VP/4VCI, W3C VC/DID/Data Integrity) plus open-source implementations: Keycloak, Ory, Janssen/Gluu, WSO2, X-Road, Walt.id wallets, and the OpenWallet Foundation under the Linux Foundation. Backing is the auditable code, the community governance, and your own operational competence. You are the root.

### Rail D — Self-sovereign / wallet (VC model)

did:key / did:web identifiers with Verifiable Credentials and selective disclosure (SD-JWT, BBS), built on toolkits such as DIDKit and Veramo, in the AnonCreds lineage. The signer issues to themselves; third parties countersign. Backing is cryptography plus whoever countersigns — strongest privacy, weakest unilateral authority.

---

## 2. Criteria-by-rail scorecard

Scale: ● strong, ◐ partial/mixed, ○ weak/absent. (judgment) = the author's assessment, not sourced fact.

| Criterion | A. Government | B. Corporate IAM | C. OSS self-hosted | D. Self-sovereign wallet |
|---|---|---|---|---|
| Legal force of signatures/seals | ● (qualified e-signature = handwritten equiv. under eIDAS) | ◑ (contract-grade, rarely qualified) | ○ by itself; ● if anchored to a qualified TS | ○ unless combined with qualified issuer |
| Recognition across borders | ◑ (intra-EU mutual recognition; outside, patchy) | ● (global by contract) | ◐ (depends on verifier acceptance) | ○ today, growing |
| Open spec / auditability | ◐ (ETSI/ISO public; implementations vary) | ○ (closed) | ● (Apache-2.0/MIT/EUPL, forkable) | ● (open specs) |
| Root custody (who holds the root) | State | Vendor (or your tenant, on their infra) | **You** (hardware/HSM) | **You** (device/HSM/wallet) |
| Conformance proof | ● state lists / trust lists | ◐ SOC2/ISO certs (of vendor) | ● OpenID self-cert, free suites | ◐ OpenID conformance + community tests |
| Privacy by default | ○–◐ (gov scale, linking risk) | ◐ (vendor telemetry) | (design-dependent) | ● (selective disclosure, unlinkability) |
| Cost to you | Low–free at point of use | Per-seat / per-MAU SaaS | Infra + ops only | Infra + wallet, near zero license |
| Vendor lock-in | Medium (state dependency) | High | Low | Low |
| Revocation & recovery | ● (legal + state PKI) | ● (vendor SLAs) | ● your design | ◐ (must design it: key loss = identity loss) |
| Scale / load | ● national | ● enterprise | ◐ depends on your ops | ◐ early field, growing |
| Jurisdictional exposure | ● (sovereign law applies) | ◐ (vendor's domicile/regulators) | ○ (no state dependency) | ○ |

---

## 3. What "backing" actually means, rail by rail

- **A (government):** backed by law + state trust lists + eIDAS/qualified status. Your proof is a qualified certificate or wallet credential anchored to a member-state trust list. Strongest in court, weakest exit.
- **B (corporate):** backed by contract (MSA/SLA), vendor obligations, audit reports. No statutory force of its own; strong engineering assurance.
- **C (OSS):** backed by the code (auditable), the community (maintainers, CNCF/LF governance, Keycloak/Ory/Janssen lineages), and your own operational competence. No external legal force; you are the root.
- **D (wallet/SSI):** backed by cryptography + whoever countersigns your credential. A self-issued VC is self-asserted evidence, not third-party assurance. Strongest privacy, weakest unilateral authority.

---

## 4. The eras, one line each

- **1930s–45:** Hollerith punch cards at industrial scale — the Nazi Dehomag (IBM subsidiary) used them to tabulate and persecute; on the US side the same technology was used for Japanese-American internment tracking (War Relocation Authority). Identity technology is a *power* tool from birth. Sources: Wikipedia "IBM and World War II"; Edwin Black, *IBM and the Holocaust* (2001, contested by IBM).
- **Post-war → 1980s:** state registry centralization; US Privacy Act 1974; census confidentiality rules.
- **1990s–2005:** PKI + X.509 + browsers; corporate SSO (SAML); directories (LDAP/AD).
- **2007–2016:** OAuth 2.0, OpenID Connect (2014), SCIM; OSS IAM (Keycloak 2014, Gluu, Ory lineage).
- **2014–today:** eIDAS (2014), GDPR (2016/18), India Aadhaar (2010s, 2018 Supreme Court limits), OpenID AB/FAPI; 2019+ SSI/DID wave.
- **2024–2026:** eIDAS 2.0 / EUDI Wallet mandates (Regulation (EU) 2024/1183); W3C VCDM 2.0 + Data Integrity 1.0 final (May 2025); OpenID4VP/4VCI/OpenID Federation finals; OpenWallet Foundation → LF Decentralized Trust; free OpenID conformance suites (announced 2026-08-07).

---

## 5. A ten-point criteria checklist for any candidate rail (and for one's own blueprint)

| # | Criterion | The question to ask |
|---|---|---|
| 1 | **Spec status** | Is it Final/Recommendation (W3C) / Final (OpenID) / Standard (RFC/ETSI)? If draft → pin as experimental only. |
| 2 | **License** | OSD-conformant, no field-of-use traps; repo with ≥2 maintainers/organizations. |
| 3 | **Conformance** | Is there a public test you can run and pass? (OpenID conformance CI, interoperability events.) |
| 4 | **Root custody** | Who can sign last? If someone else must sign for you, you're a tenant, not an owner. |
| 5 | **Legal anchor (only where needed)** | eIDAS qualified TS for EU-equivalent signatures; a local PSC (e.g. Venezuela's SUSCERTE PSC list — unverified, check) for domestic legal effect. |
| 6 | **Exit** | Can you export keys, move them to another stack, and still verify historical credentials? If no → lock-in. |
| 7 | **Privacy** | Do claims support selective disclosure? Is linkability across verifiers prevented (SD-JWT / BBS)? Are biometrics device-local only? |
| 8 | **Revocation & death/incapacity** | Is there a published revocation path and a continuity path that doesn't expose the root? |
| 9 | **Auditability** | Is every trust decision re-derivable from public artifacts (lists, logs, transcripts), not from vendor faith? |
| 10 | **Governance of the spec itself** | Neutral foundation (OpenID Fdn, W3C, ETSI, LF) beats a single-vendor project. |

---

## 6. Applying the matrix to a signer-side project

- **What rail A offers** (e.g. EUDI / a qualified TS): legal force in EU- or EU-equivalent regimes, but the signer surrenders key-custody economics and accepts state-legal exposure. Reserve for transactions that need it.
- **What C+D gives today**: auditable mandate instruments, self-hosted verifiers (Keycloak/Ory), W3C VC + Data Integrity proofs, OpenID4VP interoperability — private, portable, verifiable *without* state or vendor. This matches the constraint of a signer-side design: proof without exposure.
- **Open gap: legal standing.** No open standard grants it. Only a contract, a trust framework, or statute does. A private governance instrument (letters patent constituting a signing office) is valid as between consenting parties, not as a sovereign decree. Design it to plug into a trust framework later (e.g. OpenID Federation entity statements) rather than to imitate one.

---

## Sources

- wikipedia.org/wiki/IBM_and_World_War_II; Edwin Black, *IBM and the Holocaust* (2001) — contested by IBM.
- Regulation (EU) 2024/1183 (eur-lex.europa.eu) — amends eIDAS 910/2014.
- openid.net — OpenID4VP/4VCI/Federation/HAIP final dates; free conformance suite.
- openwallet.foundation (Open Wallet Foundation → LF Decentralized Trust); x-road.global; keycloak.org; ory.com; identity.jboss.org (Keycloak).
- W3C: DID Core (2022-07-19), VC Data Model 2.0 + Data Integrity (2025-05-15).

**Honest caveats:** the scorecard and the era/application analysis are the author's judgments; legal effect varies by jurisdiction; verify SUSCERTE status, SAPI practice, and local PSC options before relying on any rail; no rail substitutes for the principal's own consent ceremony.

---

*Source: identity-market-matrix-2026-12-21.md (2026-12-21).*