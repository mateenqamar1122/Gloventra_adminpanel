import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Home, Receipt } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';

interface PaymentResultScreenProps {
  status: 'success' | 'failure';
  transactionId?: string;
  amount?: number;
  currency?: string;
  errorMessage?: string;
  onRetry?: () => void;
}

export const PaymentResultScreen = ({
  status,
  transactionId,
  amount,
  currency = 'USD',
  errorMessage,
  onRetry,
}: PaymentResultScreenProps) => {
  const navigate = useNavigate();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(value);
  };

  if (status === 'success') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-8 pb-6 text-center space-y-6">
            <div className="relative inline-block">
              <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-foreground">Payment Successful!</h2>
              <p className="text-muted-foreground">
                Your payment has been processed successfully
              </p>
            </div>

            {amount && (
              <div className="py-4 px-6 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Amount Paid</p>
                <p className="text-3xl font-bold text-primary">
                  {formatCurrency(amount)}
                </p>
              </div>
            )}

            {transactionId && (
              <div className="text-sm text-muted-foreground">
                Transaction ID: <span className="font-mono">{transactionId}</span>
              </div>
            )}

            <div className="flex flex-col gap-3 pt-4">
              <Button onClick={() => navigate('/orders')} className="w-full">
                <Receipt className="mr-2 h-4 w-4" />
                View Order Details
              </Button>
              <Button variant="outline" onClick={() => navigate('/')} className="w-full">
                <Home className="mr-2 h-4 w-4" />
                Continue Shopping
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-8 pb-6 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto">
            <XCircle className="h-10 w-10 text-red-600 dark:text-red-400" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">Payment Failed</h2>
            <p className="text-muted-foreground">
              {errorMessage || 'We were unable to process your payment'}
            </p>
          </div>

          <div className="py-4 px-6 bg-destructive/10 rounded-lg text-left">
            <p className="text-sm font-medium text-destructive">Possible reasons:</p>
            <ul className="text-sm text-muted-foreground mt-2 space-y-1">
              <li>• Insufficient funds</li>
              <li>• Card expired or invalid</li>
              <li>• Transaction declined by bank</li>
              <li>• Network connectivity issues</li>
            </ul>
          </div>

          <div className="flex flex-col gap-3 pt-4">
            <Button onClick={onRetry} className="w-full">
              <RotateCcw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
            <Button variant="outline" onClick={() => navigate('/payment/methods')} className="w-full">
              Change Payment Method
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
