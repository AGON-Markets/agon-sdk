/**
 * Typed contract client factories for AGON protocol.
 *
 * Each factory returns a viem contract instance bound to the correct
 * deployment address for the given chain. Pass a viem PublicClient
 * (for reads) or WalletClient (for writes).
 */

import {
  type GetContractReturnType,
  type PublicClient,
  type WalletClient,
  getContract,
} from "viem";
import { getDeployment, type Address } from "./addresses.js";
import {
  marketFactoryAbi,
  conditionalTokensAbi,
  tokenRegistryAbi,
  oracleDaoAbi,
  chainlinkResolverAbi,
  agonTokenAbi,
  feeDistributorAbi,
  reputationStakingAbi,
  arenaRewardsAbi,
  lpStakingAbi,
  marketArenaAbi,
  tournamentEscrowAbi,
  governanceDaoAbi,
  mockUsdcAbi,
} from "./abis.js";

// --------------------------------------------------------------------------
// Types
// --------------------------------------------------------------------------

interface ClientOptions {
  /** Chain ID — determines which deployment addresses to use. Default: 84532 (Base Sepolia). */
  chainId?: number;
  /** Override the contract address (useful for custom deployments). */
  address?: Address;
}

type AnyClient = PublicClient | WalletClient;

// --------------------------------------------------------------------------
// Internal helper
// --------------------------------------------------------------------------

function makeContract<TAbi extends readonly Record<string, unknown>[]>(
  abi: TAbi,
  addressKey: keyof ReturnType<typeof getDeployment>,
  client: AnyClient,
  options?: ClientOptions,
): GetContractReturnType<TAbi, AnyClient, Address> {
  const chainId = options?.chainId ?? 84532;
  const address = options?.address ?? getDeployment(chainId)[addressKey];
  return getContract({ address, abi, client }) as GetContractReturnType<
    TAbi,
    AnyClient,
    Address
  >;
}

// --------------------------------------------------------------------------
// Public factories
// --------------------------------------------------------------------------

/**
 * Get a typed MarketFactory contract instance.
 *
 * @example
 * ```ts
 * const factory = getMarketFactory(publicClient);
 * const count = await factory.read.marketCount();
 * ```
 */
export function getMarketFactory(client: AnyClient, options?: ClientOptions) {
  return makeContract(marketFactoryAbi, "MarketFactory", client, options);
}

/**
 * Get a typed ConditionalTokens contract instance.
 *
 * @example
 * ```ts
 * const ct = getConditionalTokens(publicClient);
 * const balance = await ct.read.balanceOf([userAddress, tokenId]);
 * ```
 */
export function getConditionalTokens(client: AnyClient, options?: ClientOptions) {
  return makeContract(conditionalTokensAbi, "ConditionalTokens", client, options);
}

/** Get a typed TokenRegistry contract instance. */
export function getTokenRegistry(client: AnyClient, options?: ClientOptions) {
  return makeContract(tokenRegistryAbi, "TokenRegistry", client, options);
}

/** Get a typed OracleDAO contract instance. */
export function getOracleDAO(client: AnyClient, options?: ClientOptions) {
  return makeContract(oracleDaoAbi, "OracleDAO", client, options);
}

/** Get a typed ChainlinkResolver contract instance. */
export function getChainlinkResolver(client: AnyClient, options?: ClientOptions) {
  return makeContract(chainlinkResolverAbi, "ChainlinkResolver", client, options);
}

/** Get a typed AgonToken contract instance. */
export function getAgonToken(client: AnyClient, options?: ClientOptions) {
  return makeContract(agonTokenAbi, "AgonToken", client, options);
}

/** Get a typed FeeDistributor contract instance. */
export function getFeeDistributor(client: AnyClient, options?: ClientOptions) {
  return makeContract(feeDistributorAbi, "FeeDistributor", client, options);
}

/** Get a typed ReputationStaking contract instance. */
export function getReputationStaking(client: AnyClient, options?: ClientOptions) {
  return makeContract(reputationStakingAbi, "ReputationStaking", client, options);
}

/** Get a typed ArenaRewards contract instance. */
export function getArenaRewards(client: AnyClient, options?: ClientOptions) {
  return makeContract(arenaRewardsAbi, "ArenaRewards", client, options);
}

/** Get a typed LpStaking contract instance. */
export function getLpStaking(client: AnyClient, options?: ClientOptions) {
  return makeContract(lpStakingAbi, "LpStaking", client, options);
}

/** Get a typed MarketArena contract instance. */
export function getMarketArena(client: AnyClient, options?: ClientOptions) {
  return makeContract(marketArenaAbi, "MarketArena", client, options);
}

/** Get a typed TournamentEscrow contract instance. */
export function getTournamentEscrow(client: AnyClient, options?: ClientOptions) {
  return makeContract(tournamentEscrowAbi, "TournamentEscrow", client, options);
}

/** Get a typed GovernanceDAO contract instance. */
export function getGovernanceDAO(client: AnyClient, options?: ClientOptions) {
  return makeContract(governanceDaoAbi, "GovernanceDAO", client, options);
}

/** Get a typed MockUsdc (tUSDC) contract instance — testnet only. */
export function getMockUsdc(client: AnyClient, options?: ClientOptions) {
  return makeContract(mockUsdcAbi, "MockUsdc", client, options);
}
