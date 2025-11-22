import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLocked) {
      toast({
        title: "Account Locked",
        description: "Too many failed attempts. Please try again in 10 minutes.",
        variant: "destructive",
      });
      return;
    }

    // Default MVP credentials
    if (username === "alex" && password === "alex") {
      localStorage.setItem("complai_auth", "true");
      toast({
        title: "Welcome to Complai",
        description: "Login successful",
      });
      navigate("/country-select");
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      
      if (newAttempts >= 5) {
        setIsLocked(true);
        setTimeout(() => {
          setIsLocked(false);
          setAttempts(0);
        }, 600000); // 10 minutes
        
        toast({
          title: "Account Locked",
          description: "Too many failed attempts. Account locked for 10 minutes.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Invalid Credentials",
          description: `Incorrect username or password. ${5 - newAttempts} attempts remaining.`,
          variant: "destructive",
        });
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-3xl font-bold text-center text-primary">Complai</CardTitle>
          <CardDescription className="text-center">
            Simplifying crypto tax compliance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isLocked}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLocked}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLocked}>
              Sign In
            </Button>
            <p className="text-xs text-center text-muted-foreground mt-4">
              MVP Demo: Use username "alex" and password "alex"
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
