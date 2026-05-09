import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Legend } from 'recharts';
import { WithdrawalDepositData } from '../types';

interface WithdrawalDepositChartProps {
  data: WithdrawalDepositData[];
}

const chartConfig = {
  withdrawals: {
    label: 'Withdrawals',
    color: 'hsl(var(--destructive))',
  },
  deposits: {
    label: 'Deposits',
    color: 'hsl(var(--chart-2))',
  },
};

export const WithdrawalDepositChart: React.FC<WithdrawalDepositChartProps> = ({ data }) => {
  const totalWithdrawals = data.reduce((sum, d) => sum + d.withdrawals, 0);
  const totalDeposits = data.reduce((sum, d) => sum + d.deposits, 0);

  return (
    <Card className="col-span-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Withdrawals vs Deposits</CardTitle>
          <div className="flex gap-6 text-sm">
            <div>
              <span className="text-muted-foreground">Total Deposits: </span>
              <span className="font-semibold text-green-500">${totalDeposits.toLocaleString()}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Total Withdrawals: </span>
              <span className="font-semibold text-destructive">${totalWithdrawals.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Bar dataKey="deposits" name="Deposits" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="withdrawals" name="Withdrawals" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
