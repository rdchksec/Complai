import { Button } from "@/components/ui/button";
import { useSignOut } from "@coinbase/cdp-hooks";
import { LogOut, PieChart, Wallet } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const DashboardHeader = () => {
	const { signOut } = useSignOut();
	const navigate = useNavigate();

	const handleLogout = () => {
		signOut();
	};

	return (
		<header className="border-b bg-card">
			<div className="flex items-center justify-between px-4 py-4 mx-auto md:px-6">
				<Link to="/dashboard" className="text-2xl font-bold text-primary">
					Complai
				</Link>
				<div className="flex items-center gap-2">
					<Button
						variant="outline"
						size="icon"
						onClick={() => navigate("/portfolio")}
					>
						<PieChart className="w-5 h-5" />
					</Button>
					<Button
						variant="outline"
						size="icon"
						onClick={() => navigate("/wallet")}
					>
						<Wallet className="w-5 h-5" />
					</Button>
					<Button variant="ghost" size="icon" onClick={handleLogout}>
						<LogOut className="w-5 h-5" />
					</Button>
				</div>
			</div>
		</header>
	);
};

export default DashboardHeader;
