import { Package, Truck, MapPin, CheckCircle2, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shipment } from '../types';
import { cn } from '@/lib/utils';

interface TrackingTimelineProps {
  shipment: Shipment;
}

const statusIcons: Record<string, React.ReactNode> = {
  'Order Placed': <Package className="h-4 w-4" />,
  'Picked Up': <Package className="h-4 w-4" />,
  'In Transit': <Truck className="h-4 w-4" />,
  'Out for Delivery': <Truck className="h-4 w-4" />,
  'Delivered': <CheckCircle2 className="h-4 w-4" />,
};

const statusColors: Record<string, string> = {
  processing: 'bg-blue-500',
  shipped: 'bg-purple-500',
  in_transit: 'bg-amber-500',
  out_for_delivery: 'bg-orange-500',
  delivered: 'bg-green-500',
};

export const TrackingTimeline = ({ shipment }: TrackingTimelineProps) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" /> Shipment Tracking
          </CardTitle>
          <Badge className={statusColors[shipment.status]}>
            {shipment.status.replace('_', ' ').toUpperCase()}
          </Badge>
        </div>
        <div className="text-sm text-muted-foreground space-y-1">
          <p>Tracking Number: <span className="font-mono font-medium">{shipment.trackingNumber}</span></p>
          <p>Courier: {shipment.courier}</p>
          <p>Estimated Delivery: {shipment.estimatedDelivery}</p>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {shipment.events.map((event, idx) => (
            <div key={event.id} className="flex gap-4 pb-8 last:pb-0">
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div className={cn(
                  'h-8 w-8 rounded-full flex items-center justify-center',
                  event.isCompleted 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-muted-foreground'
                )}>
                  {statusIcons[event.status] || <Clock className="h-4 w-4" />}
                </div>
                {idx < shipment.events.length - 1 && (
                  <div className={cn(
                    'w-0.5 flex-1 mt-2',
                    event.isCompleted ? 'bg-primary' : 'bg-muted'
                  )} />
                )}
              </div>
              
              {/* Event content */}
              <div className="flex-1 pt-1">
                <div className="flex items-center justify-between">
                  <h4 className={cn(
                    'font-medium',
                    !event.isCompleted && 'text-muted-foreground'
                  )}>
                    {event.status}
                  </h4>
                  {event.timestamp && (
                    <span className="text-sm text-muted-foreground">{event.timestamp}</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                {event.location && event.isCompleted && (
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <MapPin className="h-3 w-3" /> {event.location}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
