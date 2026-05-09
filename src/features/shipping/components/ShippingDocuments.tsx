import { FileText, Download, Eye, Printer, FileCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface Document {
  id: string;
  name: string;
  type: string;
  status: 'ready' | 'pending' | 'not_required';
  size?: string;
}

const mockDocuments: Document[] = [
  { id: '1', name: 'Shipping Label', type: 'PDF', status: 'ready', size: '45 KB' },
  { id: '2', name: 'Commercial Invoice', type: 'PDF', status: 'ready', size: '128 KB' },
  { id: '3', name: 'Packing List', type: 'PDF', status: 'ready', size: '32 KB' },
  { id: '4', name: 'Customs Declaration', type: 'PDF', status: 'pending' },
  { id: '5', name: 'Certificate of Origin', type: 'PDF', status: 'not_required' },
];

export const ShippingDocuments = () => {
  const handleDownload = (doc: Document) => {
    toast.success(`Downloading ${doc.name}...`);
  };

  const handleDownloadAll = () => {
    toast.success('Downloading all documents as ZIP...');
  };

  const handleView = (doc: Document) => {
    toast.info(`Opening ${doc.name}...`);
  };

  const handlePrint = (doc: Document) => {
    toast.success(`Printing ${doc.name}...`);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" /> Shipping Documents
          </CardTitle>
          <Button onClick={handleDownloadAll}>
            <Download className="h-4 w-4 mr-2" /> Download All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {mockDocuments.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileCheck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium">{doc.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {doc.type} {doc.size && `• ${doc.size}`}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    doc.status === 'ready'
                      ? 'default'
                      : doc.status === 'pending'
                      ? 'secondary'
                      : 'outline'
                  }
                >
                  {doc.status === 'ready' ? 'Ready' : doc.status === 'pending' ? 'Pending' : 'Not Required'}
                </Badge>
                {doc.status === 'ready' && (
                  <>
                    <Button variant="ghost" size="icon" onClick={() => handleView(doc)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handlePrint(doc)}>
                      <Printer className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDownload(doc)}>
                      <Download className="h-4 w-4" />
                    </Button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
