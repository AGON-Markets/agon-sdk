/**
 * Pre-configured viem chain definitions for AGON-supported networks.
 */

import { baseSepolia, base } from "viem/chains";

export { baseSepolia, base };

/**
 * Default chain for development / testnet usage.
 */
export const defaultChain = baseSepolia;

/**
 * All chains supported by the AGON SDK.
 */
export const supportedChains = [baseSepolia, base] as const;

/**
 * Map of chain ID to chain object.
 */
export const chainById = {
  [baseSepolia.id]: baseSepolia,
  [base.id]: base,
} as const;
