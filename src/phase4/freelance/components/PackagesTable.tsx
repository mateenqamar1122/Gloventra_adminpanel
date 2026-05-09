import React, { useState } from 'react';
import { Check, Clock, RotateCcw } from 'lucide-react';
import { GigPackage } from '../types';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

interface PackagesTableProps {
  packages: GigPackage[];
  onOrderClick: (pkg: GigPackage) => void;
}

const PackagesTable: React.FC<PackagesTableProps> = ({ packages, onOrderClick }) => {
  const [selectedPackage, setSelectedPackage] = useState<'basic' | 'standard' | 'premium'>('standard');

  const currentPackage = packages.find((p) => p.name === selectedPackage) || packages[1];

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      {/* Mobile: Tabs View */}
      <div className="lg:hidden">
        <Tabs value={selectedPackage} onValueChange={(v) => setSelectedPackage(v as typeof selectedPackage)}>
          <TabsList className="w-full rounded-none border-b bg-muted/50">
            {packages.map((pkg) => (
              <TabsTrigger
                key={pkg.name}
                value={pkg.name}
                className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {pkg.title}
              </TabsTrigger>
            ))}
          </TabsList>

          {packages.map((pkg) => (
            <TabsContent key={pkg.name} value={pkg.name} className="p-5 space-y-5">
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="font-semibold text-lg">{pkg.title}</h3>
                  <span className="text-2xl font-bold text-primary">${pkg.price}</span>
                </div>
                <p className="text-muted-foreground text-sm">{pkg.description}</p>
              </div>

              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{pkg.deliveryDays} days delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="h-4 w-4 text-muted-foreground" />
                  <span>{pkg.revisions === -1 ? 'Unlimited' : pkg.revisions} revisions</span>
                </div>
              </div>

              <ul className="space-y-2">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button className="w-full" size="lg" onClick={() => onOrderClick(pkg)}>
                Continue (${pkg.price})
              </Button>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Desktop: Table View */}
      <div className="hidden lg:block">
        <div className="grid grid-cols-3">
          {packages.map((pkg, index) => (
            <div
              key={pkg.name}
              className={cn(
                'p-5 border-r last:border-r-0 border-border',
                pkg.name === 'standard' && 'bg-primary/5'
              )}
            >
              {pkg.name === 'standard' && (
                <div className="text-xs font-medium text-primary mb-2 uppercase tracking-wide">
                  Most Popular
                </div>
              )}
              <div className="flex items-baseline justify-between mb-3">
                <h3 className="font-semibold">{pkg.title}</h3>
                <span className="text-xl font-bold text-primary">${pkg.price}</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4 min-h-[40px]">{pkg.description}</p>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{pkg.deliveryDays} days</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="h-4 w-4 text-muted-foreground" />
                  <span>{pkg.revisions === -1 ? 'Unlimited' : pkg.revisions} revisions</span>
                </div>
              </div>

              <ul className="space-y-2 mb-5 min-h-[120px]">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className="w-full"
                variant={pkg.name === 'standard' ? 'default' : 'outline'}
                onClick={() => onOrderClick(pkg)}
              >
                Select
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PackagesTable;
