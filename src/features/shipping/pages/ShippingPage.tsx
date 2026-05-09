import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Truck, Package, FileText, Scale } from 'lucide-react';
import { CourierSelector } from '../components/CourierSelector';
import { PriceComparisonTable } from '../components/PriceComparisonTable';
import { TrackingTimeline } from '../components/TrackingTimeline';
import { ShippingLabelPreview } from '../components/ShippingLabelPreview';
import { ShippingDocuments } from '../components/ShippingDocuments';
import { CustomsFormUI } from '../components/CustomsForm';
import { mockCouriers, mockShipment } from '../data/mockShipping';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const ShippingPage = () => {
  const [selectedCourier, setSelectedCourier] = useState<string>('');

  const handleCourierSelect = (courierId: string) => {
    setSelectedCourier(courierId);
    const courier = mockCouriers.find(c => c.id === courierId);
    toast.success(`Selected ${courier?.name}`);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <Truck className="h-8 w-8" /> Shipping & Logistics
        </h1>

        <Tabs defaultValue="select" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="select" className="flex items-center gap-2">
              <Package className="h-4 w-4" /> Select Courier
            </TabsTrigger>
            <TabsTrigger value="tracking" className="flex items-center gap-2">
              <Truck className="h-4 w-4" /> Track Shipment
            </TabsTrigger>
            <TabsTrigger value="documents" className="flex items-center gap-2">
              <FileText className="h-4 w-4" /> Documents
            </TabsTrigger>
            <TabsTrigger value="customs" className="flex items-center gap-2">
              <Scale className="h-4 w-4" /> Customs
            </TabsTrigger>
          </TabsList>

          <TabsContent value="select" className="space-y-8">
            <CourierSelector
              couriers={mockCouriers}
              selectedCourier={selectedCourier}
              onSelect={handleCourierSelect}
            />
            <PriceComparisonTable couriers={mockCouriers} onSelect={handleCourierSelect} />
          </TabsContent>

          <TabsContent value="tracking" className="space-y-6">
            <TrackingTimeline shipment={mockShipment} />
            <ShippingLabelPreview shipment={mockShipment} />
          </TabsContent>

          <TabsContent value="documents">
            <ShippingDocuments />
          </TabsContent>

          <TabsContent value="customs">
            <CustomsFormUI />
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
};
