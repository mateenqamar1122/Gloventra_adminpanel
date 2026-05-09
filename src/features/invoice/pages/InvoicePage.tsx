import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Receipt, Calculator, Edit } from 'lucide-react';
import { InvoiceViewer } from '../components/InvoiceViewer';
import { PaymentReceiptViewer } from '../components/PaymentReceiptViewer';
import { TaxBreakdownComponent } from '../components/TaxBreakdown';
import { LineItemEditor } from '../components/LineItemEditor';
import { mockInvoice, mockReceipt } from '../data/mockInvoice';
import { InvoiceItem } from '../types';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const InvoicePage = () => {
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>(mockInvoice.items);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <FileText className="h-8 w-8" /> Invoice & Documentation
        </h1>

        <Tabs defaultValue="invoice" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="invoice" className="flex items-center gap-2">
              <FileText className="h-4 w-4" /> Invoice
            </TabsTrigger>
            <TabsTrigger value="receipt" className="flex items-center gap-2">
              <Receipt className="h-4 w-4" /> Receipt
            </TabsTrigger>
            <TabsTrigger value="tax" className="flex items-center gap-2">
              <Calculator className="h-4 w-4" /> Tax Details
            </TabsTrigger>
            <TabsTrigger value="editor" className="flex items-center gap-2">
              <Edit className="h-4 w-4" /> Line Editor
            </TabsTrigger>
          </TabsList>

          <TabsContent value="invoice">
            <InvoiceViewer invoice={mockInvoice} />
          </TabsContent>

          <TabsContent value="receipt">
            <PaymentReceiptViewer receipt={mockReceipt} />
          </TabsContent>

          <TabsContent value="tax">
            <TaxBreakdownComponent
              subtotal={mockInvoice.subtotal}
              taxes={mockInvoice.taxBreakdown}
              totalTax={mockInvoice.totalTax}
              currency={mockInvoice.currency}
            />
          </TabsContent>

          <TabsContent value="editor">
            <LineItemEditor
              items={invoiceItems}
              onChange={setInvoiceItems}
              currency={mockInvoice.currency}
            />
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
};
