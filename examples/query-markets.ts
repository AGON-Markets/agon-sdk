/**
 * Example: Query market count from the AGON MarketFactory on Base Sepolia.
 *
 * Usage:
 *   npx tsx examples/query-markets.ts
 *
 * No wallet or API key required — this is a read-only public RPC call.
 */

import { createPublicClient, http } from "viem";
import { baseSepolia } from "viem/chains";
import { getMarketFactory, BASE_SEPOLIA } from "../src/index.js";

async function main() {
  // 1. Create a public client pointing at Base Sepolia
  const client = createPublicClient({
    chain: baseSepolia,
    transport: http("https://sepolia.base.org"),
  });

  // 2. Get a typed MarketFactory instance (defaults to Base Sepolia)
  const factory = getMarketFactory(client);

  console.log(`MarketFactory address: ${BASE_SEPOLIA.MarketFactory}`);

  // 3. Read the total number of markets created
  const marketCount = await factory.read.marketCount();
  console.log(`Total markets created: ${marketCount}`);

  // 4. Read protocol fee configuration
  const protocolFeeBps = await factory.read.protocolFeeBps();
  const creatorFeeBps = await factory.read.creatorFeeBps();
  console.log(`Protocol fee: ${protocolFeeBps} bps (${Number(protocolFeeBps) / 100}%)`);
  console.log(`Creator fee: ${creatorFeeBps} bps (${Number(creatorFeeBps) / 100}%)`);

  // 5. If there are markets, read the first one
  if (marketCount > 0n) {
    const market = await factory.read.getMarket([0n]);
    console.log("\nFirst market:");
    console.log(`  Question: ${(market as unknown[])[2]}`);
    console.log(`  Status: ${(market as unknown[])[7]}`);
  }
}

main().catch(console.error);
