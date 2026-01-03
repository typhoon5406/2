import type { Card as CardType, Rarity } from '../types/card';
import './Card.css';

interface CardProps {
  card: CardType;
  isCollected: boolean;
  onToggleCollection: (cardId: string) => void;
}

const rarityColors: Record<Rarity, string> = {
  N: '#808080',
  R: '#4169E1',
  SR: '#9400D3',
  SSR: '#FFD700',
  UR: '#FF4500',
  LR: '#FF1493',
};

const rarityGlow: Record<Rarity, string> = {
  N: 'none',
  R: '0 0 10px rgba(65, 105, 225, 0.5)',
  SR: '0 0 15px rgba(148, 0, 211, 0.6)',
  SSR: '0 0 20px rgba(255, 215, 0, 0.7)',
  UR: '0 0 25px rgba(255, 69, 0, 0.8)',
  LR: '0 0 30px rgba(255, 20, 147, 0.9), 0 0 60px rgba(255, 20, 147, 0.5)',
};

export function Card({ card, isCollected, onToggleCollection }: CardProps) {
  return (
    <div
      className={`card ${isCollected ? 'collected' : ''}`}
      style={{
        borderColor: rarityColors[card.rarity],
        boxShadow: rarityGlow[card.rarity],
      }}
    >
      <div className="card-header" style={{ backgroundColor: rarityColors[card.rarity] }}>
        <span className="card-rarity">{card.rarity}</span>
        <span className="card-type">{card.type}</span>
      </div>

      <div className="card-image" style={{ backgroundColor: card.imageColor }}>
        <div className="card-image-placeholder">
          <span className="card-initial">{card.japaneseName[0]}</span>
        </div>
      </div>

      <div className="card-body">
        <h3 className="card-name">{card.japaneseName}</h3>
        <p className="card-name-en">{card.name}</p>

        <div className="card-stats">
          <div className="stat">
            <span className="stat-label">HP</span>
            <span className="stat-value">{card.hp.toLocaleString()}</span>
          </div>
          <div className="stat">
            <span className="stat-label">POWER</span>
            <span className="stat-value">{card.power.toLocaleString()}</span>
          </div>
        </div>

        <div className="card-attack">
          <span className="attack-label">必殺技</span>
          <span className="attack-name">{card.attack}</span>
        </div>

        <p className="card-description">{card.description}</p>
      </div>

      <button
        className={`collect-button ${isCollected ? 'remove' : 'add'}`}
        onClick={() => onToggleCollection(card.id)}
      >
        {isCollected ? 'コレクションから削除' : 'コレクションに追加'}
      </button>
    </div>
  );
}
