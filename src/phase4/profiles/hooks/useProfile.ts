import { useState, useEffect, useCallback } from 'react';
import { ProfessionalProfile, Skill, Experience, Certificate, PortfolioItem, SocialLinks } from '../types';
import { supabase } from '@/integrations/supabase/client';

const createEmptyProfile = (userId: string, email: string): ProfessionalProfile => ({
  id: crypto.randomUUID(),
  userId,
  fullName: '',
  email,
  skills: [],
  experiences: [],
  certificates: [],
  portfolio: [],
  reviews: [],
  socialLinks: {},
  isPublic: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

export const useProfile = (userId?: string) => {
  const [profile, setProfile] = useState<ProfessionalProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load profile from localStorage (can be replaced with Supabase later)
  const loadProfile = useCallback(async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      
      // Try to get user email from Supabase
      const { data: { user } } = await supabase.auth.getUser();
      const email = user?.email || '';
      
      // Get profile from Supabase profiles table for basic info
      const { data: supabaseProfile } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      // Load extended profile from localStorage
      const stored = localStorage.getItem(`professional_profile_${userId}`);
      
      if (stored) {
        const parsed = JSON.parse(stored);
        // Merge Supabase profile data
        setProfile({
          ...parsed,
          fullName: supabaseProfile?.full_name || parsed.fullName,
          email: supabaseProfile?.email || email || parsed.email,
          phone: supabaseProfile?.phone || parsed.phone,
          avatarUrl: supabaseProfile?.avatar_url || parsed.avatarUrl,
        });
      } else {
        // Create new profile with Supabase data
        const newProfile = createEmptyProfile(userId, email);
        if (supabaseProfile) {
          newProfile.fullName = supabaseProfile.full_name || '';
          newProfile.email = supabaseProfile.email || email;
          newProfile.phone = supabaseProfile.phone || '';
          newProfile.avatarUrl = supabaseProfile.avatar_url || '';
        }
        setProfile(newProfile);
      }
    } catch (err) {
      setError('Failed to load profile');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  // Save profile
  const saveProfile = async (updates: Partial<ProfessionalProfile>) => {
    if (!profile || !userId) return false;

    try {
      setSaving(true);
      const updatedProfile = {
        ...profile,
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      
      // Save to localStorage
      localStorage.setItem(`professional_profile_${userId}`, JSON.stringify(updatedProfile));
      
      // Also update Supabase profiles with basic info
      await supabase
        .from('profiles')
        .update({
          full_name: updatedProfile.fullName,
          phone: updatedProfile.phone,
          avatar_url: updatedProfile.avatarUrl,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', userId);

      setProfile(updatedProfile);
      return true;
    } catch (err) {
      setError('Failed to save profile');
      console.error(err);
      return false;
    } finally {
      setSaving(false);
    }
  };

  // Skills management
  const addSkill = (skill: Skill) => {
    if (!profile) return;
    if (profile.skills.find(s => s.id === skill.id)) return;
    saveProfile({ skills: [...profile.skills, skill] });
  };

  const removeSkill = (skillId: string) => {
    if (!profile) return;
    saveProfile({ skills: profile.skills.filter(s => s.id !== skillId) });
  };

  // Experience management
  const addExperience = (experience: Experience) => {
    if (!profile) return;
    saveProfile({ experiences: [...profile.experiences, experience] });
  };

  const updateExperience = (id: string, updates: Partial<Experience>) => {
    if (!profile) return;
    saveProfile({
      experiences: profile.experiences.map(e => e.id === id ? { ...e, ...updates } : e),
    });
  };

  const removeExperience = (id: string) => {
    if (!profile) return;
    saveProfile({ experiences: profile.experiences.filter(e => e.id !== id) });
  };

  // Certificate management
  const addCertificate = (certificate: Certificate) => {
    if (!profile) return;
    saveProfile({ certificates: [...profile.certificates, certificate] });
  };

  const removeCertificate = (id: string) => {
    if (!profile) return;
    saveProfile({ certificates: profile.certificates.filter(c => c.id !== id) });
  };

  // Portfolio management
  const addPortfolioItem = (item: PortfolioItem) => {
    if (!profile) return;
    saveProfile({ portfolio: [...profile.portfolio, item] });
  };

  const removePortfolioItem = (id: string) => {
    if (!profile) return;
    saveProfile({ portfolio: profile.portfolio.filter(p => p.id !== id) });
  };

  // Social links
  const updateSocialLinks = (links: SocialLinks) => {
    saveProfile({ socialLinks: { ...profile?.socialLinks, ...links } });
  };

  return {
    profile,
    loading,
    saving,
    error,
    saveProfile,
    addSkill,
    removeSkill,
    addExperience,
    updateExperience,
    removeExperience,
    addCertificate,
    removeCertificate,
    addPortfolioItem,
    removePortfolioItem,
    updateSocialLinks,
    reload: loadProfile,
  };
};
