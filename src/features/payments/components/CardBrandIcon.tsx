import { CreditCard } from 'lucide-react';

interface CardBrandIconProps {
  brand: 'visa' | 'mastercard' | 'amex' | 'discover';
  className?: string;
}

export const CardBrandIcon = ({ brand, className = 'h-8 w-12' }: CardBrandIconProps) => {
  const brandColors: Record<string, string> = {
    visa: 'text-blue-600',
    mastercard: 'text-orange-500',
    amex: 'text-blue-500',
    discover: 'text-orange-600',
  };

  const brandLabels: Record<string, string> = {
    visa: 'VISA',
    mastercard: 'MC',
    amex: 'AMEX',
    discover: 'DISC',
  };

  return (
    <div className={`${className} flex items-center justify-center rounded border border-border bg-card font-bold ${brandColors[brand]}`}>
      <span className="text-xs">{brandLabels[brand]}</span>
    </div>
  );
};
