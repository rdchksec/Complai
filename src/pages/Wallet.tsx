import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Wallet as WalletIcon } from "lucide-react";
import DocumentUpload from "@/components/wallet/DocumentUpload";
import WalletInfo from "@/components/wallet/WalletInfo";

const Wallet = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuth = localStorage.getItem("complai_auth");
    if (!isAuth) {
      navigate("/");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-muted p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <WalletIcon className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold">Wallet & Documents</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Wallet Information</CardTitle>
              <CardDescription>Your embedded wallet details and balances</CardDescription>
            </CardHeader>
            <CardContent>
              <WalletInfo />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Required Documents</CardTitle>
              <CardDescription>Upload necessary documents for compliance</CardDescription>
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
