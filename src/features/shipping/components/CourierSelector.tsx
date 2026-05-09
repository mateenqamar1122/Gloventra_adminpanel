import { useState } from 'react';
import { Check, Star, Truck, Clock, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Courier } from '../types';
import { cn } from '@/lib/utils';

interface CourierSelectorProps {
  couriers: Courier[];
  selectedCourier?: string;
  onSelect: (courierId: string) => void;
}

export const CourierSelector = ({ couriers, selectedCourier, onSelect }: CourierSelectorProps) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Select Shipping Courier</h3>
      <div className="grid gap-4">
        {couriers.map((courier) => (
          <Card
            key={courier.id}
            className={cn(
              'cursor-pointer transition-all hover:border-primary',
              selectedCourier === courier.id && 'border-primary bg-primary/5'
            )}
            onClick={() => onSelect(courier.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                    <img src={courier.logo} alt={courier.name} className="h-10 w-10 object-contain" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{courier.name}</h4>
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="text-sm">{courier.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {courier.estimatedDays}
                      </span>
                      {courier.trackingAvailable && (
                        <Badge variant="secondary" className="text-xs">
                          <Truck className="h-3 w-3 mr-1" /> Tracking
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-lg font-bold">${courier.price.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">{courier.currency}</p>
                  </div>
                  <div className={cn(
                    'h-6 w-6 rounded-full border-2 flex items-center justify-center',
                    selectedCourier === courier.id ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground'
                  )}>
                    {selectedCourier === courier.id && <Check className="h-4 w-4" />}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {courier.features.map((feature, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    <Shield className="h-3 w-3 mr-1" /> {feature}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
