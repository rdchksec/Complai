import { parseUnits } from "viem";

export const CONFIG = {
	appName: "Complai",
	cdpProjectId: import.meta.env.VITE_CDP_PROJECT_ID,
	openaiApiKey: import.meta.env.VITE_OPENAI_API_KEY,
	openaiAssistantId: import.meta.env.VITE_OPENAI_ASSISTANT_ID,
	policyPremium: parseUnits("0.01", 18),
} as const;

export const ADDRESSES = {
	USDC: "0x94a9D9AC8a22534E3FaCa9F4e7F2E2cf85d5E4C8",
	WETH: "0xC558DBdd856501FCd9aaF1E62eae57A9F0629a3c",
	AAVE_POOL: "0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951",
	INSURANCE: "0x4fa83dccf952edd5254b39b8b4120f22168857a9",
} as const;

export const TOKENS = {
	USDC: { decimals: 6, symbol: "USDC", address: ADDRESSES.USDC },
	WETH: { decimals: 18, symbol: "WETH", address: ADDRESSES.WETH },
};
