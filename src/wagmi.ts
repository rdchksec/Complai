import { createCDPEmbeddedWalletConnector } from "@coinbase/cdp-wagmi";
import { sepolia } from "viem/chains";
import { createConfig, http } from "wagmi";
import { CONFIG } from "./config";

// Create the CDP connector
const cdpConnector = createCDPEmbeddedWalletConnector({
	cdpConfig: {
		projectId: CONFIG.cdpProjectId,
	},
	providerConfig: {
		chains: [sepolia],
		transports: {
			[sepolia.id]: http(),
		},
		announceProvider: true,
	},
});

// Use with wagmi config
export const config = createConfig({
	chains: [sepolia],
	connectors: [cdpConnector],
	transports: {
		[sepolia.id]: http(),
	},
});

declare module "wagmi" {
	interface Register {
		config: typeof config;
	}
}
