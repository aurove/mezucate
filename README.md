# mezucate

Mezucate project workspace.

## Layout

| Path | Repo | Role |
| ---- | ---- | ---- |
| `contracts/` | [`aurove/mezucate-contracts`](https://github.com/aurove/mezucate-contracts) | Foundry smart-contract development |

## Contracts

`RewardsFactory` deploys EIP-1167 clones of `Rewards`. Each clone is a sponsor system for one Id20:

- `deposit` mints a transferable position NFT locked until the next weekly reward epoch
- After unlock, withdraw principal only; `checkpoint` harvests gauge yield that stays in the clone

```bash
git submodule update --init --recursive
cd contracts && forge test
```
