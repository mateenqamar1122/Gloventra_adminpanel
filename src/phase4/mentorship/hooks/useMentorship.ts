import { useState, useMemo, useCallback } from 'react';
import { Mentor, BookingSession, TimeSlot } from '../types';
import { mockMentors, generateTimeSlots } from '../data/mockMentors';

export function useMentors() {
  const [mentors] = useState<Mentor[]>(mockMentors);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300]);

  const allSkills = useMemo(() => {
    const skills = new Set<string>();
    mentors.forEach((m) => m.skills.forEach((s) => skills.add(s)));
    return Array.from(skills).sort();
  }, [mentors]);

  const filteredMentors = useMemo(() => {
    return mentors.filter((mentor) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matches =
          mentor.name.toLowerCase().includes(query) ||
          mentor.title.toLowerCase().includes(query) ||
          mentor.skills.some((s) => s.toLowerCase().includes(query));
        if (!matches) return false;
      }

      if (selectedSkills.length > 0) {
        const hasSkill = selectedSkills.some((skill) =>
          mentor.skills.includes(skill)
        );
        if (!hasSkill) return false;
      }

      if (mentor.hourlyRate < priceRange[0] || mentor.hourlyRate > priceRange[1]) {
        return false;
      }

      return true;
    });
  }, [mentors, searchQuery, selectedSkills, priceRange]);

  const getMentorById = useCallback(
    (id: string) => mentors.find((m) => m.id === id),
    [mentors]
  );

  return {
    mentors: filteredMentors,
    allMentors: mentors,
    allSkills,
    searchQuery,
    setSearchQuery,
    selectedSkills,
    setSelectedSkills,
    priceRange,
    setPriceRange,
    getMentorById,
  };
}

export function useBookings() {
  const [bookings, setBookings] = useState<BookingSession[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const getTimeSlotsForDate = useCallback((date: Date): TimeSlot[] => {
    return generateTimeSlots(date);
  }, []);

  const bookSession = useCallback(
    (mentor: Mentor, date: string, startTime: string, endTime: string, topic: string, notes: string) => {
      const newBooking: BookingSession = {
        id: Date.now().toString(),
        mentorId: mentor.id,
        mentor,
        date,
        startTime,
        endTime,
        topic,
        notes,
        status: 'upcoming',
        createdAt: new Date().toISOString(),
      };
      setBookings((prev) => [...prev, newBooking]);
      return newBooking;
    },
    []
  );

  const cancelBooking = useCallback((bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
      )
    );
  }, []);

  return {
    bookings,
    selectedDate,
    setSelectedDate,
    getTimeSlotsForDate,
    bookSession,
    cancelBooking,
  };
}
