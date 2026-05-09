import { Download, Printer, Send, MoreVertical } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Invoice } from '../types';
import { toast } from 'sonner';

interface InvoiceViewerProps {
  invoice: Invoice;
}

const statusColors: Record<string, string> = {
  draft: 'bg-muted text-muted-foreground',
  sent: 'bg-blue-500',
  paid: 'bg-green-500',
  overdue: 'bg-red-500',
  cancelled: 'bg-muted text-muted-foreground',
};

export const InvoiceViewer = ({ invoice }: InvoiceViewerProps) => {
  const handleExportPDF = () => toast.success('Exporting invoice as PDF...');
  const handlePrint = () => toast.success('Printing invoice...');
  const handleSend = () => toast.success('Invoice sent to customer');

  return (
    <div className="space-y-4">
      {/* Actions Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold">{invoice.invoiceNumber}</h2>
          <Badge className={statusColors[invoice.status]}>{invoice.status.toUpperCase()}</Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" /> Print
          </Button>
          <Button variant="outline" size="sm" onClick={handleExportPDF}>
            <Download className="h-4 w-4 mr-2" /> Export PDF
          </Button>
          <Button size="sm" onClick={handleSend}>
            <Send className="h-4 w-4 mr-2" /> Send
          </Button>
        </div>
      </div>

      {/* Invoice Document */}
      <Card>
        <CardContent className="p-8">
          {/* Header */}
          <div className="flex justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-primary mb-1">INVOICE</h1>
              <p className="text-muted-foreground">{invoice.invoiceNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Date: {invoice.date}</p>
              <p className="text-sm text-muted-foreground">Due: {invoice.dueDate}</p>
            </div>
          </div>

          {/* From/To */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">FROM</h3>
              <p className="font-semibold">{invoice.from.name}</p>
              <p className="text-sm whitespace-pre-line">{invoice.from.address}</p>
              <p className="text-sm">{invoice.from.email}</p>
              {invoice.from.phone && <p className="text-sm">{invoice.from.phone}</p>}
              {invoice.from.taxId && <p className="text-sm text-muted-foreground">Tax ID: {invoice.from.taxId}</p>}
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">BILL TO</h3>
              <p className="font-semibold">{invoice.to.name}</p>
              <p className="text-sm whitespace-pre-line">{invoice.to.address}</p>
              <p className="text-sm">{invoice.to.email}</p>
              {invoice.to.phone && <p className="text-sm">{invoice.to.phone}</p>}
            </div>
          </div>

          <Separator className="my-6" />

          {/* Items Table */}
          <table className="w-full mb-6">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">Description</th>
                <th className="text-center py-3 text-sm font-medium text-muted-foreground w-20">Qty</th>
                <th className="text-right py-3 text-sm font-medium text-muted-foreground w-28">Unit Price</th>
                <th className="text-right py-3 text-sm font-medium text-muted-foreground w-28">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="py-3">{item.description}</td>
                  <td className="py-3 text-center">{item.quantity}</td>
                  <td className="py-3 text-right">${item.unitPrice.toFixed(2)}</td>
                  <td className="py-3 text-right font-medium">${item.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-64 space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${invoice.subtotal.toFixed(2)}</span>
              </div>
              {invoice.taxBreakdown.map((tax, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{tax.name} ({tax.rate}%)</span>
                  <span>${tax.amount.toFixed(2)}</span>
                </div>
              ))}
              {invoice.discount && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-${invoice.discount.toFixed(2)}</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total ({invoice.currency})</span>
                <span>${invoice.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div className="mt-8 pt-6 border-t">
              <h4 className="text-sm font-medium text-muted-foreground mb-2">Notes</h4>
              <p className="text-sm">{invoice.notes}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
