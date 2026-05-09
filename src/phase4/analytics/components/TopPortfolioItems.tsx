import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Image, MousePointer2, Eye } from 'lucide-react';
import { PortfolioItem } from '../types';

interface TopPortfolioItemsProps {
  items: PortfolioItem[];
}

export const TopPortfolioItems: React.FC<TopPortfolioItemsProps> = ({ items }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Image className="w-5 h-5 text-primary" />
          Top Portfolio Items
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {items.map((item, index) => (
            <div key={item.id} className="flex items-center gap-4">
              <div className="text-lg font-bold text-muted-foreground w-6">
                #{index + 1}
              </div>
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-16 h-12 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{item.title}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MousePointer2 className="w-3 h-3" />
                    {item.clicks} clicks
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {item.views} views
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
