import { Button } from "@/components/ui/button";
import { ADDRESSES } from "@/config";
import { useToast } from "@/hooks/use-toast";
import { useEvmAddress } from "@coinbase/cdp-hooks";
import { Copy } from "lucide-react";
import { erc20Abi, formatUnits } from "viem";
import { useBalance, useReadContract } from "wagmi";

const WalletInfo = () => {
	const { toast } = useToast();
	// Mock wallet data for MVP
	const { evmAddress } = useEvmAddress();
	const { data: ethBalance } = useBalance();
	const { data: usdcBalance } = useReadContract({
		address: ADDRESSES.USDC,
		abi: erc20Abi,
		functionName: "balanceOf",
		args: [evmAddress],
	});

	const copyAddress = () => {
		navigator.clipboard.writeText(evmAddress);
		toast({
			title: "Copied",
			description: "Wallet address copied to clipboard",
		});
	};

	return (
		<div className="space-y-4">
			<div className="space-y-2">
				<p className="text-sm font-medium">Wallet Address</p>
				<div className="flex gap-2">
					<div className="flex-1 p-3 bg-muted rounded-md text-sm font-mono truncate">
						{evmAddress}
					</div>
					<Button variant="outline" size="icon" onClick={copyAddress}>
						<Copy className="h-4 w-4" />
					</Button>
				</div>
			</div>

			<div className="space-y-3 pt-4 border-t">
				<div className="flex items-center justify-between">
					<span className="text-sm font-medium">Balances</span>
				</div>

				<div className="space-y-2">
					<div className="flex justify-between items-center p-3 bg-muted rounded-lg">
						<div className="flex items-center gap-2">
							<span className="text-lg">Ⓔ</span>
							<span className="font-medium">ETH</span>
						</div>
						<span className="font-bold">
							{formatUnits(ethBalance?.value ?? 0n, ethBalance?.decimals ?? 18)}
						</span>
					</div>

					<div className="flex justify-between items-center p-3 bg-muted rounded-lg">
						<div className="flex items-center gap-2">
							<span className="text-lg">💵</span>
							<span className="font-medium">USDC</span>
						</div>
						<span className="font-bold">
							${formatUnits(usdcBalance ?? 0n, 6)}
						</span>
					</div>
				</div>
			</div>
		</div>
	);
};

export default WalletInfo;
