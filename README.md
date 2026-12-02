# mezucate

Mezucate project workspace.

## Layout

| Path | Repo | Role |
| ---- | ---- | ---- |
| `contracts/` | [`aurove/mezucate-contracts`](https://github.com/aurove/mezucate-contracts) | Foundry smart-contract development |

## Contracts

```bash
git submodule update --init --recursive
cd contracts
forge build
forge test
```

Compiler pins live in `contracts/foundry.toml` (solc 0.8.28, cancun, via_ir).
