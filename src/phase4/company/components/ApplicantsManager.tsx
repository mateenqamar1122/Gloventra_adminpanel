import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Star, FileText, Mail, MoreHorizontal, Users } from 'lucide-react';
import { CompanyApplicant, JobPosting } from '../types';
import { formatDistanceToNow } from 'date-fns';

interface ApplicantsManagerProps {
  applicants: CompanyApplicant[];
  jobs: JobPosting[];
  selectedJobFilter: string;
  selectedStatusFilter: string;
  onJobFilterChange: (value: string) => void;
  onStatusFilterChange: (value: string) => void;
  onStatusUpdate: (applicantId: string, status: CompanyApplicant['status']) => void;
  onNotesUpdate: (applicantId: string, notes: string) => void;
}

const statusColors: Record<CompanyApplicant['status'], string> = {
  new: 'bg-gray-500/10 text-gray-500 border-gray-500/30',
  review: 'bg-blue-500/10 text-blue-500 border-blue-500/30',
  interview: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30',
  offer: 'bg-purple-500/10 text-purple-500 border-purple-500/30',
  hired: 'bg-green-500/10 text-green-500 border-green-500/30',
  rejected: 'bg-red-500/10 text-red-500 border-red-500/30'
};

const statuses: CompanyApplicant['status'][] = ['new', 'review', 'interview', 'offer', 'hired', 'rejected'];

export const ApplicantsManager: React.FC<ApplicantsManagerProps> = ({
  applicants,
  jobs,
  selectedJobFilter,
  selectedStatusFilter,
  onJobFilterChange,
  onStatusFilterChange,
  onStatusUpdate,
  onNotesUpdate
}) => {
  const [selectedApplicant, setSelectedApplicant] = useState<CompanyApplicant | null>(null);
  const [notes, setNotes] = useState('');

  const handleOpenDetails = (applicant: CompanyApplicant) => {
    setSelectedApplicant(applicant);
    setNotes(applicant.notes);
  };

  const handleSaveNotes = () => {
    if (selectedApplicant) {
      onNotesUpdate(selectedApplicant.id, notes);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <Users className="w-5 h-5" />
            Manage Applicants
          </CardTitle>
          <div className="flex items-center gap-3">
            <Select value={selectedJobFilter} onValueChange={onJobFilterChange}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by job" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Jobs</SelectItem>
                {jobs.map((job) => (
                  <SelectItem key={job.id} value={job.id}>
                    {job.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedStatusFilter} onValueChange={onStatusFilterChange}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {statuses.map((status) => (
                  <SelectItem key={status} value={status} className="capitalize">
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Applicant</TableHead>
              <TableHead>Position</TableHead>
              <TableHead>Applied</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applicants.map((applicant) => (
              <TableRow key={applicant.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={applicant.avatar} />
                      <AvatarFallback>{applicant.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">{applicant.name}</p>
                      <p className="text-sm text-muted-foreground">{applicant.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{applicant.jobTitle}</TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDistanceToNow(new Date(applicant.appliedAt), { addSuffix: true })}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= applicant.rating
                            ? 'text-yellow-500 fill-yellow-500'
                            : 'text-muted-foreground'
                        }`}
                      />
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <Select
                    value={applicant.status}
                    onValueChange={(value) => onStatusUpdate(applicant.id, value as CompanyApplicant['status'])}
                  >
                    <SelectTrigger className="w-32 h-8">
                      <Badge variant="outline" className={`${statusColors[applicant.status]} capitalize`}>
                        {applicant.status}
                      </Badge>
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status} className="capitalize">
                          <Badge variant="outline" className={`${statusColors[status]}`}>
                            {status}
                          </Badge>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="icon" asChild>
                      <a href={applicant.resume} target="_blank" rel="noopener noreferrer">
                        <FileText className="w-4 h-4" />
                      </a>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                      <a href={`mailto:${applicant.email}`}>
                        <Mail className="w-4 h-4" />
                      </a>
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={() => handleOpenDetails(applicant)}>
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-lg">
                        <DialogHeader>
                          <DialogTitle>Applicant Details</DialogTitle>
                        </DialogHeader>
                        {selectedApplicant && (
                          <div className="space-y-4">
                            <div className="flex items-center gap-4">
                              <Avatar className="h-16 w-16">
                                <AvatarImage src={selectedApplicant.avatar} />
                                <AvatarFallback>{selectedApplicant.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div>
                                <h3 className="text-lg font-semibold">{selectedApplicant.name}</h3>
                                <p className="text-muted-foreground">{selectedApplicant.email}</p>
                              </div>
                            </div>
                            <div>
                              <h4 className="font-medium mb-2">Cover Note</h4>
                              <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                                {selectedApplicant.coverNote}
                              </p>
                            </div>
                            <div>
                              <h4 className="font-medium mb-2">Internal Notes</h4>
                              <Textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Add notes about this applicant..."
                                rows={3}
                              />
                              <Button size="sm" className="mt-2" onClick={handleSaveNotes}>
                                Save Notes
                              </Button>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {applicants.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No applicants found matching your filters.
          </div>
        )}
      </CardContent>
    </Card>
  );
};
