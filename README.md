# @agon_markets/sdk

TypeScript SDK for the [AGON](https://agon.markets) prediction market protocol on Base.

> **Alpha release** — this SDK targets Base Sepolia (testnet). Production-ready SDK with mainnet addresses, Python, and Rust bindings ships at M5.

## Install

```bash
pnpm add @agon_markets/sdk viem
# or
npm install @agon_markets/sdk viem
```

## Quickstart

```typescript
import { createPublicClient, http } from "viem";
import { baseSepolia } from "viem/chains";
import { getMarketFactory } from "@agon_markets/sdk";

const client = createPublicClient({
  chain: baseSepolia,
  transport: http("https://sepolia.base.org"),
});

const factory = getMarketFactory(client);
const marketCount = await factory.read.marketCount();
console.log(`Total markets: ${marketCount}`);
```

## What's included

### Contract client factories

Type-safe wrappers around viem's `getContract` — each factory resolves the correct deployment address for the given chain:

| Factory | Contract | Description |
|---------|----------|-------------|
| `getMarketFactory()` | MarketFactory | Market creation, resolution, fee config |
| `getConditionalTokens()` | ConditionalTokens | ERC-1155 YES/NO tokens, CPMM AMM, LP |
| `getTokenRegistry()` | TokenRegistry | Collateral allowlist |
| `getOracleDAO()` | OracleDAO | Staked vote-based resolution |
| `getChainlinkResolver()` | ChainlinkResolver | Price feed auto-resolution |
| `getAgonToken()` | AgonToken | ERC20 governance/reward token |
| `getFeeDistributor()` | FeeDistributor | Fee splitting |
| `getReputationStaking()` | ReputationStaking | AGON staking + USDC rewards |
| `getArenaRewards()` | ArenaRewards | Signed claim rewards |
| `getLpStaking()` | LpStaking | LP emission rewards |
| `getMarketArena()` | MarketArena | 1v1 arena matches |
| `getTournamentEscrow()` | TournamentEscrow | Tournament entry + prizes |
| `getGovernanceDAO()` | GovernanceDAO | On-chain governance |
| `getMockUsdc()` | MockUsdc (tUSDC) | Testnet USDC faucet |

### Deployment addresses

```typescript
import { BASE_SEPOLIA, getDeployment } from "@agon_markets/sdk";

// Direct access
console.log(BASE_SEPOLIA.MarketFactory);

// By chain ID
const addrs = getDeployment(84532);
```

### Type helpers

```typescript
import { MarketStatus, ResolutionType, yesTokenId, noTokenId } from "@agon_markets/sdk";

// Token ID math: YES = marketId * 2, NO = marketId * 2 + 1
const yesId = yesTokenId(42n); // 84n
const noId = noTokenId(42n);   // 85n
```

### Raw ABIs

For advanced usage, all ABIs from `@agon_markets/abis` are re-exported:

```typescript
import { marketFactoryAbi, conditionalTokensAbi } from "@agon_markets/sdk";
```

## Supported networks

| Network | Chain ID | Status |
|---------|----------|--------|
| Base Sepolia | 84532 | Live (V2.2) |
| Base Mainnet | 8453 | Not yet deployed |

## ABI source

ABIs are sourced from [`@agon_markets/abis`](https://www.npmjs.com/package/@agon_markets/abis) which is auto-generated from the [agon-protocol](https://github.com/AGON-Markets/agon-protocol) Foundry artifacts.

## Development

```bash
pnpm install
pnpm build        # ESM + CJS dual build via tsup
pnpm test         # vitest
pnpm lint         # TypeScript type check
```

### Run the example

```bash
npx tsx examples/query-markets.ts
```

## Roadmap

- **v0.1.0-alpha** (current) — TypeScript SDK, Base Sepolia testnet, read + write contract factories
- **M5 (mainnet)** — Mainnet addresses, Python SDK (`agon-sdk-py`), Rust SDK (`agon-sdk-rs`), integration cookbooks
- **M9 (MCP)** — MCP client wrappers; see [agon-mcp](https://github.com/AGON-Markets/agon-mcp)

## Protocol

Built on [agon-protocol](https://github.com/AGON-Markets/agon-protocol) — permissionless prediction markets on Base with CPMM AMM, multi-resolver architecture, and CLOB/AMM hybrid exchange.

## License

MIT — see [LICENSE](LICENSE).
