import DashboardHeader from "@/components/dashboard/DashboardHeader";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import DocumentUpload from "@/components/wallet/DocumentUpload";
import WalletInfo from "@/components/wallet/WalletInfo";

const Wallet = () => {
	return (
		<div className="min-h-screen bg-background">
			<DashboardHeader />
			<div className="container px-4 py-6 mx-auto space-y-6">
				<h1 className="text-3xl font-bold text-foreground">
					Wallet & Documents
				</h1>
				<div className="grid gap-6 md:grid-cols-2">
					<Card>
						<CardHeader>
							<CardTitle>Wallet Information</CardTitle>
							<CardDescription>
								Your embedded wallet details and balances
							</CardDescription>
						</CardHeader>
						<CardContent>
							<WalletInfo />
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Required Documents</CardTitle>
							<CardDescription>
								Upload necessary documents for compliance
							</CardDescription>
						</CardHeader>
						<CardContent>
							<DocumentUpload />
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
};

export default Wallet;
