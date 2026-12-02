# mezucate

Mezucate project workspace.

## Layout

| Path | Repo | Role |
| ---- | ---- | ---- |
| `contracts/` | [`aurove/mezucate-contracts`](https://github.com/aurove/mezucate-contracts) | Foundry smart-contract development |

## Contracts

`RewardsFactory.create(id20, gauge, lockEpochs)` deploys a sponsor system clone.

- `lockEpochs` ∈ `[1, 26]` (weekly epochs, max ≈ 6 months)
- Deposits mint transferable NFTs locked until `currentEpoch + lockEpochs`
- After unlock, withdraw principal only; gauge yield stays in the clone

```bash
cd contracts && forge test
```
