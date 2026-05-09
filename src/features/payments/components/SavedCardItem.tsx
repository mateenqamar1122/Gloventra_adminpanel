import { MoreVertical, Trash2, Star, StarOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { CardBrandIcon } from './CardBrandIcon';
import { SavedCard } from '../types';

interface SavedCardItemProps {
  card: SavedCard;
  onSetDefault: (cardId: string) => void;
  onDelete: (cardId: string) => void;
  onSelect?: (card: SavedCard) => void;
  selected?: boolean;
}

export const SavedCardItem = ({
  card,
  onSetDefault,
  onDelete,
  onSelect,
  selected,
}: SavedCardItemProps) => {
  return (
    <div
      className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
        selected
          ? 'border-primary bg-primary/5'
          : 'border-border bg-card hover:border-primary/50'
      } ${onSelect ? 'cursor-pointer' : ''}`}
      onClick={() => onSelect?.(card)}
    >
      <div className="flex items-center gap-4">
        <CardBrandIcon brand={card.brand} />
        <div>
          <div className="flex items-center gap-2">
            <span className="font-medium text-foreground">
              •••• •••• •••• {card.last4}
            </span>
            {card.isDefault && (
              <Badge variant="secondary" className="text-xs">
                Default
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Expires {card.expiryMonth}/{card.expiryYear}
          </p>
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
          <Button variant="ghost" size="icon">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => onSetDefault(card.id)}>
            {card.isDefault ? (
              <>
                <StarOff className="mr-2 h-4 w-4" />
                Remove as default
              </>
            ) : (
              <>
                <Star className="mr-2 h-4 w-4" />
                Set as default
              </>
            )}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => onDelete(card.id)}
            className="text-destructive"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete card
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
