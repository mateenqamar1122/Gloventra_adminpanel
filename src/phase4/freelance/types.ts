export interface GigPackage {
  name: 'basic' | 'standard' | 'premium';
  title: string;
  description: string;
  price: number;
  deliveryDays: number;
  revisions: number;
  features: string[];
}

export interface GigSeller {
  id: string;
  name: string;
  avatar: string;
  level: string;
  rating: number;
  reviewCount: number;
  responseTime: string;
  memberSince: string;
  bio: string;
}

export interface GigReview {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface GigFAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Gig {
  id: string;
  sellerId: string;
  seller: GigSeller;
  title: string;
  category: string;
  subcategory: string;
  tags: string[];
  description: string;
  images: string[];
  packages: GigPackage[];
  reviews: GigReview[];
  faqs: GigFAQ[];
  rating: number;
  reviewCount: number;
  orderCount: number;
  createdAt: string;
  isActive: boolean;
}

export interface GigFilters {
  search: string;
  category: string;
  minPrice: number;
  maxPrice: number;
  deliveryTime: number | null;
  minRating: number;
}

export interface CreateGigData {
  title: string;
  category: string;
  subcategory: string;
  tags: string[];
  description: string;
  packages: GigPackage[];
  images: string[];
  requirements: string[];
}
