import { useEffect, useState } from 'react';
import { useSuperAdmin, UserRole } from '@/context/SuperAdminContext';
import SuperAdminLayout from '@/components/admin/SuperAdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  Shield, 
  Lock,
  Loader2,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'sonner';
import { Textarea } from '@/components/ui/textarea';

interface UserFilters {
  search: string;
  role: UserRole | 'all';
  suspended: 'all' | 'suspended' | 'active';
}

const SuperAdminUsers = () => {
  const { users, fetchUsers, approveUser, suspendUser, deleteUser, resetUserPassword, loading, error } = useSuperAdmin();
  const [hasInitialized, setHasInitialized] = useState(false);
  const [filters, setFilters] = useState<UserFilters>({
    search: '',
    role: 'all',
    suspended: 'all'
  });
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [suspendDialogOpen, setSuspendDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [suspensionReason, setSuspensionReason] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('buyer');
  const [resettingPassword, setResettingPassword] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (hasInitialized) return; // Prevent multiple calls

      const appliedFilters = {
        role: filters.role === 'all' ? undefined : filters.role,
        suspended: filters.suspended === 'all' ? undefined : filters.suspended === 'suspended'
      };

      await fetchUsers(appliedFilters);
      setHasInitialized(true);
    };

    loadData();
  }, []); // Empty dependency array - load only once

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.email.toLowerCase().includes(filters.search.toLowerCase()) ||
                         user.name.toLowerCase().includes(filters.search.toLowerCase());
    const matchesRole = filters.role === 'all' || user.role === filters.role;
    const matchesSuspension = filters.suspended === 'all' ||
                             (filters.suspended === 'suspended' && user.isSuspended) ||
                             (filters.suspended === 'active' && !user.isSuspended);
    
    return matchesSearch && matchesRole && matchesSuspension;
  });

  const handleApproveUser = async (userId: string, role: UserRole) => {
    try {
      await approveUser(userId, role);
      toast.success('User approved successfully');
      setApproveDialogOpen(false);
    } catch (error) {
      toast.error('Failed to approve user');
    }
  };

  const handleSuspendUser = async (userId: string) => {
    if (!suspensionReason.trim()) {
      toast.error('Please provide a suspension reason');
      return;
    }
    
    try {
      await suspendUser(userId, suspensionReason);
      toast.success('User suspended successfully');
      setSuspendDialogOpen(false);
      setSuspensionReason('');
    } catch (error) {
      toast.error('Failed to suspend user');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    try {
      await deleteUser(userId);
      toast.success('User deleted successfully');
      setDeleteDialogOpen(false);
    } catch (error) {
      toast.error('Failed to delete user');
    }
  };

  const handleResetPassword = async (userId: string) => {
    setResettingPassword(true);
    try {
      const result = await resetUserPassword(userId);
      toast.success(`Password reset. Temporary password: ${result.newPassword}`);
    } catch (error) {
      toast.error('Failed to reset password');
    } finally {
      setResettingPassword(false);
    }
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'super_admin':
        return 'bg-red-100 text-red-800';
      case 'admin':
        return 'bg-purple-100 text-purple-800';
      case 'seller':
        return 'bg-blue-100 text-blue-800';
      case 'teacher':
        return 'bg-green-100 text-green-800';
      case 'buyer':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <SuperAdminLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground">User Management</h1>
          <p className="text-muted-foreground mt-2">
            Manage user accounts, roles, and permissions across the platform
          </p>
        </div>

        {/* Error Message */}
        {error && !loading && (
          <Card className="mb-6 border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-red-900">
                <AlertTriangle className="w-5 h-5" />
                <p>{error}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Loading Skeleton */}
        {loading && !users.length ? (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-12 bg-gray-200 rounded animate-pulse"></div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <>
            {/* Filters and Search */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by email or name..."
                      className="pl-10"
                      value={filters.search}
                      onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    />
                  </div>

                  {/* Role Filter */}
                  <Select value={filters.role} onValueChange={(value) =>
                    setFilters({ ...filters, role: value as UserRole | 'all' })
                  }>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="super_admin">Super Admin</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="seller">Seller</SelectItem>
                      <SelectItem value="teacher">Teacher</SelectItem>
                      <SelectItem value="buyer">Buyer</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* Status Filter */}
                  <Select value={filters.suspended} onValueChange={(value) =>
                    setFilters({ ...filters, suspended: value as any })
                  }>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Users Table */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Users</CardTitle>
                    <CardDescription>
                      {filteredUsers.length} user{filteredUsers.length !== 1 ? 's' : ''} found
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {filteredUsers.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    {users.length === 0 ? 'No users in the system' : 'No users found matching your filters'}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Role</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Verified</TableHead>
                          <TableHead>Created</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredUsers.map((user) => (
                          <TableRow key={user.id}>
                            <TableCell className="font-medium">{user.name}</TableCell>
                            <TableCell className="text-sm text-muted-foreground">{user.email}</TableCell>
                            <TableCell>
                              <Badge className={getRoleColor(user.role)}>
                                {user.role.replace('_', ' ').toUpperCase()}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {user.isSuspended ? (
                                <Badge variant="destructive" className="gap-1">
                                  <AlertTriangle className="w-3 h-3" />
                                  Suspended
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="gap-1">
                                  <CheckCircle2 className="w-3 h-3" />
                                  Active
                                </Badge>
                              )}
                            </TableCell>
                            <TableCell>
                              {user.isVerified ? (
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                              ) : (
                                <AlertTriangle className="w-4 h-4 text-yellow-600" />
                              )}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {new Date(user.createdAt).toLocaleDateString()}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                {/* Approve Dialog */}
                                {!user.isVerified && (
                                  <Dialog open={approveDialogOpen && selectedUser?.id === user.id} onOpenChange={setApproveDialogOpen}>
                                    <DialogTrigger asChild>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => setSelectedUser(user)}
                                      >
                                        <CheckCircle2 className="w-4 h-4" />
                                      </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                      <DialogHeader>
                                        <DialogTitle>Approve User</DialogTitle>
                                        <DialogDescription>
                                          Select the role for this user
                                        </DialogDescription>
                                      </DialogHeader>
                                      <div className="space-y-4">
                                        <Select value={selectedRole} onValueChange={(value) => setSelectedRole(value as UserRole)}>
                                          <SelectTrigger>
                                            <SelectValue />
                                          </SelectTrigger>
                                          <SelectContent>
                                            <SelectItem value="buyer">Buyer</SelectItem>
                                            <SelectItem value="seller">Seller</SelectItem>
                                            <SelectItem value="teacher">Teacher</SelectItem>
                                            <SelectItem value="admin">Admin</SelectItem>
                                          </SelectContent>
                                        </Select>
                                        <div className="flex gap-2 justify-end">
                                          <Button variant="outline" onClick={() => setApproveDialogOpen(false)}>
                                            Cancel
                                          </Button>
                                          <Button onClick={() => handleApproveUser(user.id, selectedRole)}>
                                            Approve
                                          </Button>
                                        </div>
                                      </div>
                                    </DialogContent>
                                  </Dialog>
                                )}

                                {/* Suspend Button */}
                                {!user.isSuspended && (
                                  <AlertDialog open={suspendDialogOpen && selectedUser?.id === user.id} onOpenChange={setSuspendDialogOpen}>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => {
                                        setSelectedUser(user);
                                        setSuspendDialogOpen(true);
                                      }}
                                    >
                                      <Lock className="w-4 h-4" />
                                    </Button>
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle>Suspend User?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                          Please provide a reason for suspension
                                        </AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <Textarea
                                        placeholder="Reason for suspension..."
                                        value={suspensionReason}
                                        onChange={(e) => setSuspensionReason(e.target.value)}
                                        className="min-h-20"
                                      />
                                      <div className="flex gap-2 justify-end">
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction
                                          onClick={() => handleSuspendUser(user.id)}
                                          className="bg-red-600 hover:bg-red-700"
                                        >
                                          Suspend
                                        </AlertDialogAction>
                                      </div>
                                    </AlertDialogContent>
                                  </AlertDialog>
                                )}

                                {/* Reset Password Button */}
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleResetPassword(user.id)}
                                  disabled={resettingPassword}
                                >
                                  {resettingPassword ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                  ) : (
                                    <Shield className="w-4 h-4" />
                                  )}
                                </Button>

                                {/* Delete Button */}
                                <AlertDialog open={deleteDialogOpen && selectedUser?.id === user.id} onOpenChange={setDeleteDialogOpen}>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => {
                                      setSelectedUser(user);
                                      setDeleteDialogOpen(true);
                                    }}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Delete User?</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete the user account.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <div className="flex gap-2 justify-end">
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction
                                        onClick={() => handleDeleteUser(user.id)}
                                        className="bg-red-600 hover:bg-red-700"
                                      >
                                        Delete
                                      </AlertDialogAction>
                                    </div>
                                  </AlertDialogContent>
                                </AlertDialog>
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
          </>
        )}
      </div>
    </SuperAdminLayout>
  );
};

export default SuperAdminUsers;