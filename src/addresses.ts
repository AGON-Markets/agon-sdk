/**
 * Canonical deployment addresses for AGON protocol contracts.
 *
 * Base Sepolia V2.2 (2026-04-08) — deployer EOA: 0x675aB2839904ACC18742d6Bc0687A5FdEa35612c
 * Mainnet: not yet deployed — placeholder addresses are 0x0.
 */

export type Address = `0x${string}`;

export interface DeploymentAddresses {
  MarketFactory: Address;
  ConditionalTokens: Address;
  ChainlinkResolver: Address;
  MarketArena: Address;
  PolymarketMirror: Address;
  AgonToken: Address;
  FeeDistributor: Address;
  ReputationStaking: Address;
  ArenaRewards: Address;
  LpStaking: Address;
  TokenRegistry: Address;
  OracleDAO: Address;
  BuybackBurn: Address;
  VestingSchedule: Address;
  TournamentEscrow: Address;
  GovernanceDAO: Address;
  TimelockController: Address;
  MockUsdc: Address;
}

/**
 * Base Sepolia (chainId 84532) — V2.2 deployment.
 */
export const BASE_SEPOLIA: DeploymentAddresses = {
  MarketFactory: "0xC8Cb6Bffc18Fe8A97c974A2082e3431c31dc38A6",
  ConditionalTokens: "0x8F3c5371db89407dFeC3935440973Fa3939156f3",
  ChainlinkResolver: "0x0a470D826802c7991D7a72D3EB5a93B3e6BC4212",
  MarketArena: "0xE206cdb45E1816E14E9b71B218c5E5B924D78C39",
  PolymarketMirror: "0xab85d893d91f56A51829d0b7e9bA156919d83a3a",
  AgonToken: "0x97Bf82DACf44C19c272af228166B920928CEE4f0",
  FeeDistributor: "0x53c0D754A2f09cF35A74889B4555D57852f1d419",
  ReputationStaking: "0x53DD0fe2C1E01ec785a9D74eF5bEC2a69703DD3d",
  ArenaRewards: "0xBe2d8A5DB34eAfFD02163888AF356A8fa8933d54",
  LpStaking: "0xC24503B63BCF197EBc9d23Bd63D9254D4d105f24",
  TokenRegistry: "0x34fc017586C17295895F847C36F52f27D583e723",
  OracleDAO: "0x3827b4c1C0DF77904E2137516afD01E7c26F2eBd",
  BuybackBurn: "0xc2ECB2905E90308c6fAc98B1B80a5388079C503A",
  VestingSchedule: "0x2B8B8a26A1Cdea332c25662Fe90923A584B3ca4a",
  TournamentEscrow: "0x226A655bEa2F2139093DacB738F5aC5B673dfF39",
  GovernanceDAO: "0x6365DDc1edf6e52F094080D24468B9543361848f",
  TimelockController: "0xDcB7d35751dCf447cFDf4D2defCf7838449ca60b",
  MockUsdc: "0x2E87c5D7C522862472482C8308Fc49F497eAA41E",
} as const;

/**
 * Base Mainnet (chainId 8453) — not yet deployed.
 */
export const BASE_MAINNET: DeploymentAddresses = {
  MarketFactory: "0x0000000000000000000000000000000000000000",
  ConditionalTokens: "0x0000000000000000000000000000000000000000",
  ChainlinkResolver: "0x0000000000000000000000000000000000000000",
  MarketArena: "0x0000000000000000000000000000000000000000",
  PolymarketMirror: "0x0000000000000000000000000000000000000000",
  AgonToken: "0x0000000000000000000000000000000000000000",
  FeeDistributor: "0x0000000000000000000000000000000000000000",
  ReputationStaking: "0x0000000000000000000000000000000000000000",
  ArenaRewards: "0x0000000000000000000000000000000000000000",
  LpStaking: "0x0000000000000000000000000000000000000000",
  TokenRegistry: "0x0000000000000000000000000000000000000000",
  OracleDAO: "0x0000000000000000000000000000000000000000",
  BuybackBurn: "0x0000000000000000000000000000000000000000",
  VestingSchedule: "0x0000000000000000000000000000000000000000",
  TournamentEscrow: "0x0000000000000000000000000000000000000000",
  GovernanceDAO: "0x0000000000000000000000000000000000000000",
  TimelockController: "0x0000000000000000000000000000000000000000",
  MockUsdc: "0x0000000000000000000000000000000000000000",
} as const;

/**
 * Chain ID to deployment addresses mapping.
 */
export const DEPLOYMENTS: Record<number, DeploymentAddresses> = {
  84532: BASE_SEPOLIA,
  8453: BASE_MAINNET,
};

/**
 * Resolve deployment addresses for a given chain ID.
 * Throws if the chain is not supported.
 */
export function getDeployment(chainId: number): DeploymentAddresses {
  const deployment = DEPLOYMENTS[chainId];
  if (!deployment) {
    throw new Error(
      `Unsupported chain ID: ${chainId}. Supported: ${Object.keys(DEPLOYMENTS).join(", ")}`,
    );
  }
  return deployment;
}
