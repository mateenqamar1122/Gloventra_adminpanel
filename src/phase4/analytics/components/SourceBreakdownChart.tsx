import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';
import { SourceBreakdown } from '../types';

interface SourceBreakdownChartProps {
  data: SourceBreakdown[];
}

const COLORS = ['hsl(var(--primary))', 'hsl(221, 83%, 53%)', 'hsl(262, 83%, 58%)', 'hsl(316, 73%, 52%)'];

export const SourceBreakdownChart: React.FC<SourceBreakdownChartProps> = ({ data }) => {
  const chartData = data.map(item => ({ name: item.source, value: item.percentage }));
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <PieChartIcon className="w-5 h-5 text-primary" />
          Traffic Sources
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
                formatter={(value: number, name: string) => [`${value}%`, name]}
              />
              <Legend 
                verticalAlign="bottom"
                formatter={(value) => <span className="text-sm text-muted-foreground">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 space-y-2">
          {data.map((item, index) => (
            <div key={item.source} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <span className="text-muted-foreground">{item.source}</span>
              </div>
              <span className="font-medium text-foreground">{item.count} views</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
