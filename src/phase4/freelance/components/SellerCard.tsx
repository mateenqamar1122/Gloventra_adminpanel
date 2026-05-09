import React from 'react';
import { Star, Clock, Calendar, MessageCircle } from 'lucide-react';
import { GigSeller } from '../types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface SellerCardProps {
  seller: GigSeller;
}

const SellerCard: React.FC<SellerCardProps> = ({ seller }) => {
  return (
    <div className="border border-border rounded-xl p-6 bg-card">
      <div className="flex items-start gap-4 mb-5">
        <Avatar className="h-16 w-16">
          <AvatarImage src={seller.avatar} alt={seller.name} />
          <AvatarFallback className="text-xl">{seller.name[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h3 className="font-semibold text-lg">{seller.name}</h3>
          <Badge variant="secondary" className="mt-1">{seller.level}</Badge>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-5 text-sm">
        <div className="flex items-center gap-2">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span className="font-medium">{seller.rating}</span>
          <span className="text-muted-foreground">({seller.reviewCount})</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>{seller.responseTime} avg.</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground col-span-2">
          <Calendar className="h-4 w-4" />
          <span>Member since {seller.memberSince}</span>
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-5 line-clamp-3">
        {seller.bio}
      </p>

      <Button variant="outline" className="w-full">
        <MessageCircle className="h-4 w-4 mr-2" />
        Contact Seller
      </Button>
    </div>
  );
};

export default SellerCard;
