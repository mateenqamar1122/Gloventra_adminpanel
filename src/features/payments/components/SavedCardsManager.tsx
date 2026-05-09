import { useState } from 'react';
import { Plus, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SavedCardItem } from './SavedCardItem';
import { AddCardModal } from './AddCardModal';
import { SavedCard } from '../types';
import { mockSavedCards } from '../data/mockPayments';
import { toast } from 'sonner';

export const SavedCardsManager = () => {
  const [cards, setCards] = useState<SavedCard[]>(mockSavedCards);
  const [showAddModal, setShowAddModal] = useState(false);

  const handleSetDefault = (cardId: string) => {
    setCards((prev) =>
      prev.map((card) => ({
        ...card,
        isDefault: card.id === cardId,
      }))
    );
    toast.success('Default card updated');
  };

  const handleDelete = (cardId: string) => {
    setCards((prev) => prev.filter((card) => card.id !== cardId));
    toast.success('Card removed');
  };

  const handleAddCard = (cardData: any) => {
    const newCard: SavedCard = {
      id: Date.now().toString(),
      last4: cardData.cardNumber.slice(-4),
      brand: 'visa',
      expiryMonth: cardData.expiryDate.split('/')[0],
      expiryYear: '20' + cardData.expiryDate.split('/')[1],
      isDefault: cardData.setAsDefault,
      cardholderName: cardData.cardholderName,
    };

    if (cardData.setAsDefault) {
      setCards((prev) =>
        prev.map((card) => ({ ...card, isDefault: false }))
      );
    }

    setCards((prev) => [...prev, newCard]);
    toast.success('Card added successfully');
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Saved Cards
        </CardTitle>
        <Button onClick={() => setShowAddModal(true)} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Card
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {cards.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <CreditCard className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No saved cards</p>
            <p className="text-sm">Add a card for faster checkout</p>
          </div>
        ) : (
          cards.map((card) => (
            <SavedCardItem
              key={card.id}
              card={card}
              onSetDefault={handleSetDefault}
              onDelete={handleDelete}
            />
          ))
        )}
      </CardContent>

      <AddCardModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddCard}
      />
    </Card>
  );
};
