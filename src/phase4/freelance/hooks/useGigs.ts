import { useState, useMemo } from 'react';
import { Gig, GigFilters, CreateGigData } from '../types';
import { mockGigs, categories } from '../data/mockGigs';

const initialFilters: GigFilters = {
  search: '',
  category: '',
  minPrice: 0,
  maxPrice: 10000,
  deliveryTime: null,
  minRating: 0,
};

export const useGigs = () => {
  const [gigs] = useState<Gig[]>(mockGigs);
  const [filters, setFilters] = useState<GigFilters>(initialFilters);

  const filteredGigs = useMemo(() => {
    return gigs.filter((gig) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          gig.title.toLowerCase().includes(searchLower) ||
          gig.tags.some((tag) => tag.toLowerCase().includes(searchLower)) ||
          gig.category.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Category filter
      if (filters.category && gig.category !== filters.category) {
        return false;
      }

      // Price filter (check minimum package price)
      const minGigPrice = Math.min(...gig.packages.map((p) => p.price));
      if (minGigPrice < filters.minPrice || minGigPrice > filters.maxPrice) {
        return false;
      }

      // Delivery time filter
      if (filters.deliveryTime) {
        const minDelivery = Math.min(...gig.packages.map((p) => p.deliveryDays));
        if (minDelivery > filters.deliveryTime) {
          return false;
        }
      }

      // Rating filter
      if (gig.rating < filters.minRating) {
        return false;
      }

      return true;
    });
  }, [gigs, filters]);

  const updateFilter = <K extends keyof GigFilters>(key: K, value: GigFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const getGigById = (id: string): Gig | undefined => {
    return gigs.find((gig) => gig.id === id);
  };

  return {
    gigs: filteredGigs,
    allGigs: gigs,
    filters,
    categories,
    updateFilter,
    resetFilters,
    getGigById,
  };
};

export const useCreateGig = () => {
  const [step, setStep] = useState(1);
  const [gigData, setGigData] = useState<CreateGigData>({
    title: '',
    category: '',
    subcategory: '',
    tags: [],
    description: '',
    packages: [
      { name: 'basic', title: 'Basic', description: '', price: 0, deliveryDays: 1, revisions: 1, features: [] },
      { name: 'standard', title: 'Standard', description: '', price: 0, deliveryDays: 1, revisions: 1, features: [] },
      { name: 'premium', title: 'Premium', description: '', price: 0, deliveryDays: 1, revisions: 1, features: [] },
    ],
    images: [],
    requirements: [],
  });

  const updateGigData = <K extends keyof CreateGigData>(key: K, value: CreateGigData[K]) => {
    setGigData((prev) => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));
  const goToStep = (s: number) => setStep(s);

  const isStepValid = (stepNum: number): boolean => {
    switch (stepNum) {
      case 1:
        return gigData.title.length >= 10 && gigData.category !== '' && gigData.tags.length >= 1;
      case 2:
        return gigData.packages.every((p) => p.price > 0 && p.deliveryDays > 0);
      case 3:
        return gigData.images.length >= 1;
      case 4:
        return gigData.requirements.length >= 1;
      default:
        return false;
    }
  };

  return {
    step,
    gigData,
    updateGigData,
    nextStep,
    prevStep,
    goToStep,
    isStepValid,
    categories,
  };
};
