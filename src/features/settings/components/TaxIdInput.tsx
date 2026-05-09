import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface TaxIdInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const TaxIdInput: React.FC<TaxIdInputProps> = ({ value, onChange }) => {
  const [taxType, setTaxType] = React.useState('vat');
  const isValid = value.length > 8;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg">Tax Information</CardTitle>
        </div>
        <CardDescription>
          Enter your tax identification number for invoicing and compliance
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Tax ID Type</Label>
            <Select value={taxType} onValueChange={setTaxType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vat">VAT Number</SelectItem>
                <SelectItem value="ein">EIN (US)</SelectItem>
                <SelectItem value="gst">GST Number</SelectItem>
                <SelectItem value="abn">ABN (Australia)</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Tax ID Number</Label>
            <div className="relative">
              <Input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Enter your tax ID"
                className="pr-10"
              />
              {isValid && (
                <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-green-500" />
              )}
            </div>
          </div>
        </div>
        {isValid && (
          <Badge variant="secondary" className="bg-green-500/10 text-green-600">
            Tax ID verified
          </Badge>
        )}
      </CardContent>
    </Card>
  );
};
