import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CDPReactProvider } from "@coinbase/cdp-react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { CONFIG } from "./config";
import { Router } from "./Router";
import { config } from "./wagmi";

const queryClient = new QueryClient();

const App = () => (
	<WagmiProvider config={config}>
		<QueryClientProvider client={queryClient}>
			<CDPReactProvider
				config={{
					appName: CONFIG.appName,
					projectId: CONFIG.cdpProjectId,
					ethereum: {
						createOnLogin: "eoa", // or "smart" for smart accounts
					},
					solana: {
						createOnLogin: true,
					},
				}}
			>
				<TooltipProvider>
					<Toaster />
					<Sonner />
					<Router />
				</TooltipProvider>
			</CDPReactProvider>
		</QueryClientProvider>
	</WagmiProvider>
);

export default App;
