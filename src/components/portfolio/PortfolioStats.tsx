import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

const PortfolioStats = () => {
  const initialDeposit = 100000;
  const currentValue = 102083.33; // After ~5 months at 5% APY
  const avgApy = 5;
  const totalGain = currentValue - initialDeposit;
  const gainPercentage = ((totalGain / initialDeposit) * 100).toFixed(2);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardContent className="pt-6">
          <div className="text-sm text-muted-foreground">Total Portfolio Value</div>
          <div className="text-3xl font-bold text-foreground mt-2">
            ${currentValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="flex items-center gap-1 mt-2 text-success text-sm">
            <TrendingUp className="h-4 w-4" />
            <span>+{gainPercentage}%</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="text-sm text-muted-foreground">Initial Deposit</div>
          <div className="text-3xl font-bold text-foreground mt-2">
            ${initialDeposit.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="text-sm text-muted-foreground mt-2">Starting balance</div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="text-sm text-muted-foreground">Total Gain</div>
          <div className="text-3xl font-bold text-success mt-2">
            +${totalGain.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="text-sm text-muted-foreground mt-2">Lifetime earnings</div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="text-sm text-muted-foreground">Average APY</div>
          <div className="text-3xl font-bold text-foreground mt-2">{avgApy}%</div>
          <div className="text-sm text-muted-foreground mt-2">Weighted average</div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PortfolioStats;
