import { useState } from 'react';
import { Plus, Trash2, FileText, Save } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';
import { CustomsItem } from '../types';

export const CustomsFormUI = () => {
  const [declarationType, setDeclarationType] = useState('commercial');
  const [items, setItems] = useState<CustomsItem[]>([
    { description: 'Electronics - Headphones', quantity: 2, value: 299.99, weight: '0.5 kg', countryOfOrigin: 'CN', hsCode: '8518.30' },
  ]);

  const addItem = () => {
    setItems([...items, { description: '', quantity: 1, value: 0, weight: '', countryOfOrigin: '', hsCode: '' }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof CustomsItem, value: string | number) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
  };

  const totalValue = items.reduce((sum, item) => sum + item.value * item.quantity, 0);

  const handleSave = () => {
    toast.success('Customs form saved successfully');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" /> Customs Declaration Form
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Declaration Type */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Declaration Type</Label>
            <Select value={declarationType} onValueChange={setDeclarationType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="commercial">Commercial Goods</SelectItem>
                <SelectItem value="gift">Gift</SelectItem>
                <SelectItem value="sample">Sample</SelectItem>
                <SelectItem value="documents">Documents</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Currency</Label>
            <Select defaultValue="USD">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD - US Dollar</SelectItem>
                <SelectItem value="EUR">EUR - Euro</SelectItem>
                <SelectItem value="GBP">GBP - British Pound</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Items Table */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Declared Items</Label>
            <Button variant="outline" size="sm" onClick={addItem}>
              <Plus className="h-4 w-4 mr-1" /> Add Item
            </Button>
          </div>
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Weight</TableHead>
                  <TableHead>Origin</TableHead>
                  <TableHead>HS Code</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item, idx) => (
                  <TableRow key={idx}>
                    <TableCell>
                      <Input
                        value={item.description}
                        onChange={(e) => updateItem(idx, 'description', e.target.value)}
                        placeholder="Item description"
                        className="min-w-[200px]"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateItem(idx, 'quantity', parseInt(e.target.value) || 0)}
                        className="w-16"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={item.value}
                        onChange={(e) => updateItem(idx, 'value', parseFloat(e.target.value) || 0)}
                        className="w-24"
                        step="0.01"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={item.weight}
                        onChange={(e) => updateItem(idx, 'weight', e.target.value)}
                        placeholder="e.g. 0.5 kg"
                        className="w-24"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={item.countryOfOrigin}
                        onChange={(e) => updateItem(idx, 'countryOfOrigin', e.target.value)}
                        placeholder="e.g. CN"
                        className="w-16"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        value={item.hsCode}
                        onChange={(e) => updateItem(idx, 'hsCode', e.target.value)}
                        placeholder="e.g. 8518.30"
                        className="w-24"
                      />
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => removeItem(idx)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Total and Submit */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div>
            <span className="text-muted-foreground">Total Declared Value: </span>
            <span className="text-xl font-bold">${totalValue.toFixed(2)}</span>
          </div>
          <Button onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" /> Save Customs Form
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
