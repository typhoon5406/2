import type { Card as CardType } from '../types/card';
import { Card } from './Card';
import './CardGrid.css';

interface CardGridProps {
  cards: CardType[];
  isCollected: (cardId: string) => boolean;
  onToggleCollection: (cardId: string) => void;
  emptyMessage?: string;
}

export function CardGrid({
  cards,
  isCollected,
  onToggleCollection,
  emptyMessage = 'カードがありません',
}: CardGridProps) {
  if (cards.length === 0) {
    return (
      <div className="card-grid-empty">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="card-grid">
      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          isCollected={isCollected(card.id)}
          onToggleCollection={onToggleCollection}
        />
      ))}
    </div>
  );
}
