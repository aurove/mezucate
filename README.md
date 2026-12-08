# mezucate

Mezucate project workspace.

## Layout

| Path | Repo | Role |
| ---- | ---- | ---- |
| `contracts/` | [`aurove/mezucate-contracts`](https://github.com/aurove/mezucate-contracts) | Foundry smart-contract development |

## Contracts

`CampaignFactory` deploys a shared **`PositionRegistry`** (mPOS NFTs) and EIP-1167 **`Campaign`** clones:

- Each clone has its own Id20 and gauge
- Deposits mint transferable position NFTs; principal lives on the registry (`amountOf` / `vaultOf`)
- Anyone may call `claimGaugeRewards()` to harvest available gauge rewards into the Campaign
- The creator assigns all unallocated surplus with `allocateRewards(recipients, amounts)`; `shareOf(recipient)` accumulates across allocations without an epoch key
- Anyone may call permissionless `claim(recipient)` to pay and clear that address’s accumulated balance (Id20 always goes to `recipient`)

```bash
cd contracts && forge test
```

### Audit & security

Pre-audit **x-ray** reports and **fizz** (Medusa/Echidna) invariant suite live in the contracts package. See [`contracts/README.md` § Audit & security readiness](./contracts/README.md#audit--security-readiness) for artifact tables, recorded run results, and how to re-fuzz.
