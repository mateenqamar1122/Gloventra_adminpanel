import React from 'react';
import { Company } from '../types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building2, MapPin, Users, Globe, Calendar, ExternalLink } from 'lucide-react';

interface CompanyPreviewProps {
  company: Company;
}

export const CompanyPreview: React.FC<CompanyPreviewProps> = ({ company }) => {
  return (
    <Card className="sticky top-4">
      <CardHeader className="text-center pb-4">
        <div className="w-20 h-20 mx-auto rounded-2xl overflow-hidden bg-muted border mb-3">
          <img
            src={company.logo}
            alt={company.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(company.name)}&background=6366f1&color=fff&size=80`;
            }}
          />
        </div>
        <h3 className="font-semibold text-lg">{company.name}</h3>
        <Badge variant="secondary" className="w-fit mx-auto mt-1">
          {company.industry}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground text-center">{company.description}</p>

        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-3 text-sm">
            <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span>{company.location}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Users className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span>{company.size}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span>Founded {company.founded}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Globe className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline truncate"
            >
              {company.website.replace(/^https?:\/\//, '')}
            </a>
          </div>
        </div>

        <Button variant="outline" className="w-full mt-4" asChild>
          <a href={company.website} target="_blank" rel="noopener noreferrer">
            <Building2 className="w-4 h-4 mr-2" />
            View Company Profile
            <ExternalLink className="w-3 h-3 ml-2" />
          </a>
        </Button>
      </CardContent>
    </Card>
  );
};
