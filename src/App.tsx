import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Filter } from './components/Filter';
import { CardGrid } from './components/CardGrid';
import { useCollection } from './hooks/useCollection';
import { allCards } from './data/cards';
import type { Rarity, Type } from './types/card';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState<'all' | 'collection'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRarity, setSelectedRarity] = useState<Rarity | 'all'>('all');
  const [selectedType, setSelectedType] = useState<Type | 'all'>('all');

  const { isCollected, toggleCollection, collectionCount } = useCollection();

  const filteredCards = useMemo(() => {
    let cards = allCards;

    if (activeTab === 'collection') {
      cards = cards.filter((card) => isCollected(card.id));
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      cards = cards.filter(
        (card) =>
          card.name.toLowerCase().includes(query) ||
          card.japaneseName.includes(query)
      );
    }

    if (selectedRarity !== 'all') {
      cards = cards.filter((card) => card.rarity === selectedRarity);
    }

    if (selectedType !== 'all') {
      cards = cards.filter((card) => card.type === selectedType);
    }

    return cards;
  }, [activeTab, searchQuery, selectedRarity, selectedType, isCollected]);

  return (
    <div className="app">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        collectionCount={collectionCount}
        totalCards={allCards.length}
      />

      <main className="main-content">
        <Filter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedRarity={selectedRarity}
          onRarityChange={setSelectedRarity}
          selectedType={selectedType}
          onTypeChange={setSelectedType}
        />

        <CardGrid
          cards={filteredCards}
          isCollected={isCollected}
          onToggleCollection={toggleCollection}
          emptyMessage={
            activeTab === 'collection'
              ? 'コレクションにカードがありません。カードを追加してください！'
              : '該当するカードが見つかりません'
          }
        />
      </main>
    </div>
  );
}

export default App;
