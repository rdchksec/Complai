import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
  strategy: {
    name: string;
    baseApy: number;
  };
  taxRate: { min: number; max: number };
}

const DepositModal = ({ isOpen, onClose, strategy, taxRate }: DepositModalProps) => {
  const [amount, setAmount] = useState("");
  const [insured, setInsured] = useState(false);
  const [showDocsAlert, setShowDocsAlert] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleInitialOpen = () => {
    setShowDocsAlert(true);
  };

  const handleNoDocuments = () => {
    setShowDocsAlert(false);
    onClose();
    navigate("/wallet");
  };

  const handleDeposit = () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid deposit amount.",
        variant: "destructive",
      });
      return;
    }

    const effectiveApy = insured ? strategy.baseApy * 0.8 : strategy.baseApy;
    const minNetApy = (effectiveApy * (1 - taxRate.max)).toFixed(2);
    const maxNetApy = (effectiveApy * (1 - taxRate.min)).toFixed(2);

    toast({
      title: "Deposit Initiated",
      description: `Depositing $${amount} to ${strategy.name}. Expected APY: ${minNetApy}% - ${maxNetApy}%`,
    });
    
    onClose();
  };

  return (
    <>
      <AlertDialog open={showDocsAlert} onOpenChange={setShowDocsAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Document Upload Required</AlertDialogTitle>
            <AlertDialogDescription>
              Have you uploaded the necessary documents for compliance?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleNoDocuments}>No, take me there</AlertDialogCancel>
            <AlertDialogAction onClick={() => setShowDocsAlert(false)}>Yes, continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={isOpen && !showDocsAlert} onOpenChange={(open) => {
        if (open) {
          handleInitialOpen();
        } else {
          onClose();
        }
      }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Deposit to {strategy.name}</DialogTitle>
            <DialogDescription>
              Enter deposit amount and choose insurance option
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (USD)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <div className="flex items-start space-x-2">
              <Checkbox
                id="insure"
                checked={insured}
                onCheckedChange={(checked) => setInsured(checked as boolean)}
              />
              <div className="grid gap-1.5 leading-none">
                <Label
                  htmlFor="insure"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  Insure my position (-20% APY)
                </Label>
                <p className="text-xs text-muted-foreground">
                  Adding insurance covers losses from smart contract hacks or other events. This reduces APY by 20% due to insurance fees.
                </p>
              </div>
            </div>

            {insured && (
              <div className="p-3 bg-muted rounded-lg text-sm">
                <p className="font-medium">Adjusted APY with insurance:</p>
                <p className="text-xl font-bold text-accent mt-1">
                  {((strategy.baseApy * 0.8) * (1 - taxRate.max)).toFixed(2)}% - {((strategy.baseApy * 0.8) * (1 - taxRate.min)).toFixed(2)}%
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleDeposit} className="flex-1">
              Confirm Deposit
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default DepositModal;
