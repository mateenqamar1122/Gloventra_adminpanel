import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Address {
  id: string;
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface UserProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  avatarUrl: string;
  phone: string;
  addresses: Address[];
  defaultAddressId?: string;
}

interface UserContextType {
  profile: UserProfile | null;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  addAddress: (address: Omit<Address, 'id'>) => Promise<void>;
  updateAddress: (id: string, updates: Partial<Address>) => Promise<void>;
  deleteAddress: (id: string) => Promise<void>;
  setDefaultAddress: (id: string) => Promise<void>;
  getDefaultAddress: () => Address | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadAddressesFromDB = async (userId: string): Promise<Address[]> => {
    const { data, error } = await supabase
      .from('user_addresses')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching addresses:', error);
      return [];
    }

    return (data || []).map((addr: any) => ({
      id: addr.id,
      fullName: addr.full_name,
      addressLine1: addr.address_line1,
      addressLine2: addr.address_line2 || '',
      city: addr.city,
      state: addr.state,
      postalCode: addr.postal_code,
      country: addr.country,
      phone: addr.phone,
      isDefault: addr.is_default || false,
    }));
  };

  const loadProfile = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        // User not logged in - guest experience
        setProfile({
          id: 'guest',
          userId: 'guest',
          name: 'Guest User',
          email: '',
          avatarUrl: '',
          phone: '',
          addresses: [],
          defaultAddressId: undefined,
        });
        setLoading(false);
        return;
      }

      // Fetch profile from Supabase
      const { data: profileData, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) {
        console.error('Error fetching profile:', error);
      }

      // Load addresses from database
      const addresses = await loadAddressesFromDB(user.id);
      const defaultAddr = addresses.find(a => a.isDefault);

      setProfile({
        id: profileData?.id || user.id,
        userId: user.id,
        name: profileData?.full_name || user.user_metadata?.full_name || '',
        email: profileData?.email || user.email || '',
        avatarUrl: profileData?.avatar_url || '',
        phone: profileData?.phone || '',
        addresses,
        defaultAddressId: defaultAddr?.id,
      });
    } catch (error) {
      console.error('Failed to load user profile:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      loadProfile();
    });

    return () => subscription.unsubscribe();
  }, []);

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!profile) return;

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        // Update in Supabase
        const { error } = await supabase
          .from('profiles')
          .update({
            full_name: updates.name ?? profile.name,
            email: updates.email ?? profile.email,
            avatar_url: updates.avatarUrl ?? profile.avatarUrl,
            phone: updates.phone ?? profile.phone,
            updated_at: new Date().toISOString(),
          })
          .eq('user_id', user.id);

        if (error) {
          console.error('Error updating profile:', error);
          throw error;
        }
      }

      setProfile(prev => prev ? { ...prev, ...updates } : null);
    } catch (error) {
      console.error('Failed to update profile:', error);
      throw error;
    }
  };

  const addAddress = async (addressData: Omit<Address, 'id'>) => {
    if (!profile || profile.userId === 'guest') return;

    try {
      // If this is set as default, first unset other defaults
      if (addressData.isDefault) {
        await supabase
          .from('user_addresses')
          .update({ is_default: false })
          .eq('user_id', profile.userId);
      }

      // If this is the first address, make it default
      const isFirstAddress = profile.addresses.length === 0;
      const shouldBeDefault = addressData.isDefault || isFirstAddress;

      const { data, error } = await supabase
        .from('user_addresses')
        .insert({
          user_id: profile.userId,
          full_name: addressData.fullName,
          address_line1: addressData.addressLine1,
          address_line2: addressData.addressLine2 || null,
          city: addressData.city,
          state: addressData.state,
          postal_code: addressData.postalCode,
          country: addressData.country,
          phone: addressData.phone,
          is_default: shouldBeDefault,
        })
        .select()
        .single();

      if (error) {
        console.error('Error adding address:', error);
        throw error;
      }

      const newAddress: Address = {
        id: data.id,
        fullName: data.full_name,
        addressLine1: data.address_line1,
        addressLine2: data.address_line2 || '',
        city: data.city,
        state: data.state,
        postalCode: data.postal_code,
        country: data.country,
        phone: data.phone,
        isDefault: data.is_default,
      };

      const updatedAddresses = shouldBeDefault
        ? [...profile.addresses.map(a => ({ ...a, isDefault: false })), newAddress]
        : [...profile.addresses, newAddress];

      setProfile(prev => prev ? {
        ...prev,
        addresses: updatedAddresses,
        defaultAddressId: shouldBeDefault ? newAddress.id : prev.defaultAddressId,
      } : null);
    } catch (error) {
      console.error('Failed to add address:', error);
      throw error;
    }
  };

  const updateAddress = async (id: string, updates: Partial<Address>) => {
    if (!profile || profile.userId === 'guest') return;

    try {
      // If setting as default, unset other defaults first
      if (updates.isDefault) {
        await supabase
          .from('user_addresses')
          .update({ is_default: false })
          .eq('user_id', profile.userId)
          .neq('id', id);
      }

      const updateData: any = {};
      if (updates.fullName !== undefined) updateData.full_name = updates.fullName;
      if (updates.addressLine1 !== undefined) updateData.address_line1 = updates.addressLine1;
      if (updates.addressLine2 !== undefined) updateData.address_line2 = updates.addressLine2 || null;
      if (updates.city !== undefined) updateData.city = updates.city;
      if (updates.state !== undefined) updateData.state = updates.state;
      if (updates.postalCode !== undefined) updateData.postal_code = updates.postalCode;
      if (updates.country !== undefined) updateData.country = updates.country;
      if (updates.phone !== undefined) updateData.phone = updates.phone;
      if (updates.isDefault !== undefined) updateData.is_default = updates.isDefault;

      const { error } = await supabase
        .from('user_addresses')
        .update(updateData)
        .eq('id', id);

      if (error) {
        console.error('Error updating address:', error);
        throw error;
      }

      const updatedAddresses = profile.addresses.map(addr => {
        if (addr.id === id) {
          return { ...addr, ...updates };
        }
        if (updates.isDefault) {
          return { ...addr, isDefault: false };
        }
        return addr;
      });

      setProfile(prev => prev ? {
        ...prev,
        addresses: updatedAddresses,
        defaultAddressId: updates.isDefault ? id : prev.defaultAddressId,
      } : null);
    } catch (error) {
      console.error('Failed to update address:', error);
      throw error;
    }
  };

  const deleteAddress = async (id: string) => {
    if (!profile || profile.userId === 'guest') return;

    try {
      const addressToDelete = profile.addresses.find(a => a.id === id);
      
      const { error } = await supabase
        .from('user_addresses')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting address:', error);
        throw error;
      }

      let updatedAddresses = profile.addresses.filter(addr => addr.id !== id);
      let defaultAddressId = profile.defaultAddressId;

      // If we deleted the default, make the first remaining address default
      if (addressToDelete?.isDefault && updatedAddresses.length > 0) {
        const { error: updateError } = await supabase
          .from('user_addresses')
          .update({ is_default: true })
          .eq('id', updatedAddresses[0].id);

        if (!updateError) {
          updatedAddresses[0].isDefault = true;
          defaultAddressId = updatedAddresses[0].id;
        }
      } else if (addressToDelete?.isDefault) {
        defaultAddressId = undefined;
      }

      setProfile(prev => prev ? {
        ...prev,
        addresses: updatedAddresses,
        defaultAddressId,
      } : null);
    } catch (error) {
      console.error('Failed to delete address:', error);
      throw error;
    }
  };

  const setDefaultAddress = async (id: string) => {
    if (!profile || profile.userId === 'guest') return;

    try {
      // Unset all defaults
      await supabase
        .from('user_addresses')
        .update({ is_default: false })
        .eq('user_id', profile.userId);

      // Set new default
      const { error } = await supabase
        .from('user_addresses')
        .update({ is_default: true })
        .eq('id', id);

      if (error) {
        console.error('Error setting default address:', error);
        throw error;
      }

      const updatedAddresses = profile.addresses.map(addr => ({
        ...addr,
        isDefault: addr.id === id,
      }));

      setProfile(prev => prev ? {
        ...prev,
        addresses: updatedAddresses,
        defaultAddressId: id,
      } : null);
    } catch (error) {
      console.error('Failed to set default address:', error);
      throw error;
    }
  };

  const getDefaultAddress = (): Address | null => {
    if (!profile || !profile.defaultAddressId) return null;
    return profile.addresses.find(addr => addr.id === profile.defaultAddressId) || null;
  };

  return (
    <UserContext.Provider
      value={{
        profile,
        updateProfile,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        getDefaultAddress,
        loading,
        refreshProfile: loadProfile,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};
