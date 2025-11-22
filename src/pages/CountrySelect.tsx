import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const COUNTRIES = [
  { value: "US", label: "United States", flag: "🇺🇸" },
  { value: "UK", label: "United Kingdom", flag: "🇬🇧" },
  { value: "PT", label: "Portugal", flag: "🇵🇹" },
  { value: "AR", label: "Argentina", flag: "🇦🇷" },
];

const CountrySelect = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Check if user is authenticated
    const isAuth = localStorage.getItem("complai_auth");
    if (!isAuth) {
      navigate("/");
      return;
    }

    // Load previously selected country
    const savedCountry = localStorage.getItem("complai_country");
    if (savedCountry) {
      setSelectedCountry(savedCountry);
    }
  }, [navigate]);

  const handleContinue = () => {
    if (!selectedCountry) {
      toast({
        title: "Country Required",
        description: "Please select your tax residence country to continue.",
        variant: "destructive",
      });
      return;
    }

    localStorage.setItem("complai_country", selectedCountry);
    toast({
      title: "Country Saved",
      description: `Tax calculations will be based on ${COUNTRIES.find(c => c.value === selectedCountry)?.label} tax rates.`,
    });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">Select Your Tax Residence</CardTitle>
          <CardDescription className="text-center">
            Choose your country to calculate tax-adjusted returns
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a country" />
              </SelectTrigger>
              <SelectContent>
                {COUNTRIES.map((country) => (
                  <SelectItem key={country.value} value={country.value}>
                    <span className="flex items-center gap-2">
                      <span className="text-lg">{country.flag}</span>
                      {country.label}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <Button onClick={handleContinue} className="w-full">
            Continue to Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default CountrySelect;
