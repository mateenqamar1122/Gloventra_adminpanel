import { useState, useEffect, useMemo, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface MentorFromDB {
  id: string;
  user_id: string;
  title: string | null;
  company: string | null;
  bio: string | null;
  skills: string[] | null;
  hourly_rate: number | null;
  currency: string | null;
  rating: number | null;
  review_count: number | null;
  sessions_completed: number | null;
  availability: string[] | null;
  languages: string[] | null;
  timezone: string | null;
  response_time: string | null;
  is_active: boolean | null;
  profile?: {
    full_name: string | null;
    avatar_url: string | null;
  };
}

export function useMentorsSupabase() {
  const [mentors, setMentors] = useState<MentorFromDB[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300]);

  useEffect(() => {
    fetchMentors();
  }, []);

  const fetchMentors = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('mentors')
        .select(`
          *,
          profile:profiles!mentors_user_id_fkey(full_name, avatar_url)
        `)
        .eq('is_active', true)
        .order('rating', { ascending: false });

      if (error) {
        // If the join fails, fetch without profile
        const { data: mentorsOnly, error: mentorsError } = await supabase
          .from('mentors')
          .select('*')
          .eq('is_active', true)
          .order('rating', { ascending: false });
        
        if (mentorsError) throw mentorsError;
        setMentors((mentorsOnly as MentorFromDB[]) || []);
      } else {
        setMentors((data as unknown as MentorFromDB[]) || []);
      }
    } catch (error: any) {
      toast.error('Failed to load mentors');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const allSkills = useMemo(() => {
    const skills = new Set<string>();
    mentors.forEach((m) => m.skills?.forEach((s) => skills.add(s)));
    return Array.from(skills).sort();
  }, [mentors]);

  const filteredMentors = useMemo(() => {
    return mentors.filter((mentor) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matches =
          mentor.profile?.full_name?.toLowerCase().includes(query) ||
          mentor.title?.toLowerCase().includes(query) ||
          mentor.skills?.some((s) => s.toLowerCase().includes(query));
        if (!matches) return false;
      }

      if (selectedSkills.length > 0) {
        const hasSkill = selectedSkills.some((skill) =>
          mentor.skills?.includes(skill)
        );
        if (!hasSkill) return false;
      }

      const rate = mentor.hourly_rate || 0;
      if (rate < priceRange[0] || rate > priceRange[1]) {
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
    loading,
    allSkills,
    searchQuery,
    setSearchQuery,
    selectedSkills,
    setSelectedSkills,
    priceRange,
    setPriceRange,
    getMentorById,
    refetch: fetchMentors,
  };
}

export function useBookingsSupabase() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('mentorship_sessions')
        .select(`
          *,
          mentor:mentors(*, profile:profiles!mentors_user_id_fkey(full_name, avatar_url))
        `)
        .eq('mentee_id', user.id)
        .order('scheduled_date', { ascending: true });

      if (error) throw error;
      setBookings(data || []);
    } catch (error: any) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const bookSession = async (
    mentorId: string,
    date: string,
    startTime: string,
    endTime: string,
    topic: string,
    notes: string
  ) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error('Please log in to book a session');
        return null;
      }

      const { data, error } = await supabase
        .from('mentorship_sessions')
        .insert({
          mentor_id: mentorId,
          mentee_id: user.id,
          scheduled_date: date,
          start_time: startTime,
          end_time: endTime,
          topic,
          notes,
          status: 'upcoming',
        })
        .select()
        .single();

      if (error) throw error;
      toast.success('Session booked successfully!');
      fetchBookings();
      return data;
    } catch (error: any) {
      toast.error('Failed to book session');
      console.error(error);
      return null;
    }
  };

  const cancelBooking = async (bookingId: string) => {
    try {
      const { error } = await supabase
        .from('mentorship_sessions')
        .update({ status: 'cancelled' })
        .eq('id', bookingId);

      if (error) throw error;
      toast.success('Session cancelled');
      fetchBookings();
    } catch (error: any) {
      toast.error('Failed to cancel session');
      console.error(error);
    }
  };

  return {
    bookings,
    loading,
    selectedDate,
    setSelectedDate,
    bookSession,
    cancelBooking,
    refetch: fetchBookings,
  };
}
