import ChatPanel from "@/components/dashboard/ChatPanel";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StrategyPanel from "@/components/dashboard/StrategyPanel";
import { useCountrySelection } from "@/hooks/use-country-selection";

const Dashboard = () => {
	const [country] = useCountrySelection();

	return (
		<div className="min-h-screen bg-background">
			<DashboardHeader />
			<div className="flex flex-col md:flex-row h-[calc(100vh-64px)]">
				<StrategyPanel country={country} />
				<ChatPanel country={country} />
			</div>
		</div>
	);
};

export default Dashboard;
