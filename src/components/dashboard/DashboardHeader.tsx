import { Button } from "@/components/ui/button";
import { useSignOut } from "@coinbase/cdp-hooks";
import { LogOut, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";

const DashboardHeader = () => {
	const { signOut } = useSignOut();
	const navigate = useNavigate();

	const handleLogout = () => {
		signOut();
	};

	return (
		<header className="border-b bg-card">
			<div className="mx-auto md:px-6 px-4 py-4 flex items-center justify-between">
				<h1 className="text-2xl font-bold text-primary">Complai</h1>
				<div className="flex items-center gap-2">
					<Button
						variant="outline"
						size="icon"
						onClick={() => navigate("/wallet")}
					>
						<Wallet className="h-5 w-5" />
					</Button>
					<Button variant="ghost" size="icon" onClick={handleLogout}>
						<LogOut className="h-5 w-5" />
					</Button>
				</div>
			</div>
		</header>
	);
};

export default DashboardHeader;
