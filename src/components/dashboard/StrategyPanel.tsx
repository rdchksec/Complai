import StrategyCard from "./StrategyCard";

interface StrategyPanelProps {
  country: string;
}

// Mock data for MVP
const STRATEGIES = [
  {
    id: "aave-usdc",
    protocol: "Aave",
    asset: "USDC",
    name: "USDC Lending",
    baseApy: 5.2,
    logo: "💵",
  },
  {
    id: "aave-weeth",
    protocol: "Aave",
    asset: "WEETH",
    name: "WEETH Lending",
    baseApy: 3.8,
    logo: "⚡",
  },
];

const TAX_RATES: Record<string, { min: number; max: number }> = {
  US: { min: 0.10, max: 0.37 },
  UK: { min: 0.0, max: 0.45 },
  PT: { min: 0.0, max: 0.28 },
  AR: { min: 0.0, max: 0.35 },
};

const StrategyPanel = ({ country }: StrategyPanelProps) => {
  const taxRate = TAX_RATES[country] || TAX_RATES.US;

  return (
    <div className="w-full md:w-1/2 border-r bg-muted/30 overflow-y-auto p-4 md:p-6">
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold mb-2">Yield Strategies</h2>
          <p className="text-sm text-muted-foreground">
            Tax-adjusted returns for your region
          </p>
        </div>
        
        <div className="space-y-4">
          {STRATEGIES.map((strategy) => (
            <StrategyCard
              key={strategy.id}
              strategy={strategy}
              taxRate={taxRate}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StrategyPanel;
