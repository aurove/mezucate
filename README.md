# mezucate

Mezucate project workspace.

## Layout

| Path | Repo | Role |
| ---- | ---- | ---- |
| `contracts/` | [`aurove/mezucate-contracts`](https://github.com/aurove/mezucate-contracts) | Foundry smart-contract development |

## Contracts

`CampaignFactory` deploys EIP-1167 **`Campaign`** clones:

- Each clone has its own Id20, `maxRecipients`, and yield accounting
- Sponsors deposit/withdraw anytime; the system creator allocates unallocated yield by bps
- Recipients claim recorded shares across epochs via `claim(epochs[])`

```bash
cd contracts && forge test
```
