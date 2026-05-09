import { Receipt, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

interface TransactionItem {
  label: string;
  amount: number;
  quantity?: number;
}

interface TransactionSummaryProps {
  items: TransactionItem[];
  subtotal: number;
  tax: number;
  shipping?: number;
  discount?: number;
  total: number;
  currency?: string;
}

export const TransactionSummary = ({
  items,
  subtotal,
  tax,
  shipping = 0,
  discount = 0,
  total,
  currency = 'USD',
}: TransactionSummaryProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Receipt className="h-5 w-5" />
          Order Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Items List */}
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {item.label}
                {item.quantity && item.quantity > 1 && (
                  <span className="ml-1">× {item.quantity}</span>
                )}
              </span>
              <span>{formatCurrency(item.amount)}</span>
            </div>
          ))}
        </div>

        <Separator />

        {/* Subtotal */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>

        {/* Shipping */}
        {shipping > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span>{formatCurrency(shipping)}</span>
          </div>
        )}

        {/* Tax */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Tax</span>
          <span>{formatCurrency(tax)}</span>
        </div>

        {/* Discount */}
        {discount > 0 && (
          <div className="flex items-center justify-between text-sm text-green-600">
            <span>Discount</span>
            <span>-{formatCurrency(discount)}</span>
          </div>
        )}

        <Separator />

        {/* Total */}
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold">Total</span>
          <span className="text-xl font-bold text-primary">
            {formatCurrency(total)}
          </span>
        </div>

        <div className="pt-2 text-xs text-muted-foreground text-center">
          By completing this purchase, you agree to our Terms of Service
        </div>
      </CardContent>
    </Card>
  );
};
