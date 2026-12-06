# mezucate

Mezucate project workspace.

## Layout

| Path | Repo | Role |
| ---- | ---- | ---- |
| `contracts/` | [`aurove/mezucate-contracts`](https://github.com/aurove/mezucate-contracts) | Foundry smart-contract development |

## Contracts

`CampaignFactory` deploys a shared **`PositionRegistry`** (mPOS NFTs) and EIP-1167 **`Campaign`** clones:

- Each clone has its own Id20, `maxRecipients`, and yield accounting
- Deposits mint transferable position NFTs; principal lives on the registry (`amountOf` / `vaultOf`)
- The system creator allocates unallocated yield by absolute amounts; recipients `claim(epochs[])`

```bash
cd contracts && forge test
```
