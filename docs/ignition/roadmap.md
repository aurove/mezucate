# Mezucate — three-month Ignition roadmap

Prepared for the [Mezo Ignition Program](https://www.supernormal.foundation/initiative/mezo-ignition-program) (Supernormal Foundation). Companion to [`readiness.md`](./readiness.md). Thesis: [`application.md`](./application.md) §1 / hub [`README.md`](./README.md).

**Positioning:** yield-funded community growth for Mezo — Aurove Id20 Earn surplus → creator-selected contributors → optional MUSD cash-out.

**Protocol vs product (unchanged):**

| Layer | Truth |
|-------|--------|
| On-chain | Campaigns are epoch-independent. `maxRecipients` caps one `allocateRewards` call. Claims pay campaign Id20. Solvency floor = `totalPrincipal + allocatedYield`. |
| Product / dApp | Weekly proof threads are an off-chain workflow. Creators allocate when they choose. MUSD is a post-claim cash-out via Mezo CL. |

---

## How Ignition support maps to milestones

| Support | Maps to |
|---------|---------|
| Milestone MEZO (testnet → mainnet path) | Month 1–3 delivery below; funds gas, review time, and mainnet deploy ops |
| Mezo developer community / technical support | Month 2 fuzz CI hardening, fork E2E in CI, light security review kickoff |
| Path to Founder Program | Month 3 mainnet factory + production env flip after fail-closed registry |

---

## Month 1 — Testnet MVP + core workflows

| Milestone | Evidence | Pilot targets |
|-----------|----------|---------------|
| Live testnet factory + dApp | Factory `0x04aa…8856A` on Matsnet 31611; https://mezucate.vercel.app with `NEXT_PUBLIC_MEZO_ENV=testnet` | — |
| Full happy-path demo | IGN-04 checklist + tx hashes + 2–3 min recording | Team completes ≥1 full create → deposit → allocate → claim → optional cash-out |
| Copy + config safety | IGN-01…03 done | No silent mainnet→testnet address fallback |
| Fuzz refresh | IGN-05 Medusa report dated against current `Campaign.sol` | Zero failing assertions (or dated waive) |

**Pilot targets (Month 1 — mostly team / invited):**

| Metric | Target | Notes |
|--------|--------|-------|
| Campaigns created | ≥3 | Can include team-created Matsnet campaigns |
| Distinct sponsors | ≥5 | Wallet addresses with mPOS on a campaign |
| Contribution proofs | ≥10 | Off-chain proof weeks |
| Successful Id20 claims | ≥3 | On-chain `claim(recipient)` |
| MUSD cash-outs | ≥1 | Optional; counts as product validation |

Team test activity is labelled as such in any metrics report; organic usage is tracked separately from Month 2.

---

## Month 2 — Community pilot + security validation

| Milestone | Evidence | Pilot targets |
|-----------|----------|---------------|
| Community pilot | Issue / feedback log; non-team wallets in index | ≥1 organic (non-team) sponsor **or** contributor |
| Indexer integrity progress | IGN-10 / MC-APP-002 underway | Fabricated ingest rejected or disclosed as open ingest |
| Fork E2E | IGN-11 documented green run (or scheduled CI) | `MezucateEarnE2E` against pinned mainnet block |
| Creator trust UX | IGN-08 unverified badge live | Discover + detail show creator + unverified state |
| Donation surplus docs | IGN-07 | README / x-ray trust boundary |

**Pilot targets (Month 2 — distinguish organic):**

| Metric | Team | Organic |
|--------|------|---------|
| Active campaigns with principal > 0 | ≥2 | ≥1 preferred |
| Sponsors | continuing | ≥1 non-team |
| Contributors with proofs | continuing | ≥2 non-team |
| Allocations executed by creators | ≥3 | ≥1 preferred |
| Feedback items triaged | — | Issue log with severity |

---

## Month 3 — Mainnet readiness

| Milestone | Evidence |
|-----------|----------|
| Security review package | IGN-13 scope + known limits; kickoff or completed light review |
| Mainnet deploy artifacts | IGN-12 Hardhat `deployments/mainnet/` + verified bytecode |
| Registry + fail-closed | Mainnet entry in dapp `registry.ts`; `NEXT_PUBLIC_MEZO_ENV=mainnet` only after IGN-03 live |
| Production monitoring | MC-APP-009/010 baselines (index lag, campaign/claim metrics) |
| User risk disclosures | Unverified campaigns, no third-party audit (until done), donation surplus |

**Exit criteria for “mainnet factory live”:** Gate C items in [`readiness.md`](./readiness.md) checked or explicitly disclosed.

---

## Explicitly out of Gate A (do not block Ignition submit)

- Full third-party audit complete
- Mainnet factory already live
- Perfect indexer auth model
- Large organic TVL

Those are **funded milestones**, not application gates.

---

## Acceptance (IGN-06)

- [x] Roadmap committed and ready to paste into Ignition application.
- [x] Targets distinguish **team test activity** vs **organic usage**.
- [x] States how Ignition support ($ / community) maps to milestones.
