/**
 * Unit tests for the AGON SDK client factories and address resolution.
 */

import { describe, it, expect } from "vitest";
import {
  getDeployment,
  BASE_SEPOLIA,
  BASE_MAINNET,
  DEPLOYMENTS,
  MarketStatus,
  ResolutionType,
  yesTokenId,
  noTokenId,
  OUTCOME_YES,
  OUTCOME_NO,
} from "../src/index.js";

describe("addresses", () => {
  it("should resolve Base Sepolia deployment", () => {
    const deployment = getDeployment(84532);
    expect(deployment).toBe(BASE_SEPOLIA);
    expect(deployment.MarketFactory).toBe(
      "0xC8Cb6Bffc18Fe8A97c974A2082e3431c31dc38A6",
    );
  });

  it("should resolve Base Mainnet deployment (zeroed)", () => {
    const deployment = getDeployment(8453);
    expect(deployment).toBe(BASE_MAINNET);
    expect(deployment.MarketFactory).toBe(
      "0x0000000000000000000000000000000000000000",
    );
  });

  it("should throw for unsupported chain ID", () => {
    expect(() => getDeployment(1)).toThrow("Unsupported chain ID: 1");
  });

  it("should have all 18 addresses in each deployment", () => {
    const keys = Object.keys(BASE_SEPOLIA);
    expect(keys).toHaveLength(18);
    for (const key of keys) {
      expect(BASE_SEPOLIA[key as keyof typeof BASE_SEPOLIA]).toMatch(/^0x[a-fA-F0-9]{40}$/);
    }
  });

  it("should have chainId keys in DEPLOYMENTS map", () => {
    expect(Object.keys(DEPLOYMENTS).map(Number)).toEqual(
      expect.arrayContaining([84532, 8453]),
    );
  });
});

describe("types", () => {
  it("should have correct MarketStatus enum values", () => {
    expect(MarketStatus.Open).toBe(0);
    expect(MarketStatus.ResolvedYes).toBe(4);
    expect(MarketStatus.ResolvedInvalid).toBe(6);
  });

  it("should have correct ResolutionType enum values", () => {
    expect(ResolutionType.Admin).toBe(0);
    expect(ResolutionType.Polymarket).toBe(4);
  });

  it("should compute token IDs correctly", () => {
    expect(yesTokenId(0n)).toBe(0n);
    expect(noTokenId(0n)).toBe(1n);
    expect(yesTokenId(5n)).toBe(10n);
    expect(noTokenId(5n)).toBe(11n);
    expect(yesTokenId(100n)).toBe(200n);
    expect(noTokenId(100n)).toBe(201n);
  });

  it("should have correct outcome constants", () => {
    expect(OUTCOME_YES).toBe(0);
    expect(OUTCOME_NO).toBe(1);
  });
});
