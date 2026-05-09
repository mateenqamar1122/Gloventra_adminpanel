import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { ShippingCostData } from '../types';

interface ShippingCostChartProps {
  data: ShippingCostData[];
}

const chartConfig = {
  cost: {
    label: 'Cost',
    color: 'hsl(var(--chart-3))',
  },
};

export const ShippingCostChart: React.FC<ShippingCostChartProps> = ({ data }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Shipping Cost by Carrier</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
              <YAxis type="category" dataKey="carrier" stroke="hsl(var(--muted-foreground))" fontSize={12} width={80} />
              <ChartTooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const item = payload[0].payload as ShippingCostData;
                    return (
                      <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
                        <p className="font-medium text-foreground">{item.carrier}</p>
                        <p className="text-sm text-muted-foreground">Cost: ${item.cost.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Shipments: {item.shipments}</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="cost" fill="hsl(var(--chart-3))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
