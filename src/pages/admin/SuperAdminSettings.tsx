import { useEffect, useState } from 'react';
import { useSuperAdmin, FeatureKey } from '@/context/SuperAdminContext';
import SuperAdminLayout from '@/components/admin/SuperAdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Zap, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface FeatureToggle {
  key: FeatureKey;
  label: string;
  description: string;
  icon: any;
}

const features: FeatureToggle[] = [
  { key: 'marketplace', label: 'Marketplace', description: 'Enable/disable marketplace', icon: Zap },
  { key: 'courses', label: 'Courses', description: 'Enable/disable courses', icon: Zap },
  { key: 'ai_tools', label: 'AI Tools', description: 'Enable/disable AI tools', icon: Zap },
  { key: 'payments', label: 'Payments', description: 'Enable/disable payments', icon: Zap },
  { key: 'community', label: 'Community', description: 'Enable/disable community', icon: Zap },
  { key: 'jobs', label: 'Jobs', description: 'Enable/disable jobs board', icon: Zap },
  { key: 'mentorship', label: 'Mentorship', description: 'Enable/disable mentorship', icon: Zap },
  { key: 'analytics', label: 'Analytics', description: 'Enable/disable analytics', icon: Zap },
];

const SuperAdminSettings = () => {
  const { settings, toggleFeature, toggleMaintenanceMode, loading } = useSuperAdmin();
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [togglingFeature, setTogglingFeature] = useState<FeatureKey | null>(null);

  useEffect(() => {
    if (settings) {
      setMaintenanceMode(settings.maintenanceMode);
    }
  }, [settings]);

  const handleToggleFeature = async (featureKey: FeatureKey) => {
    setTogglingFeature(featureKey);
    try {
      const currentState = settings?.features[featureKey];
      await toggleFeature(featureKey, !currentState);
    } catch (error) {
      console.error('Error toggling feature:', error);
    } finally {
      setTogglingFeature(null);
    }
  };

  return (
    <SuperAdminLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">System Settings</h1>
          <p className="text-muted-foreground mt-2">Control global platform settings and features</p>
        </div>

        <Tabs defaultValue="features" className="space-y-6">
          <TabsList>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          </TabsList>

          <TabsContent value="features">
            <Card>
              <CardHeader>
                <CardTitle>Feature Management</CardTitle>
                <CardDescription>Enable or disable platform features globally</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  const isEnabled = settings?.features[feature.key];
                  const isToggling = togglingFeature === feature.key;

                  return (
                    <div key={feature.key} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3 flex-1">
                        <Icon className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-medium">{feature.label}</p>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={isEnabled ? "default" : "secondary"}>
                          {isEnabled ? 'Enabled' : 'Disabled'}
                        </Badge>
                        <Switch
                          checked={isEnabled}
                          onCheckedChange={() => handleToggleFeature(feature.key)}
                          disabled={isToggling || loading}
                        />
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="maintenance">
            <Card>
              <CardHeader>
                <CardTitle>Maintenance Mode</CardTitle>
                <CardDescription>Pause all user access to the platform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className={`p-4 border rounded-lg ${maintenanceMode ? 'bg-yellow-50' : 'bg-green-50'}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{maintenanceMode ? 'Maintenance Mode Enabled' : 'Maintenance Mode Disabled'}</p>
                      <p className="text-sm text-muted-foreground">Users will have limited access when enabled</p>
                    </div>
                    <Switch
                      checked={maintenanceMode}
                      onCheckedChange={() => {
                        setMaintenanceMode(!maintenanceMode);
                        toggleMaintenanceMode(!maintenanceMode);
                      }}
                      disabled={loading}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </SuperAdminLayout>
  );
};

export default SuperAdminSettings;

