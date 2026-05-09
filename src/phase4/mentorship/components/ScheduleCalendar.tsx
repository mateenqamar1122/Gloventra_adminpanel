import React, { useState } from 'react';
import { TimeSlot } from '../types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ScheduleCalendarProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  timeSlots: TimeSlot[];
  selectedSlot: TimeSlot | null;
  onSlotSelect: (slot: TimeSlot) => void;
}

export const ScheduleCalendar: React.FC<ScheduleCalendarProps> = ({
  selectedDate,
  onDateChange,
  timeSlots,
  selectedSlot,
  onSlotSelect,
}) => {
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const today = new Date();
    const day = today.getDay();
    const diff = today.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(today.setDate(diff));
  });

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(currentWeekStart);
    date.setDate(date.getDate() + i);
    return date;
  });

  const goToPreviousWeek = () => {
    const newStart = new Date(currentWeekStart);
    newStart.setDate(newStart.getDate() - 7);
    setCurrentWeekStart(newStart);
  };

  const goToNextWeek = () => {
    const newStart = new Date(currentWeekStart);
    newStart.setDate(newStart.getDate() + 7);
    setCurrentWeekStart(newStart);
  };

  const formatDayName = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  const formatDayNumber = (date: Date) => {
    return date.getDate();
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    return date.toDateString() === selectedDate.toDateString();
  };

  const isPast = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const monthYear = currentWeekStart.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Schedule a Session
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={goToPreviousWeek}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm font-medium min-w-[140px] text-center">
              {monthYear}
            </span>
            <Button variant="outline" size="icon" onClick={goToNextWeek}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Week Days */}
        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((date) => (
            <button
              key={date.toISOString()}
              onClick={() => !isPast(date) && onDateChange(date)}
              disabled={isPast(date)}
              className={cn(
                'flex flex-col items-center p-2 rounded-lg transition-all',
                isPast(date) && 'opacity-40 cursor-not-allowed',
                isSelected(date) && 'bg-primary text-primary-foreground',
                !isSelected(date) && !isPast(date) && 'hover:bg-muted',
                isToday(date) && !isSelected(date) && 'ring-2 ring-primary ring-offset-2'
              )}
            >
              <span className="text-xs font-medium">{formatDayName(date)}</span>
              <span className="text-lg font-semibold">{formatDayNumber(date)}</span>
            </button>
          ))}
        </div>

        {/* Time Slots */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground">
            Available times for {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </h4>
          
          {timeSlots.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {timeSlots.map((slot) => (
                <Button
                  key={slot.id}
                  variant={selectedSlot?.id === slot.id ? 'default' : 'outline'}
                  size="sm"
                  disabled={slot.isBooked}
                  onClick={() => onSlotSelect(slot)}
                  className={cn(
                    'relative',
                    slot.isBooked && 'opacity-50 line-through'
                  )}
                >
                  {slot.startTime}
                  {slot.isBooked && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </Button>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">
              No available slots for this date
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
