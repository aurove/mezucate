# Mezo Ignition Program — Mezucate evidence

Tracked documentation for the [Mezo Ignition Program](https://www.supernormal.foundation/initiative/mezo-ignition-program) (Supernormal Foundation). Apply via the rolling [Typeform](https://form.typeform.com/to/LCp2ZIYq). Related: [Mezo Founder Program](https://www.supernormal.foundation/initiative/mezo-founder-program) for mainnet-stage support.

**Program:** up to **$2,500 in MEZO**, milestone-based (testnet → mainnet), plus Mezo developer community support.

**Positioning:** yield-funded community growth for Mezo — Aurove Id20 Earn surplus → creator-selected contributors → optional MUSD cash-out.

## Protocol vs product

| Layer | Truth |
|-------|--------|
| On-chain | Campaigns are epoch-independent. `maxRecipients` caps one `allocateRewards` call. Claims pay the campaign Id20. Solvency floor = `totalPrincipal + allocatedYield`. |
| Product / dApp | Weekly proof threads are an off-chain workflow. Creators allocate when they choose. MUSD is a post-claim cash-out via Mezo CL, not the claim asset. |

Keep this table consistent in the application, demo narrative, landing copy, and READMEs.

---

## Eligibility criteria → where documented

Official criteria from the [program page](https://www.supernormal.foundation/initiative/mezo-ignition-program):

| # | Criterion | Mezucate evidence |
|---|-----------|-------------------|
| 01 | Functional prototype, MVP, or detailed technical spec | Live testnet dApp + factory; architecture in [`contracts/README.md`](../../contracts/README.md); product overview below |
| 02 | 3-month roadmap covering testnet and mainnet | [`roadmap.md`](./roadmap.md) |
| 03 | Integrate MUSD as a practical medium of exchange **or** deploy on Mezo | **Both:** Matsnet deploy ([`contracts` § Deployed](../../contracts/README.md#deployed-mezo-testnet)) + MUSD cash-out / donate ([`dapp/docs/musd.md`](../../dapp/docs/musd.md)) |
| 04 | Something new to the Mezo ecosystem | Thesis in [`application.md`](./application.md) §1 — yield-funded, quality-allocated community growth on Id20 |
| 05 | Validate on testnet with real usage and feedback | [`demo-checklist.md`](./demo-checklist.md) + Month 1–2 pilot targets in [`roadmap.md`](./roadmap.md) |
| 06 | Solo / small teams welcome | Eligible; no team-size gate |

## Document map

| Doc | Role |
|-----|------|
| [`roadmap.md`](./roadmap.md) | Three-month testnet → mainnet plan (IGN-06) |
| [`demo-checklist.md`](./demo-checklist.md) | Testnet E2E evidence + tx hashes (IGN-04) |
| [`application.md`](./application.md) | Paste-ready Typeform packet (IGN-09) |
| [`readiness.md`](./readiness.md) | Submit gates, engineering backlog IDs, definition of ready |
| [`../../contracts/README.md`](../../contracts/README.md) | Tech spec, trust boundaries, deploy addresses, x-ray / fizz |
| [`../../dapp/README.md`](../../dapp/README.md) | Product app; MUSD section → [`docs/musd.md`](../../dapp/docs/musd.md) |
| [`../../dapp/docs/storage.md`](../../dapp/docs/storage.md) | Campaign meta + donate/deposit asset paths |
| [`../../dapp/docs/event-index.md`](../../dapp/docs/event-index.md) | Event index / testnet validation plumbing |

## Product overview (criterion 01)

Mezucate turns yield from **Aurove liquid Mezo Earn (Id20)** into rewards for people who contribute meaningful work to Mezo projects.

1. A creator deploys a **Campaign** for an Id20 market and its gauge (`CampaignFactory.create`).
2. Anyone may **sponsor** (deposit Id20 → transferable mPOS) or **donate** (Id20 / Earn-wrap / MUSD → unallocated yield).
3. Anyone may harvest gauge rewards into the campaign; the **creator** allocates unallocated yield to recipients.
4. Anyone may call permissionless `claim(recipient)`; Id20 always pays to `recipient`.
5. Contributors optionally **cash out Id20 → MUSD** in the dApp via Mezo concentrated-liquidity swaps.

Live surfaces:

| Surface | URL / path |
|---------|------------|
| Production dApp (testnet) | https://mezucate.vercel.app |
| Growth referral campaign | `/app/growth` |
| Discover / campaigns / claims | `/app/discover`, `/app/campaigns`, `/app/claims` |

Repos: [aurove/mezucate](https://github.com/aurove/mezucate) · [mezucate-contracts](https://github.com/aurove/mezucate-contracts) · [mezucate-dapp](https://github.com/aurove/mezucate-dapp).

## Security evidence (not a substitute for audit)

| Artifact | Location |
|----------|----------|
| x-ray pre-audit | [`contracts/x-ray/`](../../contracts/x-ray/) |
| Medusa / Echidna fizz | [`contracts/README.md` § Audit](../../contracts/README.md#audit--security-readiness) — IGN-05 Medusa **81/0** (2026-12-10) |
| Fork E2E (opt-in) | [`contracts/test/fork/`](../../contracts/test/fork/) |

Disclose in the application: no independent third-party audit yet; mainnet factory not deployed.

## Assessment context

Earlier reassessment notes that informed the readiness backlog lived under local `designs/` (gitignored). The tracked source of truth for Ignition submit is this `docs/ignition/` tree plus the contracts and dapp READMEs linked above.
