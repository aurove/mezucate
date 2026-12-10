# mezucate

Mezucate project workspace — yield-funded community growth on Mezo (Aurove Id20 Earn surplus → creator-selected contributors → optional MUSD cash-out).

Live dApp (Mezo testnet): https://mezucate.vercel.app

## Layout

| Path | Repo | Role |
| ---- | ---- | ---- |
| `contracts/` | [`aurove/mezucate-contracts`](https://github.com/aurove/mezucate-contracts) | Foundry tests + Hardhat deploy (Mezo testnet/mainnet) |
| `dapp/` | [`aurove/mezucate-dapp`](https://github.com/aurove/mezucate-dapp) | Next.js landing / app |
| `docs/ignition/` | this workspace | [Mezo Ignition Program](https://www.supernormal.foundation/initiative/mezo-ignition-program) evidence |

## Mezo Ignition

Documentation mapped to the official [Ignition eligibility criteria](https://www.supernormal.foundation/initiative/mezo-ignition-program) lives under [`docs/ignition/`](./docs/ignition/README.md):

| Criterion | Doc |
|-----------|-----|
| Prototype / technical spec | [Ignition hub overview](./docs/ignition/README.md#product-overview-criterion-01) · [`contracts/README.md`](./contracts/README.md) |
| 3-month testnet → mainnet roadmap | [`docs/ignition/roadmap.md`](./docs/ignition/roadmap.md) |
| MUSD medium of exchange + Mezo deploy | [`dapp/docs/musd.md`](./dapp/docs/musd.md) · [testnet addresses](./contracts/README.md#deployed-mezo-testnet) |
| Novel ecosystem use | [`docs/ignition/application.md`](./docs/ignition/application.md) §1 |
| Testnet validation evidence | [`docs/ignition/demo-checklist.md`](./docs/ignition/demo-checklist.md) |
| Submit packet / readiness gates | [`docs/ignition/application.md`](./docs/ignition/application.md) · [`docs/ignition/readiness.md`](./docs/ignition/readiness.md) |
| Security readiness (x-ray / fizz) | [`contracts/README.md` § Audit](./contracts/README.md#audit--security-readiness) |

Apply: https://form.typeform.com/to/LCp2ZIYq

## Dapp

Marketing landing (and future app surfaces) live in the `dapp` submodule:

```bash
cd dapp && pnpm install --ignore-workspace && pnpm dev
```

(`--ignore-workspace` avoids the parent aurove pnpm workspace treating this as root `dapp`.)

App: [http://127.0.0.1:3002](http://127.0.0.1:3002)

## Contracts

`CampaignFactory` deploys a shared **`PositionRegistry`** (mPOS NFTs) and EIP-1167 **`Campaign`** clones:

- Each clone has its own Id20 and gauge
- Deposits mint transferable position NFTs; principal lives on the registry (`amountOf` / `vaultOf`)
- Anyone may call `claimGaugeRewards()` to harvest available gauge rewards into the Campaign
- The creator assigns all unallocated surplus with `allocateRewards(recipients, amounts)`; `shareOf(recipient)` accumulates across allocations without an epoch key
- Anyone may call permissionless `claim(recipient)` to pay and clear that address’s accumulated balance (Id20 always goes to `recipient`)

```bash
cd contracts && pnpm install --ignore-workspace && forge test
```

Hardhat deploy (factory only) and frontend artifacts (`contracts/deployments/{testnet,mainnet}/`, `typechain/`, `artifacts/`):

```bash
cd contracts && pnpm install --ignore-workspace && pnpm compile
cd .. && pnpm install --ignore-workspace
pnpm deploy:testnet:sync   # factory + registry sync + Growth Campaign (avMEZOm)
pnpm deploy:growth:testnet # Growth only (fresh campaign + DB register)
```

`deploy:*:sync` ends by creating a **Growth special campaign** (avMEZOm Id20) and registering it in `growth_campaigns` with the deployer as on-chain creator. That campaign is hidden from Discover and campaign lists; manage it from `/app/growth`.

Contract registry (aurove dapp pattern): `dapp/src/contracts/{registry,types,shared}.ts`. Populate from this root. The requested network must have deployment artifacts and a `.chainId`; the sync command refuses to substitute another discovered network:

```bash
pnpm sync:dapp-registry testnet --exec
```

See [`contracts/README.md`](./contracts/README.md) for env vars and verification.

### Audit & security

Pre-audit **x-ray** reports and **fizz** (Medusa/Echidna) invariant suite live in the contracts package. See [`contracts/README.md` § Audit & security readiness](./contracts/README.md#audit--security-readiness) for artifact tables, recorded run results, and how to re-fuzz.
