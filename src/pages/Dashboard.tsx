import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StrategyPanel from "@/components/dashboard/StrategyPanel";
import ChatPanel from "@/components/dashboard/ChatPanel";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

const Dashboard = () => {
  const navigate = useNavigate();
  const [country, setCountry] = useState<string>("");

  useEffect(() => {
    // Check authentication and country selection
    const isAuth = localStorage.getItem("complai_auth");
    const savedCountry = localStorage.getItem("complai_country");
    
    if (!isAuth) {
      navigate("/");
      return;
    }
    
    if (!savedCountry) {
      navigate("/country-select");
      return;
    }

    setCountry(savedCountry);
  }, [navigate]);

  if (!country) {
    return null;
  }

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
