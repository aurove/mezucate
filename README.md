# mezucate

Mezucate project workspace.

## Layout

| Path | Repo | Role |
| ---- | ---- | ---- |
| `contracts/` | [`aurove/mezucate-contracts`](https://github.com/aurove/mezucate-contracts) | Foundry smart-contract development |

## Contracts

`RewardsFactory` deploys a shared **`PositionRegistry`** (ERC721 `mPOS`) plus Rewards clones:

- All sponsor positions are NFTs on the central registry
- Each clone has its own Id20, `lockEpochs` (1…26), and yield accounting
- Positions transfer on the registry; withdraw principal after unlock on the owning system

```bash
cd contracts && forge test
```
