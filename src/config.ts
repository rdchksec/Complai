export const CONFIG = {
	appName: "Complai",
	cdpProjectId: import.meta.env.VITE_CDP_PROJECT_ID,
	openaiApiKey: import.meta.env.VITE_OPENAI_API_KEY,
	openaiAssistantId: import.meta.env.VITE_OPENAI_ASSISTANT_ID,
} as const;

export const ADDRESSES = {
	USDC: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
} as const;
