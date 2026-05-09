import React, { useState } from 'react';
import { CurrencySelector } from '../components/CurrencySelector';
import { TaxIdInput } from '../components/TaxIdInput';
import { BillingProfilesManager } from '../components/BillingProfilesManager';
import { ExportDataButton } from '../components/ExportDataButton';
import { BillingProfile } from '../types';
import { toast } from 'sonner';

const mockProfiles: BillingProfile[] = [
  {
    id: '1',
    name: 'Headquarters',
    companyName: 'Acme Corporation',
    taxId: 'US123456789',
    address: '123 Business Ave',
    city: 'New York',
    country: 'USA',
    postalCode: '10001',
    email: 'billing@acme.com',
    isDefault: true,
  },
  {
    id: '2',
    name: 'EU Office',
    companyName: 'Acme Europe GmbH',
    taxId: 'DE987654321',
    address: '456 Commerce Str.',
    city: 'Berlin',
    country: 'Germany',
    postalCode: '10115',
    email: 'eu-billing@acme.com',
    isDefault: false,
  },
];

const GlobalSettingsPage: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [taxId, setTaxId] = useState('US123456789');
  const [profiles, setProfiles] = useState<BillingProfile[]>(mockProfiles);

  const handleAddProfile = (profile: Omit<BillingProfile, 'id'>) => {
    const newProfile = { ...profile, id: Date.now().toString() };
    setProfiles([...profiles, newProfile]);
    toast.success('Billing profile added');
  };

  const handleEditProfile = (profile: BillingProfile) => {
    setProfiles(profiles.map((p) => (p.id === profile.id ? profile : p)));
    toast.success('Billing profile updated');
  };

  const handleDeleteProfile = (id: string) => {
    setProfiles(profiles.filter((p) => p.id !== id));
    toast.success('Billing profile deleted');
  };

  const handleSetDefault = (id: string) => {
    setProfiles(
      profiles.map((p) => ({
        ...p,
        isDefault: p.id === id,
      }))
    );
    toast.success('Default billing profile updated');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Global Settings</h1>
          <p className="text-muted-foreground">
            Manage your account preferences, billing, and financial settings
          </p>
        </div>

        {/* Settings Grid */}
        <div className="grid gap-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CurrencySelector value={currency} onChange={setCurrency} />
            <TaxIdInput value={taxId} onChange={setTaxId} />
          </div>

          <BillingProfilesManager
            profiles={profiles}
            onAdd={handleAddProfile}
            onEdit={handleEditProfile}
            onDelete={handleDeleteProfile}
            onSetDefault={handleSetDefault}
          />

          <ExportDataButton />
        </div>
      </div>
    </div>
  );
};

export default GlobalSettingsPage;
