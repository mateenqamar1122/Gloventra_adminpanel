import { Download, Printer, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { PaymentReceipt } from '../types';
import { toast } from 'sonner';

interface PaymentReceiptViewerProps {
  receipt: PaymentReceipt;
}

const statusIcons = {
  completed: <CheckCircle2 className="h-5 w-5 text-green-500" />,
  pending: <Clock className="h-5 w-5 text-amber-500" />,
  failed: <XCircle className="h-5 w-5 text-red-500" />,
};

export const PaymentReceiptViewer = ({ receipt }: PaymentReceiptViewerProps) => {
  const handleDownload = () => toast.success('Downloading receipt...');
  const handlePrint = () => toast.success('Printing receipt...');

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Payment Receipt</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" /> Print
          </Button>
          <Button size="sm" onClick={handleDownload}>
            <Download className="h-4 w-4 mr-2" /> Download PDF
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-8">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-2xl font-bold text-primary mb-1">PAYMENT RECEIPT</h1>
              <p className="text-muted-foreground">{receipt.receiptNumber}</p>
            </div>
            <div className="flex items-center gap-2">
              {statusIcons[receipt.status]}
              <Badge variant={receipt.status === 'completed' ? 'default' : receipt.status === 'pending' ? 'secondary' : 'destructive'}>
                {receipt.status.toUpperCase()}
              </Badge>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Receipt Details */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Receipt Date</p>
                <p className="font-medium">{receipt.date}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Payment Method</p>
                <p className="font-medium">{receipt.paymentMethod}</p>
              </div>
              {receipt.invoiceId && (
                <div>
                  <p className="text-sm text-muted-foreground">Related Invoice</p>
                  <p className="font-medium text-primary">{receipt.invoiceId}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-muted-foreground">Transaction ID</p>
                <p className="font-mono text-sm">{receipt.transactionId}</p>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Amount */}
            <div className="bg-muted/50 rounded-lg p-6 text-center">
              <p className="text-sm text-muted-foreground mb-1">Amount Paid</p>
              <p className="text-4xl font-bold text-primary">${receipt.amount.toFixed(2)}</p>
              <p className="text-sm text-muted-foreground mt-1">{receipt.currency}</p>
            </div>

            {receipt.status === 'completed' && (
              <div className="flex items-center justify-center gap-2 text-green-600 mt-4">
                <CheckCircle2 className="h-5 w-5" />
                <span className="font-medium">Payment Successful</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
