import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const WalletInfo = () => {
  const { toast } = useToast();
  // Mock wallet data for MVP
  const [walletAddress] = useState("0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb");
  const [ethBalance, setEthBalance] = useState("1.234");
  const [usdcBalance, setUsdcBalance] = useState("5,000.00");

  const copyAddress = () => {
    navigator.clipboard.writeText(walletAddress);
    toast({
      title: "Copied",
      description: "Wallet address copied to clipboard",
    });
  };

  const refreshBalances = () => {
    toast({
      title: "Refreshing",
      description: "Updating wallet balances...",
    });
    // Mock refresh
    setTimeout(() => {
      toast({
        title: "Updated",
        description: "Balances refreshed successfully",
      });
    }, 1000);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Wallet Address</label>
        <div className="flex gap-2">
          <div className="flex-1 p-3 bg-muted rounded-md text-sm font-mono truncate">
            {walletAddress}
          </div>
          <Button variant="outline" size="icon" onClick={copyAddress}>
            <Copy className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Balances</span>
          <Button variant="ghost" size="sm" onClick={refreshBalances}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2">
              <span className="text-lg">Ⓔ</span>
              <span className="font-medium">ETH</span>
            </div>
            <span className="font-bold">{ethBalance}</span>
          </div>

          <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2">
              <span className="text-lg">💵</span>
              <span className="font-medium">USDC</span>
            </div>
            <span className="font-bold">${usdcBalance}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletInfo;
