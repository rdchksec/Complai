import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const PositionsList = () => {
  const positions = [
    {
      protocol: "Aave USDC Lending",
      amount: 60000,
      apy: 5.2,
      value: 61300,
      gain: 1300,
    },
    {
      protocol: "Aave WEETH Lending",
      amount: 40000,
      apy: 4.7,
      value: 40783.33,
      gain: 783.33,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Positions</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Protocol</TableHead>
              <TableHead className="text-right">Deposited</TableHead>
              <TableHead className="text-right">Current Value</TableHead>
              <TableHead className="text-right">APY</TableHead>
              <TableHead className="text-right">Gain/Loss</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {positions.map((position) => (
              <TableRow key={position.protocol}>
                <TableCell className="font-medium">{position.protocol}</TableCell>
                <TableCell className="text-right">
                  ${position.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="text-right">
                  ${position.value.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="text-right">{position.apy}%</TableCell>
                <TableCell className="text-right text-success">
                  +${position.gain.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default PositionsList;
