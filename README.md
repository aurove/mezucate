# mezucate

Mezucate project workspace.

## Layout

| Path | Repo | Role |
| ---- | ---- | ---- |
| `contracts/` | [`aurove/mezucate-contracts`](https://github.com/aurove/mezucate-contracts) | Foundry smart-contract development |

## Contracts

`RewardsFactory` deploys cheap EIP-1167 clones of `Rewards`. Each clone is a separate sponsor system (own address + principal/yield accounting) for one Id20. Sponsors withdraw principal only; `checkpoint` harvests gauge yield that stays in that clone.

```bash
git submodule update --init --recursive
cd contracts
forge build
forge test
```
