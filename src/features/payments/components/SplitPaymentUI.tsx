import { useState } from 'react';
import { Split, DollarSign, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { SplitPayment } from '../types';

const currencies = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
];

interface SplitPaymentUIProps {
  totalAmount: number;
  onSplitChange: (splits: SplitPayment[]) => void;
}

export const SplitPaymentUI = ({ totalAmount, onSplitChange }: SplitPaymentUIProps) => {
  const [enableSplit, setEnableSplit] = useState(false);
  const [splits, setSplits] = useState<SplitPayment[]>([
    { methodId: 'card', amount: totalAmount * 0.5, currency: 'USD' },
    { methodId: 'wallet', amount: totalAmount * 0.5, currency: 'USD' },
  ]);
  const [primaryCurrency, setPrimaryCurrency] = useState('USD');

  const handleSplitAmountChange = (index: number, amount: number) => {
    const newSplits = [...splits];
    newSplits[index].amount = amount;
    
    // Auto-adjust other split
    if (index === 0 && splits.length > 1) {
      newSplits[1].amount = Math.max(0, totalAmount - amount);
    }
    
    setSplits(newSplits);
    onSplitChange(newSplits);
  };

  const handleCurrencyChange = (index: number, currency: string) => {
    const newSplits = [...splits];
    newSplits[index].currency = currency;
    setSplits(newSplits);
    onSplitChange(newSplits);
  };

  const currencySymbol = currencies.find((c) => c.code === primaryCurrency)?.symbol || '$';

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Split className="h-5 w-5" />
            Split Payment
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Switch
              id="split-payment"
              checked={enableSplit}
              onCheckedChange={setEnableSplit}
            />
            <Label htmlFor="split-payment">Enable</Label>
          </div>
        </div>
      </CardHeader>

      {enableSplit && (
        <CardContent className="space-y-4">
          <div className="p-3 bg-muted/50 rounded-lg text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Total Amount</span>
              <span className="font-semibold">
                {currencySymbol}{totalAmount.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {splits.map((split, index) => (
              <div
                key={index}
                className="p-4 border border-border rounded-lg space-y-3"
              >
                <div className="flex items-center justify-between">
                  <Label className="font-medium">
                    Payment {index + 1}:{' '}
                    {split.methodId === 'card' ? 'Credit Card' : 'Wallet'}
                  </Label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Amount</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="number"
                        value={split.amount}
                        onChange={(e) =>
                          handleSplitAmountChange(index, parseFloat(e.target.value) || 0)
                        }
                        className="pl-9"
                        step="0.01"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Currency</Label>
                    <Select
                      value={split.currency}
                      onValueChange={(value) => handleCurrencyChange(index, value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map((currency) => (
                          <SelectItem key={currency.code} value={currency.code}>
                            {currency.code} ({currency.symbol})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-sm pt-2 border-t">
            <span className="text-muted-foreground">Split Total</span>
            <span className={`font-semibold ${
              splits.reduce((sum, s) => sum + s.amount, 0) !== totalAmount
                ? 'text-destructive'
                : 'text-primary'
            }`}>
              {currencySymbol}
              {splits.reduce((sum, s) => sum + s.amount, 0).toFixed(2)}
            </span>
          </div>

          {splits.reduce((sum, s) => sum + s.amount, 0) !== totalAmount && (
            <p className="text-xs text-destructive">
              Split amounts must equal the total amount
            </p>
          )}
        </CardContent>
      )}
    </Card>
  );
};
