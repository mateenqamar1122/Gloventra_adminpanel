export interface BillingProfile {
  id: string;
  name: string;
  companyName: string;
  taxId: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  email: string;
  isDefault: boolean;
}

export interface UserSettings {
  defaultCurrency: string;
  taxId: string;
  timezone: string;
  language: string;
  billingProfiles: BillingProfile[];
}
