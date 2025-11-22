import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import PortfolioStats from "@/components/portfolio/PortfolioStats";
import PositionsList from "@/components/portfolio/PositionsList";
import GrowthChart from "@/components/portfolio/GrowthChart";

const Portfolio = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuth = localStorage.getItem("complai_auth");
    if (!isAuth) {
      navigate("/");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <div className="container mx-auto px-4 py-6 space-y-6">
        <h1 className="text-3xl font-bold text-foreground">Portfolio</h1>
        <PortfolioStats />
        <GrowthChart />
        <PositionsList />
      </div>
    </div>
  );
};

export default Portfolio;
