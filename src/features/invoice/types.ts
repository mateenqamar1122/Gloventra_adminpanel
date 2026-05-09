export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  taxRate?: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  from: {
    name: string;
    address: string;
    email: string;
    phone?: string;
    taxId?: string;
  };
  to: {
    name: string;
    address: string;
    email: string;
    phone?: string;
    taxId?: string;
  };
  items: InvoiceItem[];
  subtotal: number;
  taxBreakdown: TaxBreakdown[];
  totalTax: number;
  discount?: number;
  total: number;
  currency: string;
  notes?: string;
  paymentTerms?: string;
}

export interface TaxBreakdown {
  name: string;
  rate: number;
  amount: number;
}

export interface PaymentReceipt {
  id: string;
  receiptNumber: string;
  date: string;
  invoiceId?: string;
  paymentMethod: string;
  amount: number;
  currency: string;
  transactionId: string;
  status: 'completed' | 'pending' | 'failed';
}
