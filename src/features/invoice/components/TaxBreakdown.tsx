import { Calculator, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { TaxBreakdown as TaxBreakdownType } from '../types';

interface TaxBreakdownProps {
  subtotal: number;
  taxes: TaxBreakdownType[];
  totalTax: number;
  currency: string;
}

export const TaxBreakdownComponent = ({ subtotal, taxes, totalTax, currency }: TaxBreakdownProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5" /> Tax Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal (before tax)</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>

          {taxes.map((tax, idx) => (
            <div key={idx} className="flex justify-between text-sm">
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">{tax.name}</span>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-3 w-3 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{tax.rate}% applied to subtotal</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">({tax.rate}%)</span>
                <span className="font-medium">${tax.amount.toFixed(2)}</span>
              </div>
            </div>
          ))}

          <div className="border-t pt-3 mt-3">
            <div className="flex justify-between">
              <span className="font-medium">Total Tax</span>
              <span className="font-bold text-lg">${totalTax.toFixed(2)} {currency}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
