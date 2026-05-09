import { Printer, Download, QrCode, Barcode } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Shipment } from '../types';
import { toast } from 'sonner';

interface ShippingLabelPreviewProps {
  shipment: Shipment;
}

export const ShippingLabelPreview = ({ shipment }: ShippingLabelPreviewProps) => {
  const handlePrint = () => {
    toast.success('Printing shipping label...');
  };

  const handleDownload = () => {
    toast.success('Downloading shipping label PDF...');
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Shipping Label Preview</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-2" /> Print
            </Button>
            <Button size="sm" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-2" /> Download PDF
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="border-2 border-dashed rounded-lg p-6 bg-background">
          {/* Label Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="font-bold text-xl">{shipment.courier}</div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Tracking #</div>
              <div className="font-mono font-bold">{shipment.trackingNumber}</div>
            </div>
          </div>

          <Separator className="my-4" />

          {/* Addresses */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="text-xs font-medium text-muted-foreground mb-1">FROM:</div>
              <div className="text-sm space-y-0.5">
                <div className="font-bold">{shipment.origin.name}</div>
                {shipment.origin.company && <div>{shipment.origin.company}</div>}
                <div>{shipment.origin.street}</div>
                <div>{shipment.origin.city}, {shipment.origin.state} {shipment.origin.postalCode}</div>
                <div>{shipment.origin.country}</div>
                <div className="text-muted-foreground">{shipment.origin.phone}</div>
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-muted-foreground mb-1">TO:</div>
              <div className="text-sm space-y-0.5">
                <div className="font-bold">{shipment.destination.name}</div>
                {shipment.destination.company && <div>{shipment.destination.company}</div>}
                <div>{shipment.destination.street}</div>
                <div>{shipment.destination.city}, {shipment.destination.state} {shipment.destination.postalCode}</div>
                <div>{shipment.destination.country}</div>
                <div className="text-muted-foreground">{shipment.destination.phone}</div>
              </div>
            </div>
          </div>

          <Separator className="my-4" />

          {/* Package Info & Barcode */}
          <div className="flex items-end justify-between">
            <div className="text-sm space-y-1">
              <div><span className="text-muted-foreground">Weight:</span> {shipment.weight}</div>
              <div><span className="text-muted-foreground">Dimensions:</span> {shipment.dimensions}</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-0.5 h-12">
                {Array.from({ length: 30 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-foreground"
                    style={{
                      width: Math.random() > 0.5 ? '2px' : '1px',
                      height: `${30 + Math.random() * 18}px`,
                    }}
                  />
                ))}
              </div>
              <div className="font-mono text-xs mt-1">{shipment.trackingNumber}</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
