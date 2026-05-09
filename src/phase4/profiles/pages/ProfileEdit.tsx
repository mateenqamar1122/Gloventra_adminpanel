import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Save, Plus, Trash2, User, Briefcase, Award, Image, FileText, Link2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { SkillsManager } from '../components/SkillsManager';
import { PortfolioUploadModal } from '../components/PortfolioUploadModal';
import { ResumeUploader } from '../components/ResumeUploader';
import { PortfolioGrid } from '../components/PortfolioGrid';
import { CertificateCard } from '../components/CertificateCard';
import { ExperienceTimeline } from '../components/ExperienceTimeline';
import { useProfile } from '../hooks/useProfile';
import { Experience, Certificate, PortfolioItem } from '../types';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';

export const ProfileEdit = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setUserId(user.id);
      setIsLoading(false);
    };
    checkAuth();
  }, [navigate]);

  if (isLoading || !userId) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-10 w-48 mb-6" />
        <div className="grid gap-6">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  return <ProfileEditForm userId={userId} />;
};

const ProfileEditForm = ({ userId }: { userId: string }) => {
  const navigate = useNavigate();
  const {
    profile,
    loading,
    saving,
    saveProfile,
    addSkill,
    removeSkill,
    addExperience,
    removeExperience,
    addCertificate,
    removeCertificate,
    addPortfolioItem,
    removePortfolioItem,
    updateSocialLinks,
  } = useProfile(userId);

  // Form states
  const [fullName, setFullName] = useState('');
  const [title, setTitle] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [bannerUrl, setBannerUrl] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  // Social links
  const [linkedin, setLinkedin] = useState('');
  const [github, setGithub] = useState('');
  const [twitter, setTwitter] = useState('');
  const [website, setWebsite] = useState('');
  const [instagram, setInstagram] = useState('');

  // Modals
  const [showExperienceModal, setShowExperienceModal] = useState(false);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [showPortfolioModal, setShowPortfolioModal] = useState(false);

  // Form validation
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName || '');
      setTitle(profile.title || '');
      setBio(profile.bio || '');
      setLocation(profile.location || '');
      setPhone(profile.phone || '');
      setEmail(profile.email || '');
      setAvatarUrl(profile.avatarUrl || '');
      setBannerUrl(profile.bannerUrl || '');
      setIsPublic(profile.isPublic);
      setLinkedin(profile.socialLinks.linkedin || '');
      setGithub(profile.socialLinks.github || '');
      setTwitter(profile.socialLinks.twitter || '');
      setWebsite(profile.socialLinks.website || '');
      setInstagram(profile.socialLinks.instagram || '');
    }
  }, [profile]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }
    if (phone && !/^[+]?[\d\s-()]+$/.test(phone)) {
      newErrors.phone = 'Invalid phone format';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      toast({ title: 'Validation Error', description: 'Please fix the errors below', variant: 'destructive' });
      return;
    }

    const success = await saveProfile({
      fullName: fullName.trim(),
      title: title.trim(),
      bio: bio.trim(),
      location: location.trim(),
      phone: phone.trim(),
      email: email.trim(),
      avatarUrl,
      bannerUrl,
      isPublic,
      socialLinks: {
        linkedin: linkedin.trim(),
        github: github.trim(),
        twitter: twitter.trim(),
        website: website.trim(),
        instagram: instagram.trim(),
      },
    });

    if (success) {
      toast({ title: 'Success', description: 'Profile saved successfully!' });
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setAvatarUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setBannerUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-10 w-48 mb-6" />
        <div className="grid gap-6">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Edit Profile</h1>
          <p className="text-muted-foreground">Update your professional profile</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate(`/profile/${userId}`)}>
            View Profile
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            <Save className="h-4 w-4 mr-2" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="personal" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 gap-1 bg-muted/50 p-1">
          <TabsTrigger value="personal" className="gap-2">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Personal</span>
          </TabsTrigger>
          <TabsTrigger value="skills" className="gap-2">
            <Briefcase className="h-4 w-4" />
            <span className="hidden sm:inline">Skills</span>
          </TabsTrigger>
          <TabsTrigger value="experience" className="gap-2">
            <Briefcase className="h-4 w-4" />
            <span className="hidden sm:inline">Experience</span>
          </TabsTrigger>
          <TabsTrigger value="certificates" className="gap-2">
            <Award className="h-4 w-4" />
            <span className="hidden sm:inline">Certificates</span>
          </TabsTrigger>
          <TabsTrigger value="portfolio" className="gap-2">
            <Image className="h-4 w-4" />
            <span className="hidden sm:inline">Portfolio</span>
          </TabsTrigger>
          <TabsTrigger value="resume" className="gap-2">
            <FileText className="h-4 w-4" />
            <span className="hidden sm:inline">Resume</span>
          </TabsTrigger>
        </TabsList>

        {/* Personal Info Tab */}
        <TabsContent value="personal">
          <div className="grid gap-6">
            {/* Banner & Avatar */}
            <Card>
              <CardHeader>
                <CardTitle>Profile Images</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Banner */}
                <div>
                  <Label>Banner Image</Label>
                  <div className="relative mt-2 h-32 rounded-lg overflow-hidden border border-input">
                    {bannerUrl ? (
                      <img src={bannerUrl} alt="Banner" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-gradient-hero" />
                    )}
                    <label className="absolute inset-0 flex items-center justify-center bg-foreground/40 opacity-0 hover:opacity-100 cursor-pointer transition-opacity">
                      <Camera className="h-8 w-8 text-primary-foreground" />
                      <input type="file" accept="image/*" className="hidden" onChange={handleBannerChange} />
                    </label>
                  </div>
                </div>

                {/* Avatar */}
                <div>
                  <Label>Profile Photo</Label>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="relative">
                      <Avatar className="h-24 w-24">
                        <AvatarImage src={avatarUrl} />
                        <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                          {fullName?.charAt(0) || 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <label className="absolute inset-0 flex items-center justify-center bg-foreground/40 rounded-full opacity-0 hover:opacity-100 cursor-pointer transition-opacity">
                        <Camera className="h-6 w-6 text-primary-foreground" />
                        <input type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                      </label>
                    </div>
                    <p className="text-sm text-muted-foreground">Click to upload a profile photo</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={errors.fullName ? 'border-destructive' : ''}
                    />
                    {errors.fullName && <p className="text-sm text-destructive mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <Label htmlFor="title">Professional Title</Label>
                    <Input
                      id="title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g., Senior Software Engineer"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={errors.email ? 'border-destructive' : ''}
                    />
                    {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className={errors.phone ? 'border-destructive' : ''}
                    />
                    {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., San Francisco, CA"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell us about yourself..."
                    rows={4}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <Label>Public Profile</Label>
                    <p className="text-sm text-muted-foreground">Allow others to view your profile</p>
                  </div>
                  <Switch checked={isPublic} onCheckedChange={setIsPublic} />
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Link2 className="h-5 w-5" />
                  Social Links
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="linkedin">LinkedIn</Label>
                    <Input
                      id="linkedin"
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                      placeholder="https://linkedin.com/in/..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="github">GitHub</Label>
                    <Input
                      id="github"
                      value={github}
                      onChange={(e) => setGithub(e.target.value)}
                      placeholder="https://github.com/..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="twitter">Twitter</Label>
                    <Input
                      id="twitter"
                      value={twitter}
                      onChange={(e) => setTwitter(e.target.value)}
                      placeholder="https://twitter.com/..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="instagram">Instagram</Label>
                    <Input
                      id="instagram"
                      value={instagram}
                      onChange={(e) => setInstagram(e.target.value)}
                      placeholder="https://instagram.com/..."
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Skills Tab */}
        <TabsContent value="skills">
          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
              <CardDescription>Add skills that represent your expertise</CardDescription>
            </CardHeader>
            <CardContent>
              <SkillsManager
                selectedSkills={profile?.skills || []}
                onAdd={addSkill}
                onRemove={removeSkill}
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Experience Tab */}
        <TabsContent value="experience">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Experience</CardTitle>
                <CardDescription>Your work history</CardDescription>
              </div>
              <Button onClick={() => setShowExperienceModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Experience
              </Button>
            </CardHeader>
            <CardContent>
              <ExperienceTimeline experiences={profile?.experiences || []} />
              {profile?.experiences && profile.experiences.length > 0 && (
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-2">Click to remove:</p>
                  <div className="flex flex-wrap gap-2">
                    {profile.experiences.map(exp => (
                      <Button
                        key={exp.id}
                        variant="outline"
                        size="sm"
                        onClick={() => removeExperience(exp.id)}
                        className="text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-3 w-3 mr-1" />
                        {exp.title} at {exp.company}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Certificates Tab */}
        <TabsContent value="certificates">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Certificates</CardTitle>
                <CardDescription>Your certifications and credentials</CardDescription>
              </div>
              <Button onClick={() => setShowCertificateModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Certificate
              </Button>
            </CardHeader>
            <CardContent>
              {profile?.certificates && profile.certificates.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {profile.certificates.map(cert => (
                    <div key={cert.id} className="relative group">
                      <CertificateCard certificate={cert} />
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => removeCertificate(cert.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">No certificates added yet.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Portfolio Tab */}
        <TabsContent value="portfolio">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Portfolio</CardTitle>
                <CardDescription>Showcase your work</CardDescription>
              </div>
              <Button onClick={() => setShowPortfolioModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </CardHeader>
            <CardContent>
              <PortfolioGrid items={profile?.portfolio || []} />
              {profile?.portfolio && profile.portfolio.length > 0 && (
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-2">Click to remove:</p>
                  <div className="flex flex-wrap gap-2">
                    {profile.portfolio.map(item => (
                      <Button
                        key={item.id}
                        variant="outline"
                        size="sm"
                        onClick={() => removePortfolioItem(item.id)}
                        className="text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-3 w-3 mr-1" />
                        {item.title}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Resume Tab */}
        <TabsContent value="resume">
          <Card>
            <CardHeader>
              <CardTitle>Resume</CardTitle>
              <CardDescription>Upload your resume for visitors to download</CardDescription>
            </CardHeader>
            <CardContent>
              <ResumeUploader
                currentResumeUrl={profile?.resumeUrl}
                onUpload={(url) => saveProfile({ resumeUrl: url })}
                onRemove={() => saveProfile({ resumeUrl: undefined })}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Experience Modal */}
      <ExperienceModal
        open={showExperienceModal}
        onOpenChange={setShowExperienceModal}
        onSave={addExperience}
      />

      {/* Certificate Modal */}
      <CertificateModal
        open={showCertificateModal}
        onOpenChange={setShowCertificateModal}
        onSave={addCertificate}
      />

      {/* Portfolio Modal */}
      <PortfolioUploadModal
        open={showPortfolioModal}
        onOpenChange={setShowPortfolioModal}
        onSave={addPortfolioItem}
      />
    </div>
  );
};

// Experience Modal Component
const ExperienceModal = ({
  open,
  onOpenChange,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (exp: Experience) => void;
}) => {
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [current, setCurrent] = useState(false);
  const [description, setDescription] = useState('');

  const handleSave = () => {
    if (!title.trim() || !company.trim() || !startDate) {
      toast({ title: 'Error', description: 'Please fill required fields', variant: 'destructive' });
      return;
    }

    onSave({
      id: crypto.randomUUID(),
      title: title.trim(),
      company: company.trim(),
      location: location.trim(),
      startDate,
      endDate: current ? undefined : endDate,
      current,
      description: description.trim(),
    });

    // Reset form
    setTitle('');
    setCompany('');
    setLocation('');
    setStartDate('');
    setEndDate('');
    setCurrent(false);
    setDescription('');
    onOpenChange(false);
    toast({ title: 'Success', description: 'Experience added!' });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add Experience</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Job Title *</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Software Engineer" />
          </div>
          <div>
            <Label>Company *</Label>
            <Input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g., Google" />
          </div>
          <div>
            <Label>Location</Label>
            <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g., San Francisco, CA" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Start Date *</Label>
              <Input type="month" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div>
              <Label>End Date</Label>
              <Input type="month" value={endDate} onChange={(e) => setEndDate(e.target.value)} disabled={current} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Switch checked={current} onCheckedChange={setCurrent} />
            <Label>I currently work here</Label>
          </div>
          <div>
            <Label>Description</Label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe your responsibilities..." rows={3} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSave}>Add Experience</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Certificate Modal Component
const CertificateModal = ({
  open,
  onOpenChange,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (cert: Certificate) => void;
}) => {
  const [name, setName] = useState('');
  const [issuer, setIssuer] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [credentialId, setCredentialId] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');

  const handleSave = () => {
    if (!name.trim() || !issuer.trim() || !issueDate) {
      toast({ title: 'Error', description: 'Please fill required fields', variant: 'destructive' });
      return;
    }

    onSave({
      id: crypto.randomUUID(),
      name: name.trim(),
      issuer: issuer.trim(),
      issueDate,
      expiryDate: expiryDate || undefined,
      credentialId: credentialId.trim() || undefined,
      credentialUrl: credentialUrl.trim() || undefined,
    });

    // Reset form
    setName('');
    setIssuer('');
    setIssueDate('');
    setExpiryDate('');
    setCredentialId('');
    setCredentialUrl('');
    onOpenChange(false);
    toast({ title: 'Success', description: 'Certificate added!' });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add Certificate</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Certificate Name *</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., AWS Solutions Architect" />
          </div>
          <div>
            <Label>Issuing Organization *</Label>
            <Input value={issuer} onChange={(e) => setIssuer(e.target.value)} placeholder="e.g., Amazon Web Services" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Issue Date *</Label>
              <Input type="month" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
            </div>
            <div>
              <Label>Expiry Date</Label>
              <Input type="month" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} />
            </div>
          </div>
          <div>
            <Label>Credential ID</Label>
            <Input value={credentialId} onChange={(e) => setCredentialId(e.target.value)} placeholder="e.g., ABC123XYZ" />
          </div>
          <div>
            <Label>Credential URL</Label>
            <Input value={credentialUrl} onChange={(e) => setCredentialUrl(e.target.value)} placeholder="https://..." />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSave}>Add Certificate</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProfileEdit;
