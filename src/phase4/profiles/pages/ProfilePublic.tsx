import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Mail, Phone, Linkedin, Github, Twitter, Globe, Instagram, Camera, Edit } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { SkillBadge } from '../components/SkillBadge';
import { ExperienceTimeline } from '../components/ExperienceTimeline';
import { CertificateCard } from '../components/CertificateCard';
import { PortfolioGrid } from '../components/PortfolioGrid';
import { ReviewSection } from '../components/ReviewSection';
import { ProfileActionBar } from '../components/ProfileActionBar';
import { useProfile } from '../hooks/useProfile';
import { supabase } from '@/integrations/supabase/client';

export const ProfilePublic = () => {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const { profile, loading } = useProfile(userId);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setCurrentUserId(user?.id || null);
    };
    checkAuth();
  }, []);

  const isOwnProfile = currentUserId === userId;

  const socialIcons = {
    linkedin: Linkedin,
    github: Github,
    twitter: Twitter,
    website: Globe,
    instagram: Instagram,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Skeleton className="h-48 w-full" />
        <div className="container mx-auto px-4 -mt-16 relative z-10">
          <div className="flex flex-col md:flex-row gap-6">
            <Skeleton className="h-32 w-32 rounded-full" />
            <div className="flex-1 space-y-4">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-4 w-64" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Profile Not Found</h1>
          <p className="text-muted-foreground mb-4">This profile doesn't exist or is private.</p>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      {/* Banner */}
      <div className="h-48 md:h-64 relative overflow-hidden">
        {profile.bannerUrl ? (
          <img
            src={profile.bannerUrl}
            alt="Profile banner"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-hero" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-6 -mt-20 relative z-10">
          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Profile Header */}
            <Card className="overflow-visible">
              <CardContent className="pt-0">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 -mt-12 sm:-mt-16">
                  {/* Avatar */}
                  <Avatar className="h-24 w-24 sm:h-32 sm:w-32 border-4 border-card shadow-lg">
                    <AvatarImage src={profile.avatarUrl} />
                    <AvatarFallback className="text-3xl bg-primary text-primary-foreground">
                      {profile.fullName?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>

                  {/* Info */}
                  <div className="flex-1 pt-2 sm:pt-16">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                          {profile.fullName || 'Unnamed User'}
                        </h1>
                        {profile.title && (
                          <p className="text-lg text-primary font-medium">{profile.title}</p>
                        )}
                        <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                          {profile.location && (
                            <span className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {profile.location}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Mail className="h-4 w-4" />
                            {profile.email}
                          </span>
                          {profile.phone && (
                            <span className="flex items-center gap-1">
                              <Phone className="h-4 w-4" />
                              {profile.phone}
                            </span>
                          )}
                        </div>
                      </div>
                      {isOwnProfile && (
                        <Button variant="outline" onClick={() => navigate('/profile/edit')}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit Profile
                        </Button>
                      )}
                    </div>

                    {/* Social Links */}
                    {Object.entries(profile.socialLinks).some(([_, v]) => v) && (
                      <div className="flex gap-2 mt-4">
                        {Object.entries(profile.socialLinks).map(([key, url]) => {
                          if (!url) return null;
                          const Icon = socialIcons[key as keyof typeof socialIcons];
                          return (
                            <Button key={key} variant="ghost" size="icon" asChild>
                              <a href={url} target="_blank" rel="noopener noreferrer">
                                <Icon className="h-5 w-5" />
                              </a>
                            </Button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Bio */}
                {profile.bio && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <h3 className="font-semibold text-foreground mb-2">About</h3>
                    <p className="text-muted-foreground whitespace-pre-line">{profile.bio}</p>
                  </div>
                )}

                {/* Skills */}
                {profile.skills.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <h3 className="font-semibold text-foreground mb-3">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map(skill => (
                        <SkillBadge key={skill.id} skill={skill} size="md" />
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Tabbed Content */}
            <Tabs defaultValue="experience" className="w-full">
              <TabsList className="w-full justify-start bg-muted/50 overflow-x-auto">
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="certificates">Certificates</TabsTrigger>
                <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="experience" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Experience</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ExperienceTimeline experiences={profile.experiences} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="certificates" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Certificates & Credentials</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {profile.certificates.length === 0 ? (
                      <p className="text-muted-foreground text-center py-8">No certificates added yet.</p>
                    ) : (
                      <div className="grid gap-4 sm:grid-cols-2">
                        {profile.certificates.map(cert => (
                          <CertificateCard key={cert.id} certificate={cert} />
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="portfolio" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Portfolio</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <PortfolioGrid items={profile.portfolio} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Reviews</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ReviewSection reviews={profile.reviews} />
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar - Action Bar */}
          <div className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-24">
              <Card>
                <CardContent className="p-4">
                  <ProfileActionBar
                    email={profile.email}
                    resumeUrl={profile.resumeUrl}
                    fullName={profile.fullName}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Action Bar */}
      <div className="lg:hidden">
        <ProfileActionBar
          email={profile.email}
          resumeUrl={profile.resumeUrl}
          fullName={profile.fullName}
        />
      </div>
    </div>
  );
};

export default ProfilePublic;
