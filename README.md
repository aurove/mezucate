# mezucate

Mezucate project workspace.

## Layout

| Path | Repo | Role |
| ---- | ---- | ---- |
| `contracts/` | [`aurove/mezucate-contracts`](https://github.com/aurove/mezucate-contracts) | Foundry smart-contract development |

## Contracts

`contracts/Rewards.sol` holds one Id20 for many sponsors. Sponsors withdraw principal only; gauge yield harvested via `checkpoint` stays in the contract. The vault activates on the Id20 gauge at deployment.

```bash
git submodule update --init --recursive
cd contracts
forge build
forge test
```
