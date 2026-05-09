import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';
import { Gig } from '../types';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface GigCardProps {
  gig: Gig;
}

const GigCard: React.FC<GigCardProps> = ({ gig }) => {
  const startingPrice = Math.min(...gig.packages.map((p) => p.price));

  return (
    <Link to={`/freelance/gig/${gig.id}`}>
      <Card className="group overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={gig.images[0]}
            alt={gig.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <button
            className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.preventDefault();
              // TODO: Add to favorites
            }}
          >
            <Heart className="h-4 w-4 text-muted-foreground hover:text-destructive transition-colors" />
          </button>
        </div>

        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={gig.seller.avatar} alt={gig.seller.name} />
              <AvatarFallback>{gig.seller.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{gig.seller.name}</p>
              <p className="text-xs text-muted-foreground">{gig.seller.level}</p>
            </div>
          </div>

          <h3 className="font-medium text-sm leading-snug line-clamp-2 mb-3 group-hover:text-primary transition-colors">
            {gig.title}
          </h3>

          <div className="flex items-center gap-1 mb-3">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-sm">{gig.rating.toFixed(1)}</span>
            <span className="text-muted-foreground text-sm">({gig.reviewCount})</span>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-border/50">
            <span className="text-xs text-muted-foreground">Starting at</span>
            <span className="text-lg font-bold text-primary">${startingPrice}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default GigCard;
