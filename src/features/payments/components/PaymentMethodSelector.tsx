import { CreditCard, Wallet, Building, Wallet2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { PaymentMethod } from '../types';
import { mockPaymentMethods } from '../data/mockPayments';

const iconMap: Record<string, React.ReactNode> = {
  CreditCard: <CreditCard className="h-5 w-5" />,
  Wallet: <Wallet className="h-5 w-5" />,
  Building: <Building className="h-5 w-5" />,
  Wallet2: <Wallet2 className="h-5 w-5" />,
};

interface PaymentMethodSelectorProps {
  selectedMethod: string;
  onSelect: (methodId: string) => void;
  walletBalance?: number;
}

export const PaymentMethodSelector = ({
  selectedMethod,
  onSelect,
  walletBalance = 250.00,
}: PaymentMethodSelectorProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Select Payment Method</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup value={selectedMethod} onValueChange={onSelect}>
          <div className="space-y-3">
            {mockPaymentMethods.map((method) => (
              <div key={method.id}>
                <Label
                  htmlFor={method.id}
                  className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedMethod === method.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <RadioGroupItem value={method.id} id={method.id} />
                    <div className="p-2 rounded-lg bg-muted">
                      {iconMap[method.icon]}
                    </div>
                    <div>
                      <p className="font-medium">{method.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {method.description}
                      </p>
                    </div>
                  </div>
                  {method.type === 'wallet' && (
                    <span className="text-sm font-medium text-primary">
                      ${walletBalance.toFixed(2)}
                    </span>
                  )}
                </Label>
              </div>
            ))}
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  );
};
