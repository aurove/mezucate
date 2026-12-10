# IGN-09 — Ignition application packet (draft)

Paste-ready answers for the [Mezo Ignition Program](https://www.supernormal.foundation/initiative/mezo-ignition-program) Typeform. Keep aligned with contracts.

**Apply:** https://form.typeform.com/to/LCp2ZIYq

---

## 1. Thesis

Mezucate is a yield-funded community growth platform for Mezo. It turns yield from Aurove's liquid Mezo Earn positions (Id20) into rewards for people who contribute meaningful work to Mezo projects.

Differentiators:
1. **Community-funded growth** — anyone can sponsor a campaign, not only the project being promoted.
2. **Principal accessibility** — sponsors withdraw principal rather than spending it as a conventional marketing budget.
3. **Quality-based rewards** — creators allocate to chosen contributors instead of rewarding activity volume alone.
4. **Mezo-native yield** — funding comes from Id20 positions connected to Aurove and Mezo Earn.
5. **Optional MUSD cash-out** — contributors claim **campaign Id20** on-chain, then can swap to MUSD in the app via Mezo CL.

Ignition support advances another use for Mezo Earn yield and a mechanism for distributing value to ecosystem contributors.

---

## 2. Protocol vs product (must stay consistent)

| Layer | Truth |
|-------|--------|
| On-chain | Epoch-independent campaigns. `maxRecipients` caps one `allocateRewards` ballot. Claims pay Id20. Solvency floor = `totalPrincipal + allocatedYield`. |
| Product | Weekly proof threads are off-chain. Creators allocate when they choose. MUSD is post-claim cash-out, not the claim asset. |

Full roadmap: [`roadmap.md`](./roadmap.md).

---

## 3. Testnet deployment + dApp

| Item | Value |
|------|--------|
| dApp | https://mezucate.vercel.app (`NEXT_PUBLIC_MEZO_ENV=testnet`) |
| Chain | Mezo testnet (Matsnet) **31611** |
| CampaignFactory | `0x04aa089A3B1EC7f75EBE1D280224dA21C9B8856A` |
| Campaign implementation | `0x39B712922279D45ea09c90A6E662FE4Df5be8f76` |
| PositionRegistry | `0xB5048d82d945E11de7F1BeDbbE6933d0ccf568d6` |
| Explorer | https://explorer.test.mezo.org |

Repos:
- Workspace: https://github.com/aurove/mezucate
- Contracts: https://github.com/aurove/mezucate-contracts
- dApp: https://github.com/aurove/mezucate-dapp

---

## 4. Three-month roadmap (summary)

| Period | Milestone |
|--------|-----------|
| Month 1 | Testnet MVP + demo evidence + fuzz refresh (Gate A) |
| Month 2 | Community pilot, indexer integrity progress, fork E2E, unverified-creator UX |
| Month 3 | Mainnet readiness: review package, deploy artifacts, registry + production flip |

Pilot targets distinguish **team** vs **organic** usage — see roadmap doc.

---

## 5. Security / readiness evidence

| Artifact | Link / note |
|----------|-------------|
| x-ray pre-audit | [`../../contracts/x-ray/`](../../contracts/x-ray/) |
| Fuzz report | [`../../contracts/fizz_data/report.md`](../../contracts/fizz_data/report.md) — **Medusa 81/0** refresh 2026-12-10 (permissionless claim) |
| Demo evidence | [`demo-checklist.md`](./demo-checklist.md) (tx hashes + recording — fill before submit) |
| Criteria map | [`README.md`](./README.md) |

---

## 6. Honest gaps (disclose)

- No independent third-party audit yet (x-ray + Medusa/Echidna are readiness aids only).
- Mainnet factory **not** deployed; production stays on testnet until IGN-12.
- Event ingest is open-with-validation; server-side RPC verification of submitted logs is on the Month 2 roadmap (IGN-10).
- Fork E2E against live Mezo Earn is opt-in / Month 2 (IGN-11).

---

## Acceptance (IGN-09)

- [~] Single markdown ready to submit without contradicting contracts (this file).
- [ ] Demo (IGN-04) hashes + recording attached before final Typeform submit.
- [x] Package links to source repos and deployment artifacts; known limitations disclosed.
