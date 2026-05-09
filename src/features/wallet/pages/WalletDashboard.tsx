import { useState } from 'react';
import { Wallet, Plus, ArrowDownToLine, ArrowUpFromLine, History, Shield, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';

const mockTransactions = [
  { id: '1', type: 'deposit', amount: 500, status: 'completed', description: 'Added funds', date: '2024-12-28' },
  { id: '2', type: 'payment', amount: -99.99, status: 'completed', description: 'Course purchase', date: '2024-12-27' },
  { id: '3', type: 'earning', amount: 250, status: 'completed', description: 'Freelance project', date: '2024-12-26' },
  { id: '4', type: 'withdrawal', amount: -200, status: 'pending', description: 'Bank transfer', date: '2024-12-25' },
  { id: '5', type: 'refund', amount: 49.99, status: 'completed', description: 'Order refund', date: '2024-12-24' },
];

export const WalletDashboard = () => {
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [amount, setAmount] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const balance = { available: 499.99, pending: 200 };
  const kycLevel: 'basic' | 'verified' | 'pending' = 'basic';

  const filteredTransactions = mockTransactions.filter(t => {
    if (filterType !== 'all' && t.type !== filterType) return false;
    if (filterStatus !== 'all' && t.status !== filterStatus) return false;
    return true;
  });

  const handleAddFunds = () => {
    toast.success(`Adding $${amount} to wallet`);
    setShowAddFunds(false);
    setAmount('');
  };

  const handleWithdraw = () => {
    toast.success(`Withdrawal of $${amount} initiated`);
    setShowWithdraw(false);
    setAmount('');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <Wallet className="h-8 w-8" /> My Wallet
        </h1>

        {/* KYC Banner */}
        {kycLevel === 'basic' || kycLevel === 'pending' ? (
          <Card className="mb-6 border-amber-500/50 bg-amber-500/10">
            <CardContent className="flex items-center justify-between py-4">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-amber-500" />
                <div>
                  <p className="font-medium">Complete KYC verification</p>
                  <p className="text-sm text-muted-foreground">Unlock higher withdrawal limits</p>
                </div>
              </div>
              <Button variant="outline" size="sm">Verify Now</Button>
            </CardContent>
          </Card>
        ) : null}

        {/* Balance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Available Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">${balance.available.toFixed(2)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-amber-500">${balance.pending.toFixed(2)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 space-y-2">
              <Button className="w-full" onClick={() => setShowAddFunds(true)}>
                <Plus className="mr-2 h-4 w-4" /> Add Funds
              </Button>
              <Button variant="outline" className="w-full" onClick={() => setShowWithdraw(true)}>
                <ArrowUpFromLine className="mr-2 h-4 w-4" /> Withdraw
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Transaction History */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" /> Transaction History
              </CardTitle>
              <div className="flex gap-2">
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-32"><SelectValue placeholder="Type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="deposit">Deposits</SelectItem>
                    <SelectItem value="withdrawal">Withdrawals</SelectItem>
                    <SelectItem value="payment">Payments</SelectItem>
                    <SelectItem value="earning">Earnings</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-32"><SelectValue placeholder="Status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell>{t.date}</TableCell>
                    <TableCell>{t.description}</TableCell>
                    <TableCell className="capitalize">{t.type}</TableCell>
                    <TableCell>
                      <Badge variant={t.status === 'completed' ? 'default' : t.status === 'pending' ? 'secondary' : 'destructive'}>
                        {t.status}
                      </Badge>
                    </TableCell>
                    <TableCell className={`text-right font-medium ${t.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {t.amount > 0 ? '+' : ''}${Math.abs(t.amount).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Add Funds Modal */}
        <Dialog open={showAddFunds} onOpenChange={setShowAddFunds}>
          <DialogContent>
            <DialogHeader><DialogTitle>Add Funds to Wallet</DialogTitle></DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Amount</Label>
                <Input type="number" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
              </div>
              <div className="flex gap-2">
                {[50, 100, 250, 500].map((v) => (
                  <Button key={v} variant="outline" size="sm" onClick={() => setAmount(v.toString())}>${v}</Button>
                ))}
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowAddFunds(false)}>Cancel</Button>
              <Button onClick={handleAddFunds} disabled={!amount}>Add ${amount || '0'}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Withdraw Modal */}
        <Dialog open={showWithdraw} onOpenChange={setShowWithdraw}>
          <DialogContent>
            <DialogHeader><DialogTitle>Withdraw Funds</DialogTitle></DialogHeader>
            <div className="space-y-4 py-4">
              <p className="text-sm text-muted-foreground">Available: ${balance.available.toFixed(2)}</p>
              <div className="space-y-2">
                <Label>Amount</Label>
                <Input type="number" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} max={balance.available} />
              </div>
              <div className="space-y-2">
                <Label>Withdraw to</Label>
                <Select defaultValue="bank">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bank">Bank Account ••••4567</SelectItem>
                    <SelectItem value="paypal">PayPal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowWithdraw(false)}>Cancel</Button>
              <Button onClick={handleWithdraw} disabled={!amount || parseFloat(amount) > balance.available}>Withdraw</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};
