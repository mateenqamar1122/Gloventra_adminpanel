import { useEffect, useState } from 'react';
import { useSuperAdmin } from '@/context/SuperAdminContext';
import SuperAdminLayout from '@/components/admin/SuperAdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { 
  CheckCircle2, 
  XCircle, 
  Eye,
  Loader2,
  Clock,
  FileText
} from 'lucide-react';
import { toast } from 'sonner';
import { Textarea } from '@/components/ui/textarea';

const SuperAdminSellers = () => {
  const { sellerVerifications, fetchSellerVerifications, approveSeller, rejectSeller, loading } = useSuperAdmin();
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [selectedVerification, setSelectedVerification] = useState<any>(null);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [approvalNotes, setApprovalNotes] = useState('');

  useEffect(() => {
    fetchSellerVerifications(statusFilter === 'all' ? undefined : statusFilter);
  }, [statusFilter]);

  const filteredVerifications = sellerVerifications.filter(v => 
    statusFilter === 'all' || v.status === statusFilter
  );

  const handleApproveSeller = async (verificationId: string) => {
    try {
      await approveSeller(verificationId, approvalNotes);
      toast.success('Seller approved successfully');
      setApprovalNotes('');
    } catch (error) {
      toast.error('Failed to approve seller');
    }
  };

  const handleRejectSeller = async (verificationId: string) => {
    if (!rejectReason.trim()) {
      toast.error('Please provide a rejection reason');
      return;
    }

    try {
      await rejectSeller(verificationId, rejectReason);
      toast.success('Seller rejected successfully');
      setRejectDialogOpen(false);
      setRejectReason('');
    } catch (error) {
      toast.error('Failed to reject seller');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = {
    total: sellerVerifications.length,
    pending: sellerVerifications.filter(v => v.status === 'pending').length,
    approved: sellerVerifications.filter(v => v.status === 'approved').length,
    rejected: sellerVerifications.filter(v => v.status === 'rejected').length,
  };

  return (
    <SuperAdminLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">Seller Verification</h1>
          <p className="text-muted-foreground mt-2">
            Review and manage seller identity verification requests
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Total Applications</p>
                <p className="text-3xl font-bold">{stats.total}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-yellow-200">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-yellow-600 mb-1">Pending Review</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-green-200">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-green-600 mb-1">Approved</p>
                <p className="text-3xl font-bold text-green-600">{stats.approved}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-red-200">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-red-600 mb-1">Rejected</p>
                <p className="text-3xl font-bold text-red-600">{stats.rejected}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filter */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filter</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={statusFilter} onValueChange={(value) => 
              setStatusFilter(value as any)
            }>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Applications</SelectItem>
                <SelectItem value="pending">Pending Review</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Verifications Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Seller Applications</CardTitle>
                <CardDescription>
                  {filteredVerifications.length} application{filteredVerifications.length !== 1 ? 's' : ''} in this status
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : filteredVerifications.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No seller applications found
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Business Name</TableHead>
                      <TableHead>User ID</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead>Verified</TableHead>
                      <TableHead>Notes</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredVerifications.map((verification) => (
                      <TableRow key={verification.id}>
                        <TableCell className="font-medium">{verification.businessName}</TableCell>
                        <TableCell className="text-sm text-muted-foreground font-mono">
                          {verification.userId.substring(0, 8)}...
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(verification.status)}>
                            {verification.status.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(verification.submittedAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {verification.verifiedAt 
                            ? new Date(verification.verifiedAt).toLocaleDateString()
                            : '-'
                          }
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                          {verification.notes || '-'}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            {/* View Document */}
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button size="sm" variant="outline">
                                  <Eye className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>Document Preview</DialogTitle>
                                  <DialogDescription>
                                    {verification.businessName} - {verification.status}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed">
                                  <div className="text-center">
                                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                                    <p className="text-muted-foreground">Document URL:</p>
                                    <a 
                                      href={verification.documentUrl} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="text-primary hover:underline text-sm break-all"
                                    >
                                      {verification.documentUrl}
                                    </a>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>

                            {/* Approve */}
                            {verification.status === 'pending' && (
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button size="sm" variant="default" className="bg-green-600 hover:bg-green-700">
                                    <CheckCircle2 className="w-4 h-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Approve Seller</DialogTitle>
                                    <DialogDescription>
                                      {verification.businessName}
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <div>
                                      <label className="text-sm font-medium mb-2 block">
                                        Verification Notes (Optional)
                                      </label>
                                      <Textarea
                                        placeholder="Add notes about this verification..."
                                        value={approvalNotes}
                                        onChange={(e) => setApprovalNotes(e.target.value)}
                                        className="min-h-24"
                                      />
                                    </div>
                                    <div className="flex gap-2 justify-end">
                                      <Button variant="outline">Cancel</Button>
                                      <Button 
                                        onClick={() => handleApproveSeller(verification.id)}
                                        className="bg-green-600 hover:bg-green-700"
                                      >
                                        Approve Seller
                                      </Button>
                                    </div>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            )}

                            {/* Reject */}
                            {verification.status === 'pending' && (
                              <AlertDialog open={rejectDialogOpen && selectedVerification?.id === verification.id} onOpenChange={setRejectDialogOpen}>
                                <Button
                                  size="sm" 
                                  variant="destructive"
                                  onClick={() => {
                                    setSelectedVerification(verification);
                                    setRejectDialogOpen(true);
                                  }}
                                >
                                  <XCircle className="w-4 h-4" />
                                </Button>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Reject Seller?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Please provide a reason for rejection
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <Textarea
                                    placeholder="Reason for rejection..."
                                    value={rejectReason}
                                    onChange={(e) => setRejectReason(e.target.value)}
                                    className="min-h-20"
                                  />
                                  <div className="flex gap-2 justify-end">
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => handleRejectSeller(verification.id)}
                                      className="bg-red-600 hover:bg-red-700"
                                    >
                                      Reject
                                    </AlertDialogAction>
                                  </div>
                                </AlertDialogContent>
                              </AlertDialog>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </SuperAdminLayout>
  );
};

export default SuperAdminSellers;
