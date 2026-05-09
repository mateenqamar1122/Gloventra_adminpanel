import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMentors, useBookings } from '../hooks/useMentorship';
import { ScheduleCalendar } from '../components/ScheduleCalendar';
import { BookingModal } from '../components/BookingModal';
import { TimeSlot } from '../types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowLeft,
  Star,
  MessageSquare,
  Clock,
  Globe,
  Building2,
  Calendar,
  CheckCircle2,
} from 'lucide-react';

const MentorProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getMentorById } = useMentors();
  const { selectedDate, setSelectedDate, getTimeSlotsForDate, bookSession } = useBookings();
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  const mentor = getMentorById(id || '');

  if (!mentor) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Mentor Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The mentor you're looking for doesn't exist.
          </p>
          <Button onClick={() => navigate('/mentors')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Mentors
          </Button>
        </div>
      </div>
    );
  }

  const timeSlots = getTimeSlotsForDate(selectedDate);

  const handleSlotSelect = (slot: TimeSlot) => {
    if (!slot.isBooked) {
      setSelectedSlot(slot);
    }
  };

  const handleBookingConfirm = (topic: string, notes: string) => {
    if (selectedSlot) {
      bookSession(
        mentor,
        selectedSlot.date,
        selectedSlot.startTime,
        selectedSlot.endTime,
        topic,
        notes
      );
      setSelectedSlot(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/5 to-background border-b">
        <div className="container mx-auto px-4 py-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/mentors')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Mentors
          </Button>

          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar */}
            <div className="relative">
              <img
                src={mentor.avatar}
                alt={mentor.name}
                className="w-32 h-32 rounded-2xl object-cover border-4 border-background shadow-lg"
              />
              <div className="absolute -bottom-2 -right-2 bg-emerald-500 w-6 h-6 rounded-full border-4 border-background" />
            </div>

            {/* Info */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-1">{mentor.name}</h1>
              <p className="text-lg text-muted-foreground mb-2">{mentor.title}</p>
              <div className="flex items-center gap-1 text-muted-foreground mb-4">
                <Building2 className="w-4 h-4" />
                <span>{mentor.company}</span>
              </div>

              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-medium">{mentor.rating}</span>
                  <span className="text-muted-foreground">({mentor.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MessageSquare className="w-4 h-4" />
                  <span>{mentor.sessionsCompleted} sessions</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Responds {mentor.responseTime}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Globe className="w-4 h-4" />
                  <span>{mentor.timezone}</span>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="text-center md:text-right">
              <div className="text-3xl font-bold text-primary">
                ${mentor.hourlyRate}
              </div>
              <p className="text-sm text-muted-foreground">per hour</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{mentor.bio}</p>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle>Expertise</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {mentor.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-sm py-1.5 px-3">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Languages & Availability */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    Languages
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {mentor.languages.map((lang) => (
                      <Badge key={lang} variant="outline">
                        {lang}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Availability
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {mentor.availability.map((day) => (
                      <Badge key={day} variant="secondary">
                        {day}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* What You'll Get */}
            <Card>
              <CardHeader>
                <CardTitle>What You'll Get</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    '1-on-1 video call',
                    'Personalized advice',
                    'Follow-up resources',
                    'Session recording',
                    'Action items summary',
                    'Unlimited messaging for 7 days',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Calendar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-4">
              <ScheduleCalendar
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}
                timeSlots={timeSlots}
                selectedSlot={selectedSlot}
                onSlotSelect={handleSlotSelect}
              />

              {selectedSlot && (
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => setShowBookingModal(true)}
                >
                  Book {selectedSlot.startTime} Session - ${mentor.hourlyRate}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {selectedSlot && (
        <BookingModal
          mentor={mentor}
          selectedSlot={selectedSlot}
          isOpen={showBookingModal}
          onClose={() => setShowBookingModal(false)}
          onConfirm={handleBookingConfirm}
        />
      )}
    </div>
  );
};

export default MentorProfile;
