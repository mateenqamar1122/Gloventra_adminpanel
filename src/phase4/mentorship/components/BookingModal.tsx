import React, { useState } from 'react';
import { Mentor, TimeSlot } from '../types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Calendar, Clock, DollarSign, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface BookingModalProps {
  mentor: Mentor;
  selectedSlot: TimeSlot;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (topic: string, notes: string) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  mentor,
  selectedSlot,
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!topic.trim()) {
      toast.error('Please enter a session topic');
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    onConfirm(topic, notes);
    toast.success('Session booked successfully!');
    setIsSubmitting(false);
    setTopic('');
    setNotes('');
    onClose();
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Book Session with {mentor.name}</DialogTitle>
          <DialogDescription>
            Complete your booking details below
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Session Details */}
          <div className="bg-muted/50 rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={mentor.avatar}
                alt={mentor.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-medium">{mentor.name}</p>
                <p className="text-sm text-muted-foreground">{mentor.title}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span>{formatDate(selectedSlot.date)}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span>{selectedSlot.startTime} - {selectedSlot.endTime}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm pt-2 border-t">
              <DollarSign className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">${mentor.hourlyRate} {mentor.currency}</span>
              <span className="text-muted-foreground">for 1 hour</span>
            </div>
          </div>

          {/* Topic */}
          <div className="space-y-2">
            <Label htmlFor="topic">Session Topic *</Label>
            <Input
              id="topic"
              placeholder="What would you like to discuss?"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes (optional)</Label>
            <Textarea
              id="notes"
              placeholder="Any background information or specific questions..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="min-h-[100px] resize-none"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Booking...
              </>
            ) : (
              <>Confirm Booking - ${mentor.hourlyRate}</>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
