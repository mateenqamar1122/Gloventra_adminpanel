import { Invoice, PaymentReceipt } from '../types';

export const mockInvoice: Invoice = {
  id: 'inv-001',
  invoiceNumber: 'INV-2024-001234',
  date: '2024-12-28',
  dueDate: '2025-01-27',
  status: 'sent',
  from: {
    name: 'E-Commerce Store Inc.',
    address: '123 Business Park, Suite 400\nNew York, NY 10001, USA',
    email: 'billing@ecommerce-store.com',
    phone: '+1 (555) 123-4567',
    taxId: 'US123456789',
  },
  to: {
    name: 'John Doe',
    address: '456 Customer Ave, Apt 12\nLos Angeles, CA 90001, USA',
    email: 'john.doe@email.com',
    phone: '+1 (555) 987-6543',
  },
  items: [
    { id: '1', description: 'Premium Wireless Headphones - Model XYZ', quantity: 2, unitPrice: 149.99, total: 299.98 },
    { id: '2', description: 'Laptop Stand - Ergonomic Aluminum', quantity: 1, unitPrice: 79.99, total: 79.99 },
    { id: '3', description: 'USB-C Hub - 7-in-1 Multiport Adapter', quantity: 3, unitPrice: 49.99, total: 149.97 },
    { id: '4', description: 'Wireless Mouse - Compact Travel', quantity: 1, unitPrice: 34.99, total: 34.99 },
  ],
  subtotal: 564.93,
  taxBreakdown: [
    { name: 'State Tax (CA)', rate: 7.25, amount: 40.96 },
    { name: 'County Tax', rate: 1.0, amount: 5.65 },
  ],
  totalTax: 46.61,
  discount: 50.00,
  total: 561.54,
  currency: 'USD',
  notes: 'Thank you for your business! Please make payment within 30 days.',
  paymentTerms: 'Net 30',
};

export const mockReceipt: PaymentReceipt = {
  id: 'rcpt-001',
  receiptNumber: 'RCPT-2024-005678',
  date: '2024-12-28',
  invoiceId: 'inv-001',
  paymentMethod: 'Credit Card (Visa ****4242)',
  amount: 561.54,
  currency: 'USD',
  transactionId: 'txn_1234567890abcdef',
  status: 'completed',
};
