# Mezucate — Ignition readiness

Working document for the [Mezo Ignition Program](https://www.supernormal.foundation/initiative/mezo-ignition-program) (Supernormal Foundation). Combines the submit checklist and the engineering readiness backlog (10 Dec 2026). Apply after a focused readiness pass — not after mainnet launch or a full audit.

**Program (official):** up to **$2,500 in MEZO** milestone-based (testnet → mainnet); rolling admissions; [apply](https://form.typeform.com/to/LCp2ZIYq). Related: [Mezo Founder Program](https://www.supernormal.foundation/initiative/mezo-founder-program) for mainnet-stage support.

**Objective:** Get Mezucate through Ignition evaluation, a credible community testnet pilot, and eventually a safe mainnet deployment.

**Positioning (submit as):** yield-funded community growth for Mezo — Aurove Id20 Earn surplus → creator-selected contributors → optional MUSD cash-out.

**Protocol vs product (must stay consistent everywhere):**

| Layer | Truth |
|-------|--------|
| On-chain | Campaigns are epoch-independent. `maxRecipients` caps one `allocateRewards` call. Claims pay the campaign Id20. Solvency floor = `totalPrincipal + allocatedYield`. |
| Product / dApp | Weekly proof threads are an off-chain workflow. Creators allocate when they choose. MUSD is a post-claim cash-out via Mezo CL, not the claim asset. |

**Architectural note:** Keep weekly epochs out of the contracts unless protocol-level enforcement becomes necessary. Permissionless sponsorship, creator-controlled allocation, transferable positions, and permissionless claims stay simpler and more flexible. Weekly proof cycles remain a dApp workflow; the UI must make that distinction explicit.

Repos: `dapp` = `mezucate/dapp` · `contracts` = `mezucate/contracts` · `workspace` = `mezucate/`

Assessment context: [`README.md`](./README.md#assessment-context). This `docs/ignition/` tree is the GitHub source of truth; local `designs/ignition-*.md` copies are untracked working notes.

---

## Status legend

| Mark | Meaning |
|------|---------|
| `[ ]` | Not started |
| `[~]` | In progress |
| `[x]` | Done (acceptance met) |
| `[>]` | Deferred past Ignition submit (roadmap month 2–3) |

## Priority definitions

| Priority | Meaning |
|----------|---------|
| **P0** | Must resolve before Ignition submit / broader testnet usage |
| **P1** | Same week as submit, or required for a credible pilot |
| **P2** | Product integrity, ops, and month 2–3 milestones |
| **P3** | Launch preparation and growth readiness |

IDs:

- **IGN-*** — Ignition submit track (gates the application).
- **MC-CON-*** / **MC-APP-*** / **MC-WS-*** — Engineering backlog (contracts / dapp / workspace). Overlaps with IGN are noted inline; do the work once under the IGN item when both apply.

---

## Suggested execution order

```text
IGN-01, IGN-02          →  copy (parallel)  [= MC-APP-004, MC-APP-006]
IGN-03 + MC-WS-001      →  registry fail-closed + single config source  [= MC-APP-001]
MC-CON-001…004          →  accounting / epoch semantics / mPOS / clone isolation
IGN-05                  →  fuzz refresh (long-running; start early)  [= MC-CON-005]
IGN-04                  →  demo once copy + config are sane  [= MC-APP-007]
IGN-06, IGN-09          →  roadmap + application packet  [= MC-WS-004]
IGN-07, IGN-08          →  trust docs + unverified badge  [= MC-CON-007, MC-APP-005]
MC-APP-002, MC-APP-003  →  indexer verify + deploy config validation (P0 eng / IGN-10 path)
IGN-10…14 + remaining MC →  post-submit / funded milestones
```

**Release principle:** Do not delay the Ignition application until every mainnet-readiness task is complete. Use the application to fund and support the work, while presenting a realistic testnet-first roadmap and clearly disclosing what remains unverified.

**First five issues to open:**

| ID | Priority | Repo | Title |
|----|----------|------|-------|
| IGN-03 / MC-APP-001 | P0 | dapp | Fail closed on missing chain configuration — **done locally** (prod env check + deploy remain) |
| MC-CON-001 | P0 | contracts | Formalize campaign solvency and reward invariants |
| MC-APP-002 | P0 | dapp | Verify indexed events against authoritative RPC logs |
| IGN-05 / MC-CON-005 | P1 | contracts | Refresh stateful fuzzing against current contracts |
| IGN-01 / MC-CON-002 | P0 | dapp + contracts | Align epoch / maxRecipients semantics (docs + UI; keep off-chain) — **copy done; contracts docs/tests remain** |

---

## Definition of “ready to apply”

All of the following are `[x]`:

1. IGN-01, IGN-02, IGN-03  
2. IGN-04 evidence attached  
3. IGN-05 Medusa refresh recorded (or explicitly waived with dated risk note — prefer refresh)  
4. IGN-06 + IGN-09 application packet  

Then submit via the rolling Ignition application ([program page](https://www.supernormal.foundation/initiative/mezo-ignition-program) · [Typeform](https://form.typeform.com/to/LCp2ZIYq)). Review SLA on the program page is about three weeks to a discovery call. Mainnet deploy and full audit remain **milestones**, not gates.

---

# Track A — Ignition submit (IGN)

## P0 — Before submitting the application

### IGN-01 · Align landing + SEO copy with contracts
**Repo:** `dapp` · **Also covers:** MC-APP-004 (reward-asset messaging), part of MC-APP-006  
**Why:** Landing still sells weekly on-chain epochs and native mUSD payouts.

**Files (non-exhaustive):**
- `src/components/landing/LandingPage.tsx`
- `src/components/landing/HeroConstellation.tsx`
- `src/components/landing/SiteHeader.tsx` (`#epochs` nav)
- `docs/landing_copy.md`
- `src/lib/site.ts` (keywords / description if they assert mUSD as payout)

**Copy rules:**
1. Call weekly selection a **creator workflow** (proof threads / allocation cadence), not a protocol epoch.
2. Say contributors receive **campaign Id20 rewards** and **can cash out to MUSD** in the app.
3. Say `maxRecipients` limits **one allocation ballot**, not “recipients per week on-chain.”
4. Keep “quality over volume” and “limited reward spots” — without implying contract-enforced weekly deadlines.

**Acceptance:**
- [x] No landing/hero/SEO string asserts that contracts enforce weekly epochs.
- [x] No landing/hero/SEO string asserts claim asset is mUSD/MUSD.
- [x] Epochs section (or renamed section) describes off-chain weekly proofs + creator allocation.
- [ ] Spot-check production `https://mezucate.vercel.app` after deploy.
- [x] Claimable Id20 and estimated MUSD cash-out are described as distinct (where UI shows both).

---

### IGN-02 · Align in-app empty / helper copy
**Repo:** `dapp` · **Also covers:** MC-APP-006  
**Why:** Mock and helper strings still say “weekly epoch” / “mUSD pool.”

**Files:**
- `src/lib/app/mock-data.ts` (if still user-visible)
- Campaign / claims empty states and allocate UI hints that mention epochs or mUSD as the claim asset
- Proof UI may keep “epoch” as the **off-chain week bucket** — label it as such (e.g. “proof week”)

**Acceptance:**
- [x] User-visible app strings match IGN-01 rules.
- [x] Proof “epoch” language is clearly off-chain / calendar week, not Campaign.sol.
- [x] Allocation and claim statuses match on-chain state; UI does not imply contract-enforced weekly limits.

---

### IGN-03 · Fail closed on missing chain registry
**Repo:** `dapp` · **Also covers:** MC-APP-001; pair with MC-WS-001  
**Why:** `getContractConfig` silently falls back to Matsnet `31611` when the wallet chain has no entry — dangerous if default `NEXT_PUBLIC_MEZO_ENV` is mainnet.

**Files:**
- `src/contracts/shared.ts` (remove `DEFAULT_CHAIN_ID` fallback)
- Call sites that assume a non-null address without checking
- Optional: UI banner when `getContractsByChainId(chainId)` is null

**Implementation notes (from MC-APP-001):**
- Resolve the active chain from one authoritative environment setting.
- Require an explicit contract registry entry for that chain.
- Throw / surface a configuration error when the entry is missing.
- Validate that contract addresses belong to the configured chain.

**Acceptance:**
- [x] `getContractAddress(31612, …)` returns `null` until a mainnet deployment is registered (no silent 31611).
- [x] List/detail/create flows show a clear “contracts not deployed on this network” state instead of pointing at testnet addresses.
- [x] Production remains `NEXT_PUBLIC_MEZO_ENV=testnet` until mainnet artifacts + registry exist. (Confirmed Vercel Production/Preview/Development 2026-12-10.)
- [x] Unit or smoke test: unknown / mainnet chain id does not resolve testnet factory.
- [x] Mainnet can never silently use testnet addresses (and the reverse).

**Notes (2026-12-10):** Removed `DEFAULT_CHAIN_ID` fallback in `src/contracts/shared.ts`. Added `ContractsUnavailable` for list/discover/claims/create. Smoke: `pnpm smoke:contracts` in dapp.

---

### IGN-04 · Recorded testnet end-to-end journey
**Repos:** `workspace` (script + evidence) · exercised on `dapp` + `contracts` testnet  
**Also covers:** MC-APP-007  
**Why:** Ignition wants testnet validation with evidence, not only code.

**Happy path (Matsnet 31611):**
1. Connect wallet.
2. Create campaign (factory) + optional meta sign.
3. Sponsor deposit Id20 → mPOS minted; view sponsored principal.
4. Optional: transfer an mPOS NFT.
5. `claimGaugeRewards` (or wait for surplus).
6. Creator `allocateRewards`.
7. Recipient (or anyone) `claim(recipient)`.
8. Optional: dapp cash-out Id20 → MUSD.
9. Optional: withdraw sponsor principal.

**Deliverables:**
- [x] Short checklist doc under `docs/ignition/` with **tx hashes** for each step. → [`demo-checklist.md`](./demo-checklist.md) (create/deposit/donate/allocate/claim filled 2026-12-10).
- [ ] 2–3 minute screen recording (or Loom) of the same path on `mezucate.vercel.app`.
- [x] Note factory addresses used (`0x04aa…8856A` / impl / registry from testnet deploy).

**Acceptance:**
- [x] Third party can replay or at least verify hashes on Matsnet explorer.
- [x] Demo does not claim on-chain weekly epochs or native mUSD claim. (scripted path; recording must match)
- [~] Balances and ownership update after confirmation; rejected txs show clear errors. (on-chain confirmed; UI recording pending)
- [ ] Refreshing or reconnecting does not lose campaign or position state. (verify in recording)

---

### IGN-05 · Refresh fuzz campaign against current claim API
**Repo:** `contracts` · **Also covers:** MC-CON-005  
**Why:** `fizz_data/report.md` states recorded results predate permissionless `claim(address recipient)`.

**Commands (from contracts package; keep Medusa on PATH):**
```bash
# Medusa production-style run (document actual flags used)
FOUNDRY_PROFILE=fuzz medusa …   # per contracts/README.md / fizz README

# Optional Echidna pass; note SP-13 sender-model caveat if it reappears
FOUNDRY_PROFILE=fuzz echidna …
```

**Implementation notes:**
- Update properties to cover permissionless claims.
- Include sponsor deposits, transfers, allocations, claims, withdrawals, and direct token transfers.
- Investigate every failed or discarded property.
- Record tool versions, configuration, seed, and execution duration.

**Acceptance:**
- [x] New dated report (or updated `fizz_data/report.md`) against current `Campaign.sol`. (2026-12-10 refresh)
- [x] Medusa: zero failing assertions (or documented false-positive with fix/waive). (**81/0**)
- [x] README “recorded runs” table updated; remove “predates permissionless claim” banner once current.
- [x] All documented properties correspond to the current implementation; excluded properties have justification. (SP-38/39 remain `[-]`)
- [x] Opt-in fork E2E either run and noted, or explicitly listed as IGN-11 (month 2) with reason. (deferred → IGN-11)

---

### IGN-06 · Three-month Ignition roadmap + pilot targets
**Repo:** `workspace` (`docs/ignition/`) · **Feeds:** IGN-09 / MC-WS-004  
**Why:** Official program asks for a testnet → mainnet roadmap.

**Template:**

| Period | Milestone | Evidence | Pilot targets (example — adjust) |
|--------|-----------|----------|----------------------------------|
| Month 1 | Testnet MVP + core workflows | IGN-04 demo + live dapp | ≥3 campaigns, ≥5 sponsors, ≥10 proofs, ≥1 successful cash-out |
| Month 2 | Community pilot + security validation | Feedback notes, fuzz refresh, fork E2E in CI | Organic (non-team) sponsor or contributor; issue triage log |
| Month 3 | Mainnet readiness | Registry entry, deploy artifacts, light review or audit kickoff | Mainnet factory live; production env flip with fail-closed config |

**Deliverable:** [`roadmap.md`](./roadmap.md)

**Acceptance:**
- [x] Roadmap committed and ready to paste into Ignition application.
- [x] Targets distinguish **team test activity** vs **organic usage**.
- [x] States how Ignition support ($ / community) maps to milestones (e.g. fuzz CI, review, mainnet deploy).

---

## P1 — Same week as submit (or immediately after)

### IGN-07 · Document donation-sensitive surplus
**Repo:** `contracts` (x-ray / README) · optional one-liner in `dapp` docs  
**Also covers:** MC-CON-007  
**Why:** Direct Id20 transfers become creator-allocatable surplus by design.

**Acceptance:**
- [x] README or x-ray “product trust boundaries” states donations are intentional. (contracts README § Product trust boundaries, 2026-12-10)
- [x] Ignition narrative does not imply surplus ≡ gauge-only yield unless accounting changes.
- [x] Accounting behavior is deterministic; tests cover unsolicited transfers before and after allocations. (`campaign_donateERC20` PASSED in IGN-05 Medusa refresh)
- [x] No principal or allocated reward liability can be misclassified. (solvency floor = principal + allocatedYield)

---

### IGN-08 · Creator visibility / unverified campaign badge
**Repo:** `dapp` · **Also covers:** MC-APP-005 (minimum for pilot)  
**Why:** Permissionless `create()` + free-form meta → impersonation risk.

**Minimum for Ignition pilot:**
- Always show creator address on cards/detail.
- Badge: **Unverified** (default) until a later allowlist/verification exists.
- Copy: campaign creator ≠ necessarily the project being promoted.

**Acceptance:**
- [x] Discover + detail show creator + unverified (or equivalent) state. (`UnverifiedBadge` on cards/rows/detail)
- [x] No UI implies Mezo/Aurove endorsement of campaign identity.
- [x] Metadata changes cannot silently alter the creator’s identity. (creator is on-chain; meta is off-chain name/description only)

---

### IGN-09 · Application packet
**Repo:** `workspace` · **Also covers:** MC-WS-004  
**Assemble:**
1. Thesis paragraph (from [`application.md`](./application.md) §1).
2. Testnet addresses + dapp URL.
3. Protocol vs product table (top of this doc).
4. IGN-06 roadmap.
5. Links: x-ray, fuzz report (post IGN-05), demo (IGN-04).
6. Honest gaps: no third-party audit yet; mainnet not deployed; indexer auth model (see IGN-10 / MC-APP-002).

**Deliverable:** [`application.md`](./application.md)

**Acceptance:**
- [~] Single markdown (or form answers) ready to submit without contradicting contracts. (draft ready; attach IGN-04 evidence before Typeform)
- [x] Package links to exact source repos and deployment artifacts; known limitations disclosed.

---

## P2 — Roadmap month 2–3 (do not block submit)

### IGN-10 · Indexer integrity for public ingest `[>]`
**Repo:** `dapp` · **Also covers:** MC-APP-002  
- Server-side RPC verification of submitted logs, or trusted indexer path.
- Rate limits / edge auth on `POST /api/index/ingest`.
- Keep `docs/event-index.md` in sync.
- Fabricated events must not enter the trusted campaign index; duplicates and bad cursors rejected; reorg handling documented.

### IGN-11 · Fork E2E in CI or scheduled run `[>]`
**Repo:** `contracts` · **Also covers:** MC-CON-006  
- Documented green run of `test/fork/MezucateEarnE2E.t.sol` against a pinned Mezo mainnet block.
- No mocks for critical Aurove / Mezo Earn interactions in the fork suite.

### IGN-12 · Mainnet deploy + registry `[>]`
**Repos:** `contracts` + `dapp` · **Also covers:** MC-CON-008  
- Hardhat deploy artifacts for 31612.
- Registry entry; remove temporary testnet-only assumptions.
- Production `NEXT_PUBLIC_MEZO_ENV=mainnet` only after IGN-03 fail-closed is live.
- Reproducible scripts, verified bytecode, post-deploy smoke tests.

### IGN-13 · Independent security review `[>]`
**Repo:** `contracts` · **Also covers:** MC-CON-009  
- Scope Campaign / Vault / PositionRegistry / factory; include donation and solvency notes.
- Reviewer package: trust assumptions, threat model, invariants, fuzz results, known limitations.
- No automated test report represented as an independent audit.

### IGN-14 · Stronger campaign authenticity `[>]`
**Repo:** `dapp` (+ maybe workspace ops) · **Extends:** IGN-08 / MC-APP-005  
- Allowlist, signed project claims, or Matchbox-linked verification beyond the unverified badge.

---

# Track B — Engineering backlog (MC)

Items below expand contracts / dapp / workspace work beyond the IGN submit track. When an MC item is already covered by an IGN item, implement under IGN and mark both done.

## 1. Contracts (`mezucate/contracts`)

### P0 — Contract correctness and accounting

#### MC-CON-001: Define and enforce reward accounting invariants
**Overlap:** Supports IGN-05 properties and IGN-07 documentation.

**Problem:** Campaign accounting must consistently distinguish sponsor principal, unallocated yield, and allocated-but-unclaimed rewards.

**Implementation:**
- Define the accounting model explicitly.
- Verify that withdrawals cannot consume outstanding principal or reserved recipient rewards.
- Ensure allocation cannot exceed available unallocated yield.
- Ensure claims reduce the correct outstanding liability.
- Test rounding and partial allocation cases.
- Decide how unsolicited direct token transfers are treated (see IGN-07 / MC-CON-007).

**Acceptance:**
- [ ] No withdrawal can make the campaign insolvent against outstanding principal and allocated rewards.
- [ ] No recipient can claim more than their allocation.
- [ ] Repeated allocation and claim operations cannot create additional liabilities.
- [ ] Direct transfers cannot silently become creator-allocatable yield unless that behavior is explicitly intended and documented.
- [ ] Accounting invariants pass stateful fuzz tests.

#### MC-CON-002: Clarify epoch and recipient-limit semantics
**Overlap:** IGN-01 / IGN-02 (product copy). Prefer: epochs stay off-chain; `maxRecipients` = one allocation ballot.

**Implementation:**
- Decide whether epochs are protocol-enforced or merely a campaign operating schedule (**recommendation: schedule only**).
- If not protocol-enforced, retain the simpler model and make `maxRecipients` semantics explicit.
- Ensure frontend and documentation use the same definition.

**Acceptance:**
- [ ] `maxRecipients` has one unambiguous meaning.
- [ ] Tests prove the intended limit model (per call, not a bypassable “per epoch” if that was the intent).
- [ ] Documentation accurately describes the enforcement model.
- [ ] No UI communicates an on-chain weekly restriction that the contracts do not enforce.

#### MC-CON-003: Verify position transfer and withdrawal accounting
**Problem:** mPOS positions are transferable. Ownership changes must not break principal withdrawal or reward allocation.

**Implementation:**
- Test transfers before allocation, after allocation, and after partial claims.
- Test transfers involving multiple positions belonging to the same campaign.
- Confirm that the current NFT owner receives the appropriate principal rights.
- Establish the intended treatment of rewards allocated before a transfer.

**Acceptance:**
- [ ] Only the authorized current position owner can withdraw its principal.
- [ ] Transfers cannot duplicate withdrawal rights.
- [ ] Existing recipient allocations remain payable to the designated recipient, even if the sponsor transfers the position.
- [ ] Edge cases pass unit and invariant tests.

#### MC-CON-004: Verify clone initialization and factory isolation
**Problem:** EIP-1167 clones and shared registry interactions introduce initialization and isolation risks.

**Implementation:**
- Test implementation initialization protection and repeat-init attempts.
- Test that campaign clones cannot modify another campaign’s accounting.
- Verify factory permissions and immutable campaign creator behavior.
- Test failed deployment and initialization rollback.

**Acceptance:**
- [ ] Each campaign has independent accounting and configuration.
- [ ] No clone can initialize twice; implementation cannot be initialized by an arbitrary caller.
- [ ] Unauthorized callers cannot modify campaign configuration or allocate rewards.

### P1 — Security and integration

#### MC-CON-005: Refresh stateful fuzzing and invariant testing
**→ Do as IGN-05.** Mark both when Medusa refresh is recorded.

#### MC-CON-006: Validate Mezo Earn and Id20 integration on a mainnet fork
**→ Do as IGN-11** (post-submit). Optional note under IGN-05 if deferred.

#### MC-CON-007: Resolve direct-transfer surplus treatment
**→ Do as IGN-07.** Prefer document-as-donation unless product changes.

### P2 — Deployment and operations

#### MC-CON-008: Establish a reproducible deployment process
**→ Aligns with IGN-12.**

**Acceptance:**
- [ ] Testnet deployment can be reproduced from documented commands.
- [ ] Deployment artifacts are committed; every address verified against the expected chain.
- [ ] Mainnet deployment cannot proceed without explicit environment confirmation.

#### MC-CON-009: Produce a security-review package
**→ Aligns with IGN-13.**

**Acceptance:**
- [ ] A reviewer can understand the full protocol without undocumented context.
- [ ] All known risks and unresolved findings are listed.
- [ ] No automated test report is represented as an independent audit.

---

## 2. dApp (`mezucate/dapp`)

### P0 — Deployment safety and data integrity

#### MC-APP-001: Remove silent chain-configuration fallback
**→ Do as IGN-03.**

#### MC-APP-002: Verify event ingestion against chain logs
**→ Primary engineering form of IGN-10.** Prefer starting before community pilot even if submit is not blocked.

**Implementation:**
- Verify submitted event identifiers and payloads against RPC logs.
- Validate chain, contract address, block number, transaction hash, and log index.
- Enforce cursor continuity; reject duplicate or conflicting events.
- Add request authentication or rate limiting where appropriate.
- Make reprocessing idempotent.

**Acceptance:**
- [ ] Fabricated events cannot enter the trusted campaign index.
- [ ] Duplicate submissions cannot duplicate indexed activity.
- [ ] Out-of-order or invalid cursors are rejected.
- [ ] Reorg handling is documented and tested.
- [ ] Index state can be reconciled with authoritative chain logs.

#### MC-APP-003: Add deployment configuration validation
**Pairs with:** IGN-03, MC-WS-001.

**Implementation:**
- Validate RPC URLs, chain IDs, factory / registry / router addresses.
- Ensure token and router addresses match the active network.
- Add a deployment-time smoke test.

**Acceptance:**
- [ ] Invalid or incomplete environment configuration fails clearly.
- [ ] The app displays the correct network and explorer.
- [ ] No production build can ship with placeholder or wrong-network contract configuration.

### P1 — Product integrity

#### MC-APP-004: Correct reward-asset explanations → IGN-01 / IGN-02
#### MC-APP-005: Campaign creator identity → IGN-08 (min) / IGN-14 (stronger)
#### MC-APP-006: Align weekly proof workflow → IGN-01 / IGN-02
#### MC-APP-007: Validate the full user journey → IGN-04

### P2 — Usability and monitoring

#### MC-APP-008: Improve campaign discovery and trust signals
**Implementation:** Useful filters/sorting; show creator, asset, principal, yield, allocation and proof history; identify inactive or underfunded campaigns.

**Acceptance:**
- [ ] Users can distinguish active, funded, and inactive campaigns.
- [ ] Campaign details show accurate on-chain values.
- [ ] Sorting and filtering work across paginated results.

#### MC-APP-009: Add indexing health and reconciliation monitoring
**Implementation:** Track last indexed block; detect lag; record failed processing; reconcile index vs RPC.

**Acceptance:**
- [ ] Operators can identify stale or failed indexing.
- [ ] UI does not present stale data as current without qualification.
- [ ] Indexing can resume safely after interruption.

#### MC-APP-010: Add transaction and operational analytics
**Track:** campaign creation, unique sponsors, principal in/out, yield harvested, rewards allocated/claimed, unique contributors, MUSD cash-out volume.

**Acceptance:**
- [ ] Metrics reconcile against on-chain data.
- [ ] Testnet and mainnet data are separated.
- [ ] Failed transactions are not counted as successful protocol activity.

---

## 3. Workspace (`mezucate/`)

### P1 — Release coordination

#### MC-WS-001: Single source of truth for deployment configuration
**Pairs with:** IGN-03 / MC-APP-001.

**Implementation:**
- Define canonical contract addresses and deployment metadata.
- Generate frontend registries from deployment artifacts.
- Validate chain IDs and addresses during generation.
- Remove duplicated manual configuration where possible.

**Acceptance:**
- [ ] A deployment is incomplete until the frontend registry is updated.
- [ ] Generated addresses match deployment artifacts.
- [ ] CI rejects inconsistent configuration.

#### MC-WS-002: Cross-repository release validation
**Implementation:** Pin compatible contracts/dApp versions; CI for ABI compatibility; verify factory/impl/registry refs; document deploy order.

**Acceptance:**
- [ ] A release identifies exact contracts and dApp revisions.
- [ ] Incompatible ABI changes fail CI.
- [ ] Deployment instructions work from a clean checkout.

### P2 — Documentation and reproducibility

#### MC-WS-003: Complete developer setup guide
**Acceptance:**
- [ ] A new contributor can clone and run without undocumented steps.
- [ ] Testnet configuration is reproducible; no secrets committed.

#### MC-WS-004: Ignition technical evidence package → IGN-06 + IGN-09

---

# Cross-repository release gates

## Gate A — Testnet-safe (pre / at Ignition submit)

- [ ] Chain configuration cannot silently fall back (IGN-03).
- [ ] Campaign accounting invariants understood and fuzzed (MC-CON-001, IGN-05).
- [ ] Event ingestion trust boundary disclosed; verification on roadmap (IGN-10 / MC-APP-002).
- [ ] Current contract fuzz suite passes or risk note dated (IGN-05).
- [ ] Full testnet campaign lifecycle demonstrated (IGN-04).
- [ ] Protocol vs product copy aligned (IGN-01, IGN-02).

## Gate B — Community pilot

- [ ] Several independent sponsors and contributors participate.
- [ ] Campaign creators allocate rewards successfully.
- [ ] Position transfers and withdrawals work under realistic conditions.
- [ ] Indexing remains consistent with on-chain activity (MC-APP-002 progressing).
- [ ] Feedback and issues recorded.

## Gate C — Mainnet-ready

- [ ] Independent security review completed or explicitly scoped and disclosed (IGN-13).
- [ ] Mainnet fork tests pass (IGN-11).
- [ ] Deployment configuration independently checked (IGN-12, MC-WS-001/002).
- [ ] Production monitoring operational (MC-APP-009/010).
- [ ] Mainnet contracts verified.
- [ ] User-facing risk disclosures complete.

---

# Sequence summary

| Sequence | Issues | Priority |
|----------|--------|----------|
| 1 | IGN-01, IGN-02 | P0 |
| 2 | IGN-03, MC-WS-001, MC-APP-003 | P0 |
| 3 | MC-CON-001 … MC-CON-004 | P0 |
| 4 | MC-APP-002 (start; finish as IGN-10) | P0 eng |
| 5 | IGN-05 (= MC-CON-005) | P1 |
| 6 | IGN-04 (= MC-APP-007) | P0 |
| 7 | IGN-06, IGN-09 (= MC-WS-004) | P0 |
| 8 | IGN-07, IGN-08 | P1 |
| 9 | MC-WS-002, MC-WS-003 | P1/P2 |
| 10 | IGN-10…14, MC-CON-008/009, MC-APP-008…010 | P2 / post-submit |

**Progress (2026-12-10):**
- IGN-01/02 copy · IGN-03 fail-closed + Vercel `NEXT_PUBLIC_MEZO_ENV=testnet` confirmed
- IGN-05 Medusa refresh **81/0** · IGN-06 roadmap · IGN-07 trust docs · IGN-08 Unverified badge · IGN-09 packet draft
- Remaining Gate A blockers: **IGN-04** demo tx hashes + recording; push/deploy dapp copy+badge to production for landing spot-check; optional IGN-09 final paste into Typeform

Next practical step: execute Matsnet happy path and fill [`demo-checklist.md`](./demo-checklist.md); push nest + Vercel deploy for production copy/badge verification.
