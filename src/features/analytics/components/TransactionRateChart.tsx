import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { TransactionRate } from '../types';

interface TransactionRateChartProps {
  data: TransactionRate[];
}

const chartConfig = {
  successRate: {
    label: 'Success Rate',
    color: 'hsl(var(--chart-2))',
  },
};

export const TransactionRateChart: React.FC<TransactionRateChartProps> = ({ data }) => {
  const avgRate = (data.reduce((sum, d) => sum + d.successRate, 0) / data.length).toFixed(1);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">Transaction Success Rate</CardTitle>
        <div className="text-2xl font-bold text-green-500">{avgRate}%</div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis domain={[95, 100]} stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `${v}%`} />
              <ChartTooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const item = payload[0].payload as TransactionRate;
                    return (
                      <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
                        <p className="font-medium text-foreground">{item.date}</p>
                        <p className="text-sm text-green-500">Success: {item.successRate}%</p>
                        <p className="text-sm text-muted-foreground">Total: {item.totalTransactions}</p>
                        <p className="text-sm text-destructive">Failed: {item.failedTransactions}</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Line
                type="monotone"
                dataKey="successRate"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--chart-2))', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
