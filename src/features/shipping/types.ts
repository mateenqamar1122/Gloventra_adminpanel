export interface Courier {
  id: string;
  name: string;
  logo: string;
  rating: number;
  estimatedDays: string;
  price: number;
  currency: string;
  features: string[];
  trackingAvailable: boolean;
}

export interface ShipmentTrackingEvent {
  id: string;
  status: string;
  location: string;
  timestamp: string;
  description: string;
  isCompleted: boolean;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  courier: string;
  status: 'processing' | 'shipped' | 'in_transit' | 'out_for_delivery' | 'delivered';
  origin: Address;
  destination: Address;
  estimatedDelivery: string;
  weight: string;
  dimensions: string;
  events: ShipmentTrackingEvent[];
}

export interface Address {
  name: string;
  company?: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
}

export interface CustomsItem {
  description: string;
  quantity: number;
  value: number;
  weight: string;
  countryOfOrigin: string;
  hsCode: string;
}

export interface CustomsForm {
  declarationType: 'commercial' | 'gift' | 'sample' | 'documents';
  items: CustomsItem[];
  totalValue: number;
  currency: string;
  exporterSignature?: string;
}
