/**
 * @agon_markets/sdk — TypeScript SDK for the AGON prediction market protocol.
 *
 * @packageDocumentation
 */

// Contract client factories
export {
  getMarketFactory,
  getConditionalTokens,
  getTokenRegistry,
  getOracleDAO,
  getChainlinkResolver,
  getAgonToken,
  getFeeDistributor,
  getReputationStaking,
  getArenaRewards,
  getLpStaking,
  getMarketArena,
  getTournamentEscrow,
  getGovernanceDAO,
  getMockUsdc,
} from "./clients.js";

// Deployment addresses
export {
  BASE_SEPOLIA,
  BASE_MAINNET,
  DEPLOYMENTS,
  getDeployment,
} from "./addresses.js";

// ABIs (raw, for advanced usage)
export * from "./abis.js";

// Chain definitions
export { baseSepolia, base, defaultChain, supportedChains, chainById } from "./chains.js";

// Types and helpers
export {
  type Address,
  type DeploymentAddresses,
  MarketStatus,
  ResolutionType,
  OUTCOME_YES,
  OUTCOME_NO,
  yesTokenId,
  noTokenId,
} from "./types.js";
