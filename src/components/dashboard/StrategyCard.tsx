import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import DepositModal from "./DepositModal";

interface Strategy {
	id: string;
	protocol: string;
	asset: "USDC" | "WETH";
	name: string;
	baseApy: number;
	logo: string;
}

interface StrategyCardProps {
	strategy: Strategy;
	taxRate: { min: number; max: number };
}

const StrategyCard = ({ strategy, taxRate }: StrategyCardProps) => {
	const [showModal, setShowModal] = useState(false);

	const minNetApy = (strategy.baseApy * (1 - taxRate.max)).toFixed(2);
	const maxNetApy = (strategy.baseApy * (1 - taxRate.min)).toFixed(2);

	return (
		<>
			<Card className="transition-shadow hover:shadow-lg">
				<CardContent className="p-6">
					<div className="flex items-start justify-between mb-4">
						<div className="flex items-center gap-3">
							<div className="text-4xl">{strategy.logo}</div>
							<div>
								<h3 className="text-lg font-semibold">{strategy.protocol}</h3>
								<p className="text-sm text-muted-foreground">{strategy.name}</p>
							</div>
						</div>
					</div>

					<div className="mb-4 space-y-3">
						<div className="flex items-center justify-between">
							<span className="text-sm text-muted-foreground">Base APY</span>
							<span className="text-sm font-medium">{strategy.baseApy}%</span>
						</div>
						<div className="flex items-center justify-between">
							<span className="text-sm font-semibold">Net APY (after tax)</span>
							<span className="text-2xl font-bold text-accent">
								{minNetApy}% - {maxNetApy}%
							</span>
						</div>
					</div>

					<Button className="w-full" onClick={() => setShowModal(true)}>
						Deposit
					</Button>
				</CardContent>
			</Card>

			<DepositModal
				isOpen={showModal}
				onClose={() => setShowModal(false)}
				strategy={strategy}
				taxRate={taxRate}
			/>
		</>
	);
};

export default StrategyCard;
