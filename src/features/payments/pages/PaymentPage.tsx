import { useState } from 'react';
import { ArrowLeft, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { PaymentMethodSelector } from '../components/PaymentMethodSelector';
import { SavedCardsManager } from '../components/SavedCardsManager';
import { BillingInfoForm } from '../components/BillingInfoForm';
import { SplitPaymentUI } from '../components/SplitPaymentUI';
import { TransactionSummary } from '../components/TransactionSummary';
import { PaymentResultScreen } from '../components/PaymentResultScreen';
import { SplitPayment } from '../types';
import { toast } from 'sonner';

type PaymentStep = 'select' | 'details' | 'processing' | 'result';

export const PaymentPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<PaymentStep>('select');
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [splitPayments, setSplitPayments] = useState<SplitPayment[]>([]);
  const [paymentResult, setPaymentResult] = useState<'success' | 'failure'>('success');
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock order data
  const orderItems = [
    { label: 'Premium Course Bundle', amount: 299.99, quantity: 1 },
    { label: 'Mentorship Session (2 hrs)', amount: 150.00, quantity: 1 },
  ];
  const subtotal = 449.99;
  const tax = 45.00;
  const total = 494.99;

  const handlePayment = async () => {
    setIsProcessing(true);
    setStep('processing');

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Randomly succeed or fail for demo
    const success = Math.random() > 0.3;
    setPaymentResult(success ? 'success' : 'failure');
    setStep('result');
    setIsProcessing(false);
  };

  if (step === 'result') {
    return (
      <PaymentResultScreen
        status={paymentResult}
        transactionId={paymentResult === 'success' ? 'TXN-' + Date.now() : undefined}
        amount={paymentResult === 'success' ? total : undefined}
        onRetry={() => setStep('select')}
      />
    );
  }

  if (step === 'processing') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <h2 className="text-xl font-semibold">Processing Payment...</h2>
          <p className="text-muted-foreground">Please do not close this window</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Checkout</h1>
            <p className="text-muted-foreground">Complete your purchase securely</p>
          </div>
          <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
            <Lock className="h-4 w-4" />
            <span>Secure checkout</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Payment Options */}
          <div className="lg:col-span-2 space-y-6">
            <PaymentMethodSelector
              selectedMethod={selectedMethod}
              onSelect={setSelectedMethod}
              walletBalance={250.00}
            />

            {selectedMethod === 'card' && <SavedCardsManager />}

            <SplitPaymentUI
              totalAmount={total}
              onSplitChange={setSplitPayments}
            />

            <BillingInfoForm
              initialData={{
                fullName: 'John Doe',
                email: 'john@example.com',
              }}
            />
          </div>

          {/* Right Column - Summary */}
          <div className="space-y-6">
            <TransactionSummary
              items={orderItems}
              subtotal={subtotal}
              tax={tax}
              total={total}
            />

            <Button
              onClick={handlePayment}
              className="w-full h-12 text-lg"
              disabled={isProcessing}
            >
              Pay ${total.toFixed(2)}
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              By clicking Pay, you agree to our Terms of Service and authorize
              this payment. This transaction is secured with SSL encryption.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
