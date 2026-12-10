# IGN-04 — Testnet end-to-end demo evidence

Matsnet (Mezo testnet) **chainId 31611**. Primary UI: https://mezucate.vercel.app (require `NEXT_PUBLIC_MEZO_ENV=testnet`).

## Deployed contracts (Wave / factory)

| Contract | Address |
|----------|---------|
| CampaignFactory | `0x04aa089A3B1EC7f75EBE1D280224dA21C9B8856A` |
| Campaign implementation | `0x39B712922279D45ea09c90A6E662FE4Df5be8f76` |
| PositionRegistry | `0xB5048d82d945E11de7F1BeDbbE6933d0ccf568d6` |

Explorer base: https://explorer.test.mezo.org

## Happy path checklist

Fill **tx hash** (and campaign / tokenId where useful) for each step. Demo narrative must **not** claim on-chain weekly epochs or native MUSD claim — claims pay Id20; MUSD is optional cash-out.

| # | Step | Status | Tx / evidence |
|---|------|--------|---------------|
| 1 | Connect wallet (Matchbox / wagmi) on Matsnet | [x] | Scripted via `TESTNET_PRIVATE_KEY` → `0x6E11…5114` (UI connect still needed for recording) |
| 2 | Create campaign (`CampaignFactory.create`) + optional meta sign | [x] | Create tx `0xf8dab7ddeb5ca33f52b55039210ca1841143352285fa1c8318f86711d5d56777` → campaign `0x3e0448764e8F204f1e54537dab90Ff0E778d40c0` (avBTCm; block 17349615) |
| 3 | Sponsor deposit Id20 → mPOS minted; view sponsored principal | [x] | Deposit **10 avMEZOm** on existing `0xAE18…8540`: `0x43a92c2445b722c0a2e01b17e1a5defe8e44a43199a84da9b58bca368c557182` (block 17349625) |
| 4 | Optional: transfer mPOS NFT | [ ] | Deferred |
| 5 | `claimGaugeRewards` (or wait for surplus / donation) | [x] | Gauge had no claimable; intentional **1 avMEZOm donation** surplus `0xc75f21e03db43d76a2167c6c0f0f4fb533541ac0a4622f88da6621702964b34e` (documents IGN-07 donation path) |
| 6 | Creator `allocateRewards` | [x] | `0x503af65ad9f3827a2a240bb5f59512ca7c86922fb512f60bca45320b47f4ca98` → 1 avMEZOm to creator |
| 7 | Recipient (or anyone) `claim(recipient)` → Id20 to recipient | [x] | `0x1183debb139e478d4477559ddc146b830fd98b59640a39317a32773443b12f7b` (block 17349637); `shareOf` → 0 |
| 8 | Optional: dapp cash-out Id20 → MUSD | [ ] | Still open for UI recording |
| 9 | Optional: withdraw sponsor principal | [ ] | Still open |

**Journey campaign for allocate/claim:** Matsnet Builders · avMEZOm `0xAE18A3B1F5E92b883fD00A1bD9283237D1418540`.

## Recording

- [ ] 2–3 minute screen recording (or Loom) of the same path on production / Preview
- [ ] Link: _(paste)_

## Acceptance notes

- [ ] Third party can verify hashes on Matsnet explorer
- [ ] Demo copy matches protocol vs product table (Id20 claim ≠ MUSD cash-out)
- [ ] Balances/ownership update after confirmation; rejected txs show clear errors
- [ ] Refresh / reconnect retains campaign and position state (index + on-chain)

## Known seed campaigns (optional reuse)

| Name | Address | Notes |
|------|---------|-------|
| Matsnet Builders · avMEZOm | `0xAE18A3B1F5E92b883fD00A1bD9283237D1418540` | Creator `0x6E11…5114` |
| Matsnet Seed · avBTCm | `0x274bE92E531d2BDA99832Feb59042428e6FEcf67` | |
| Matsnet Relay · avBTCm | `0x5FD4DdF468B02d0c41758ddC93FEcDA71Df99e86` | |
| Matsnet Builders Week · avBTCm | `0x8BF74846525C053489E21BF8E93787aD7f8f3179` | |

Reuse is fine for deposit/allocate/claim if create is already evidenced elsewhere; prefer one contiguous new journey for the recording.
