import { Check, X, Star } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Courier } from '../types';

interface PriceComparisonTableProps {
  couriers: Courier[];
  onSelect: (courierId: string) => void;
}

export const PriceComparisonTable = ({ couriers, onSelect }: PriceComparisonTableProps) => {
  const sortedByPrice = [...couriers].sort((a, b) => a.price - b.price);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Compare Shipping Options</h3>
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Courier</TableHead>
              <TableHead>Delivery Time</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Tracking</TableHead>
              <TableHead>Insurance</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedByPrice.map((courier, idx) => (
              <TableRow key={courier.id} className={idx === 0 ? 'bg-green-500/5' : ''}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <img src={courier.logo} alt={courier.name} className="h-8 w-8 object-contain" />
                    <span className="font-medium">{courier.name}</span>
                    {idx === 0 && <Badge className="bg-green-500">Best Value</Badge>}
                  </div>
                </TableCell>
                <TableCell>{courier.estimatedDays}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                    {courier.rating}
                  </div>
                </TableCell>
                <TableCell>
                  {courier.trackingAvailable ? (
                    <Check className="h-5 w-5 text-green-500" />
                  ) : (
                    <X className="h-5 w-5 text-muted-foreground" />
                  )}
                </TableCell>
                <TableCell>
                  {courier.features.includes('Insurance included') ? (
                    <Check className="h-5 w-5 text-green-500" />
                  ) : (
                    <span className="text-muted-foreground text-sm">Optional</span>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <span className="text-lg font-bold">${courier.price.toFixed(2)}</span>
                </TableCell>
                <TableCell>
                  <Button size="sm" onClick={() => onSelect(courier.id)}>Select</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
