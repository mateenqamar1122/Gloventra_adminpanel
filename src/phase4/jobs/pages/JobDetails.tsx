import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useJobs, useApplications, useResumes } from '../hooks/useJobs';
import { CompanyPreview } from '../components/CompanyPreview';
import { ApplyModal } from '../components/ApplyModal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft,
  Bookmark,
  Share2,
  MapPin,
  Clock,
  Users,
  DollarSign,
  Briefcase,
  Calendar,
  CheckCircle2,
  Gift,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const JobDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getJobById, isBookmarked, toggleBookmark } = useJobs();
  const { hasApplied, applyToJob } = useApplications();
  const { resumes } = useResumes();
  const [showApplyModal, setShowApplyModal] = useState(false);

  const job = getJobById(id || '');

  if (!job) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Job Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The job you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate('/jobs')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Jobs
          </Button>
        </div>
      </div>
    );
  }

  const formatSalary = () => {
    const { min, max, currency, period } = job.salary;
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    });

    if (period === 'hourly') {
      return `${formatter.format(min)} - ${formatter.format(max)}/hr`;
    }
    if (period === 'monthly') {
      return `${formatter.format(min)} - ${formatter.format(max)}/mo`;
    }
    return `${formatter.format(min)} - ${formatter.format(max)}/yr`;
  };

  const daysUntilDeadline = () => {
    const deadline = new Date(job.deadline);
    const now = new Date();
    const diff = Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return 'Expired';
    if (diff === 0) return 'Today';
    if (diff === 1) return '1 day left';
    return `${diff} days left`;
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: job.title,
        text: `Check out this job at ${job.company.name}`,
        url: window.location.href,
      });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  const handleApply = (coverNote: string, resumeUrl: string, resumeName: string) => {
    applyToJob(job, coverNote, resumeUrl, resumeName);
  };

  const alreadyApplied = hasApplied(job.id);
  const bookmarked = isBookmarked(job.id);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/5 to-background border-b">
        <div className="container mx-auto px-4 py-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/jobs')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Jobs
          </Button>

          <div className="flex flex-col md:flex-row md:items-start gap-6">
            {/* Company Logo */}
            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-background border flex-shrink-0 shadow-sm">
              <img
                src={job.company.logo}
                alt={job.company.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company.name)}&background=6366f1&color=fff&size=80`;
                }}
              />
            </div>

            {/* Job Title & Meta */}
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold mb-2">{job.title}</h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground">
                <span className="font-medium text-foreground">{job.company.name}</span>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  Posted {new Date(job.postedAt).toLocaleDateString()}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                <Badge variant="secondary" className="capitalize">
                  {job.type.replace('-', ' ')}
                </Badge>
                <Badge variant="secondary" className="capitalize">
                  {job.experience} level
                </Badge>
                {job.remote && (
                  <Badge className="bg-sky-500/10 text-sky-600 border-sky-500/20">
                    Remote
                  </Badge>
                )}
                {job.tags.slice(0, 5).map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 flex-shrink-0">
              <Button
                variant="outline"
                size="icon"
                onClick={() => toggleBookmark(job.id)}
              >
                <Bookmark
                  className={cn(
                    'w-5 h-5',
                    bookmarked ? 'fill-primary text-primary' : ''
                  )}
                />
              </Button>
              <Button variant="outline" size="icon" onClick={handleShare}>
                <Share2 className="w-5 h-5" />
              </Button>
              <Button
                size="lg"
                disabled={alreadyApplied}
                onClick={() => setShowApplyModal(true)}
                className="px-8"
              >
                {alreadyApplied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Applied
                  </>
                ) : (
                  'Apply Now'
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Job Details */}
          <main className="flex-1 min-w-0 space-y-6">
            {/* Quick Info Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-xs">Salary</span>
                  </div>
                  <p className="font-semibold text-primary">{formatSalary()}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Briefcase className="w-4 h-4" />
                    <span className="text-xs">Experience</span>
                  </div>
                  <p className="font-semibold capitalize">{job.experience} Level</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Users className="w-4 h-4" />
                    <span className="text-xs">Applicants</span>
                  </div>
                  <p className="font-semibold">{job.applicants} applied</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Calendar className="w-4 h-4" />
                    <span className="text-xs">Deadline</span>
                  </div>
                  <p className="font-semibold">{daysUntilDeadline()}</p>
                </CardContent>
              </Card>
            </div>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About This Role</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{job.description}</p>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {job.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="w-5 h-5" />
                  Benefits & Perks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {job.benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-3 rounded-lg bg-muted/50"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span className="text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </main>

          {/* Right Column - Company Sidebar */}
          <aside className="w-full lg:w-80 flex-shrink-0">
            <CompanyPreview company={job.company} />
          </aside>
        </div>
      </div>

      {/* Apply Modal */}
      <ApplyModal
        job={job}
        resumes={resumes}
        isOpen={showApplyModal}
        onClose={() => setShowApplyModal(false)}
        onSubmit={handleApply}
      />
    </div>
  );
};

export default JobDetails;
