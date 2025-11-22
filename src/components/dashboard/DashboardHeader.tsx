import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Wallet, LogOut, PieChart } from "lucide-react";

const DashboardHeader = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("complai_auth");
    localStorage.removeItem("complai_country");
    navigate("/");
  };

  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary">Complai</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => navigate("/portfolio")}>
            <PieChart className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => navigate("/wallet")}>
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
