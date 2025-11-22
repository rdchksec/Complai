import { Button } from "@/components/ui/button";
import { ADDRESSES } from "@/config";
import { useToast } from "@/hooks/use-toast";
import { Copy } from "lucide-react";
import { erc20Abi, formatUnits } from "viem";
import { useBalance, useConnection, useReadContract } from "wagmi";

const WalletInfo = () => {
	const { toast } = useToast();
	// Mock wallet data for MVP
	const { address } = useConnection();
	const { data: ethBalance } = useBalance({ address });
	const { data: usdcBalance } = useReadContract({
		address: ADDRESSES.USDC,
		abi: erc20Abi,
		functionName: "balanceOf",
		args: [address],
	});

	const copyAddress = () => {
		navigator.clipboard.writeText(address);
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
					<div className="flex-1 p-3 font-mono text-sm truncate rounded-md bg-muted">
						{address}
					</div>
					<Button variant="outline" size="icon" onClick={copyAddress}>
						<Copy className="w-4 h-4" />
					</Button>
				</div>
			</div>

			<div className="pt-4 space-y-3 border-t">
				<div className="flex items-center justify-between">
					<span className="text-sm font-medium">Balances</span>
				</div>

				<div className="space-y-2">
					<div className="flex items-center justify-between p-3 rounded-lg bg-muted">
						<div className="flex items-center gap-2">
							<span className="text-lg">Ⓔ</span>
							<span className="font-medium">ETH</span>
						</div>
						<span className="font-bold">
							{formatUnits(ethBalance?.value ?? 0n, ethBalance?.decimals ?? 18)}
						</span>
					</div>

					<div className="flex items-center justify-between p-3 rounded-lg bg-muted">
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
