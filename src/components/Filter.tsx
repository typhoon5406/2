import type { Rarity, Type } from '../types/card';
import './Filter.css';

interface FilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedRarity: Rarity | 'all';
  onRarityChange: (rarity: Rarity | 'all') => void;
  selectedType: Type | 'all';
  onTypeChange: (type: Type | 'all') => void;
}

const rarities: (Rarity | 'all')[] = ['all', 'N', 'R', 'SR', 'SSR', 'UR', 'LR'];
const types: (Type | 'all')[] = [
  'all',
  'サイヤ人',
  'ナメック星人',
  '地球人',
  '人造人間',
  '魔人',
  'フリーザ一族',
  '神',
];

export function Filter({
  searchQuery,
  onSearchChange,
  selectedRarity,
  onRarityChange,
  selectedType,
  onTypeChange,
}: FilterProps) {
  return (
    <div className="filter-container">
      <div className="filter-group">
        <label htmlFor="search">検索</label>
        <input
          id="search"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="カード名で検索..."
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="rarity">レアリティ</label>
        <select
          id="rarity"
          value={selectedRarity}
          onChange={(e) => onRarityChange(e.target.value as Rarity | 'all')}
          className="filter-select"
        >
          {rarities.map((r) => (
            <option key={r} value={r}>
              {r === 'all' ? 'すべて' : r}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="type">タイプ</label>
        <select
          id="type"
          value={selectedType}
          onChange={(e) => onTypeChange(e.target.value as Type | 'all')}
          className="filter-select"
        >
          {types.map((t) => (
            <option key={t} value={t}>
              {t === 'all' ? 'すべて' : t}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
