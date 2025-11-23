import DashboardHeader from "@/components/dashboard/DashboardHeader";
import GrowthChart from "@/components/portfolio/GrowthChart";
import PortfolioStats from "@/components/portfolio/PortfolioStats";
import PositionsList from "@/components/portfolio/PositionsList";

const Portfolio = () => {
	return (
		<div className="min-h-screen bg-background">
			<DashboardHeader />
			<div className="container px-4 py-6 mx-auto space-y-6">
				<h1 className="text-3xl font-bold text-foreground">Portfolio</h1>
				<PortfolioStats />
				<GrowthChart />
				<PositionsList />
			</div>
		</div>
	);
};

export default Portfolio;
