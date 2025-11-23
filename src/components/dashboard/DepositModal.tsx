import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TOKENS } from "@/config";
import { useAaveDepositUsdc } from "@/hooks/use-aave-deposit";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { parseUnits } from "viem";

interface DepositModalProps {
	isOpen: boolean;
	onClose: () => void;
	strategy: { asset: "USDC" | "WETH"; name: string; baseApy: number };
	taxRate: { min: number; max: number };
}

const DepositModal = ({
	isOpen,
	onClose,
	strategy,
	taxRate,
}: DepositModalProps) => {
	const [amount, setAmount] = useState("");
	const [insured, setInsured] = useState(false);
	const [showDocsAlert, setShowDocsAlert] = useState(false);
	const { toast } = useToast();
	const navigate = useNavigate();
	const { deposit, balance } = useAaveDepositUsdc({
		token: strategy.asset,
		insured,
	});

	const handleInitialOpen = () => {
		setShowDocsAlert(true);
	};

	const handleNoDocuments = () => {
		setShowDocsAlert(false);
		onClose();
		navigate("/wallet");
	};

	const handleDeposit = async () => {
		if (!balance) {
			toast({
				title: "Balance Unavailable",
				description: "Unable to retrieve your balance. Please try again later.",
				variant: "destructive",
			});
			return;
		}

		let amountBN = 0n;
		try {
			amountBN = parseUnits(amount, TOKENS[strategy.asset].decimals);
		} catch (_error) {
			toast({
				title: "Invalid Amount",
				description: "Please enter a valid deposit amount.",
				variant: "destructive",
			});
			return;
		}

		if (amountBN <= 0n) {
			toast({
				title: "Invalid Amount",
				description: "Please enter a valid deposit amount.",
				variant: "destructive",
			});
			return;
		}

		if (amountBN > balance) {
			toast({
				title: "Insufficient Balance",
				description: `You don't have enough ${strategy.asset} to make this deposit.`,
				variant: "destructive",
			});
			return;
		}

		const effectiveApy = insured ? strategy.baseApy * 0.8 : strategy.baseApy;
		const minNetApy = (effectiveApy * (1 - taxRate.max)).toFixed(2);
		const maxNetApy = (effectiveApy * (1 - taxRate.min)).toFixed(2);

		await deposit(amountBN);

		toast({
			title: "Deposit Initiated",
			description: `Depositing $${amount} to ${strategy.name}. Expected APY: ${minNetApy}% - ${maxNetApy}%`,
		});

		onClose();
	};

	return (
		<>
			<AlertDialog open={showDocsAlert} onOpenChange={setShowDocsAlert}>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Document Upload Required</AlertDialogTitle>
						<AlertDialogDescription>
							Have you uploaded the necessary documents for compliance?
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel onClick={handleNoDocuments}>
							No, take me there
						</AlertDialogCancel>
						<AlertDialogAction onClick={() => setShowDocsAlert(false)}>
							Yes, continue
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>

			<Dialog
				open={isOpen && !showDocsAlert}
				onOpenChange={(open) => {
					if (open) {
						handleInitialOpen();
					} else {
						onClose();
					}
				}}
			>
				<DialogContent className="sm:max-w-md">
					<DialogHeader>
						<DialogTitle>Deposit to {strategy.name}</DialogTitle>
						<DialogDescription>
							Enter deposit amount and choose insurance option
						</DialogDescription>
					</DialogHeader>

					<div className="py-4 space-y-4">
						<div className="space-y-2">
							<Label htmlFor="amount">Amount ({strategy.asset})</Label>
							<Input
								id="amount"
								type="number"
								placeholder="0.00"
								value={amount}
								onChange={(e) => setAmount(e.target.value)}
							/>
						</div>

						<div className="flex items-start space-x-2">
							<Checkbox
								id="insure"
								checked={insured}
								onCheckedChange={(checked) => setInsured(checked as boolean)}
							/>
							<div className="grid gap-1.5 leading-none">
								<Label
									htmlFor="insure"
									className="text-sm font-medium leading-none cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
								>
									Insure my position (-20% APY)
								</Label>
								<p className="text-xs text-muted-foreground">
									Adding insurance covers losses from smart contract hacks or
									other events. This reduces APY by 20% due to insurance fees.
								</p>
							</div>
						</div>

						{insured && (
							<div className="p-3 text-sm rounded-lg bg-muted">
								<p className="font-medium">Adjusted APY with insurance:</p>
								<p className="mt-1 text-xl font-bold text-accent">
									{(strategy.baseApy * 0.8 * (1 - taxRate.max)).toFixed(2)}% -{" "}
									{(strategy.baseApy * 0.8 * (1 - taxRate.min)).toFixed(2)}%
								</p>
							</div>
						)}
					</div>

					<div className="flex gap-2">
						<Button variant="outline" onClick={onClose} className="flex-1">
							Cancel
						</Button>
						<Button onClick={handleDeposit} className="flex-1">
							Confirm Deposit
						</Button>
					</div>
				</DialogContent>
			</Dialog>
		</>
	);
};

export default DepositModal;
