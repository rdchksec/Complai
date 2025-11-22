import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const GrowthChart = () => {
  // Generate historical data (5 months back) with 5% APY
  const generateHistoricalData = () => {
    const data = [];
    const initialAmount = 100000;
    const monthlyRate = 0.05 / 12; // 5% annual APY divided by 12 months
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - 5);

    for (let i = 0; i <= 5; i++) {
      const date = new Date(startDate);
      date.setMonth(date.getMonth() + i);
      const value = initialAmount * Math.pow(1 + monthlyRate, i);
      
      data.push({
        month: date.toLocaleDateString("en-US", { month: "short", year: "numeric" }),
        value: Math.round(value * 100) / 100,
        type: "actual",
      });
    }
    return data;
  };

  // Generate projection data (3 months forward)
  const generateProjectionData = () => {
    const data = [];
    const currentAmount = 102083.33;
    const monthlyRate = 0.05 / 12;
    const currentDate = new Date();

    for (let i = 1; i <= 3; i++) {
      const date = new Date(currentDate);
      date.setMonth(date.getMonth() + i);
      const value = currentAmount * Math.pow(1 + monthlyRate, i);
      
      data.push({
        month: date.toLocaleDateString("en-US", { month: "short", year: "numeric" }),
        value: Math.round(value * 100) / 100,
        projection: Math.round(value * 100) / 100,
        type: "projected",
      });
    }
    return data;
  };

  const historicalData = generateHistoricalData();
  const projectionData = generateProjectionData();
  
  // Combine data, with the last historical point also being the first projection point
  const chartData = [
    ...historicalData,
    ...projectionData,
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio Growth</CardTitle>
        <CardDescription>Historical performance and 3-month projection at 5% APY</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis 
              dataKey="month" 
              className="text-xs text-muted-foreground"
            />
            <YAxis 
              className="text-xs text-muted-foreground"
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "6px",
              }}
              formatter={(value: number) => [
                `$${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
                "Value",
              ]}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="value"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={{ fill: "hsl(var(--primary))", r: 4 }}
              name="Actual"
              connectNulls
            />
            <Line
              type="monotone"
              dataKey="projection"
              stroke="hsl(var(--accent))"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: "hsl(var(--accent))", r: 4 }}
              name="Projected"
              connectNulls
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default GrowthChart;
