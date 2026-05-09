import { Award, ExternalLink, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Certificate } from '../types';

interface CertificateCardProps {
  certificate: Certificate;
}

export const CertificateCard = ({ certificate }: CertificateCardProps) => {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-accent/10 rounded-lg">
            <Award className="h-6 w-6 text-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground truncate">{certificate.name}</h4>
            <p className="text-sm text-primary">{certificate.issuer}</p>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <Calendar className="h-3 w-3 mr-1" />
              Issued {formatDate(certificate.issueDate)}
              {certificate.expiryDate && ` • Expires ${formatDate(certificate.expiryDate)}`}
            </div>
            {certificate.credentialId && (
              <p className="text-xs text-muted-foreground mt-1">
                ID: {certificate.credentialId}
              </p>
            )}
          </div>
          {certificate.credentialUrl && (
            <Button variant="ghost" size="sm" asChild>
              <a href={certificate.credentialUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
