import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApplicationsSupabase } from '../hooks/useJobsSupabase';
import { useResumes } from '../hooks/useJobs';
import { ApplicationsTable } from '../components/ApplicationsTable';
import { CVManager } from '../components/CVManager';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Briefcase,
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  MessageSquare,
  TrendingUp,
  ArrowRight,
  Loader2,
} from 'lucide-react';

const ApplicantDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { applications, loading, getApplicationStats } = useApplicationsSupabase();
  const { resumes, addResume, deleteResume, setDefaultResume } = useResumes();

  const stats = getApplicationStats();

  const statCards = [
    {
      title: 'Total Applications',
      value: stats.total,
      icon: Briefcase,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Submitted',
      value: stats.submitted,
      icon: Clock,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Interviews',
      value: stats.interview,
      icon: MessageSquare,
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
    },
    {
      title: 'Hired',
      value: stats.hired,
      icon: CheckCircle2,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/5 to-background border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Applicant Dashboard</h1>
              <p className="text-muted-foreground">
                Track your job applications and manage your resumes
              </p>
            </div>
            <Button onClick={() => navigate('/jobs')} size="lg">
              Browse Jobs
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="applications" className="space-y-6">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="applications" className="gap-2">
              <Briefcase className="w-4 h-4" />
              Applications
            </TabsTrigger>
            <TabsTrigger value="resumes" className="gap-2">
              <FileText className="w-4 h-4" />
              CV Manager
            </TabsTrigger>
          </TabsList>

          <TabsContent value="applications" className="space-y-6">
            {/* Application Stats Summary */}
            {applications.length > 0 && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Application Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-6">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-blue-500" />
                      <span className="text-sm text-muted-foreground">
                        {stats.submitted} Submitted
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-purple-500" />
                      <span className="text-sm text-muted-foreground">
                        {stats.reviewing} Under Review
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-amber-500" />
                      <span className="text-sm text-muted-foreground">
                        {stats.interview} Interviews
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <span className="text-sm text-muted-foreground">
                        {stats.rejected} Rejected
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-emerald-500" />
                      <span className="text-sm text-muted-foreground">
                        {stats.hired} Hired
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Applications Table */}
            <Card>
              <CardHeader>
                <CardTitle>My Applications</CardTitle>
                <CardDescription>
                  View and track all your job applications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ApplicationsTable
                  applications={applications}
                  onViewJob={(jobId) => {
                    if (jobId) {
                      navigate(`/jobs/${jobId}`);
                    } else {
                      navigate('/jobs');
                    }
                  }}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resumes">
            <CVManager
              resumes={resumes}
              onUpload={addResume}
              onDelete={deleteResume}
              onSetDefault={setDefaultResume}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ApplicantDashboard;
