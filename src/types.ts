/**
 * Shared types for the AGON SDK.
 */

export type { Address, DeploymentAddresses } from "./addresses.js";

/**
 * Market status enum matching the on-chain MarketFactory.Status.
 */
export enum MarketStatus {
  Open = 0,
  ProposedYes = 1,
  ProposedNo = 2,
  Disputed = 3,
  ResolvedYes = 4,
  ResolvedNo = 5,
  ResolvedInvalid = 6,
}

/**
 * Resolution type enum matching MarketFactory.ResolutionType.
 */
export enum ResolutionType {
  Admin = 0,
  DAO = 1,
  Chainlink = 2,
  API = 3,
  Polymarket = 4,
}

/**
 * Outcome index constants.
 */
export const OUTCOME_YES = 0;
export const OUTCOME_NO = 1;

/**
 * Token ID calculation helpers.
 * YES token ID = marketId * 2
 * NO token ID  = marketId * 2 + 1
 */
export function yesTokenId(marketId: bigint): bigint {
  return marketId * 2n;
}

export function noTokenId(marketId: bigint): bigint {
  return marketId * 2n + 1n;
}
