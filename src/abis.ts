/**
 * Re-exports of the core contract ABIs from @agon_markets/abis.
 *
 * We import the JSON files and re-export the `abi` array for direct use with viem.
 * Only production contracts are exported — test/script ABIs are excluded.
 */

import MarketFactoryJson from "@agon_markets/abis/MarketFactory.json";
import ConditionalTokensJson from "@agon_markets/abis/ConditionalTokens.json";
import TokenRegistryJson from "@agon_markets/abis/TokenRegistry.json";
import OracleDaoJson from "@agon_markets/abis/OracleDAO.json";
import ChainlinkResolverJson from "@agon_markets/abis/ChainlinkResolver.json";
import PolymarketMirrorJson from "@agon_markets/abis/PolymarketMirror.json";
import AgonTokenJson from "@agon_markets/abis/AgonToken.json";
import FeeDistributorJson from "@agon_markets/abis/FeeDistributor.json";
import BuybackBurnJson from "@agon_markets/abis/BuybackBurn.json";
import ReputationStakingJson from "@agon_markets/abis/ReputationStaking.json";
import ArenaRewardsJson from "@agon_markets/abis/ArenaRewards.json";
import LpStakingJson from "@agon_markets/abis/LpStaking.json";
import MarketArenaJson from "@agon_markets/abis/MarketArena.json";
import TournamentEscrowJson from "@agon_markets/abis/TournamentEscrow.json";
import GovernanceDaoJson from "@agon_markets/abis/GovernanceDAO.json";
import HybridExchangeJson from "@agon_markets/abis/HybridExchange.json";
import BetQueueJson from "@agon_markets/abis/BetQueue.json";
import ParimutuelPoolJson from "@agon_markets/abis/ParimutuelPool.json";
import ParlayJson from "@agon_markets/abis/Parlay.json";
import VestingScheduleJson from "@agon_markets/abis/VestingSchedule.json";
import MockUsdcJson from "@agon_markets/abis/MockUsdc.json";

// Extract the abi array from each JSON artifact
export const marketFactoryAbi = MarketFactoryJson.abi as readonly Record<string, unknown>[];
export const conditionalTokensAbi = ConditionalTokensJson.abi as readonly Record<string, unknown>[];
export const tokenRegistryAbi = TokenRegistryJson.abi as readonly Record<string, unknown>[];
export const oracleDaoAbi = OracleDaoJson.abi as readonly Record<string, unknown>[];
export const chainlinkResolverAbi = ChainlinkResolverJson.abi as readonly Record<string, unknown>[];
export const polymarketMirrorAbi = PolymarketMirrorJson.abi as readonly Record<string, unknown>[];
export const agonTokenAbi = AgonTokenJson.abi as readonly Record<string, unknown>[];
export const feeDistributorAbi = FeeDistributorJson.abi as readonly Record<string, unknown>[];
export const buybackBurnAbi = BuybackBurnJson.abi as readonly Record<string, unknown>[];
export const reputationStakingAbi = ReputationStakingJson.abi as readonly Record<string, unknown>[];
export const arenaRewardsAbi = ArenaRewardsJson.abi as readonly Record<string, unknown>[];
export const lpStakingAbi = LpStakingJson.abi as readonly Record<string, unknown>[];
export const marketArenaAbi = MarketArenaJson.abi as readonly Record<string, unknown>[];
export const tournamentEscrowAbi = TournamentEscrowJson.abi as readonly Record<string, unknown>[];
export const governanceDaoAbi = GovernanceDaoJson.abi as readonly Record<string, unknown>[];
export const hybridExchangeAbi = HybridExchangeJson.abi as readonly Record<string, unknown>[];
export const betQueueAbi = BetQueueJson.abi as readonly Record<string, unknown>[];
export const parimutuelPoolAbi = ParimutuelPoolJson.abi as readonly Record<string, unknown>[];
export const parlayAbi = ParlayJson.abi as readonly Record<string, unknown>[];
export const vestingScheduleAbi = VestingScheduleJson.abi as readonly Record<string, unknown>[];
export const mockUsdcAbi = MockUsdcJson.abi as readonly Record<string, unknown>[];
