export interface WalletBalance {
  available: number;
  pending: number;
  currency: string;
}

export interface WalletTransaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'payment' | 'refund' | 'earning';
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  description: string;
  date: string;
  reference?: string;
}

export interface KYCStatus {
  level: 'none' | 'basic' | 'verified';
  documentsSubmitted: boolean;
  verificationPending: boolean;
}
