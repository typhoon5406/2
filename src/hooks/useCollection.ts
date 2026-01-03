import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'dragonball-card-collection';

export function useCollection() {
  const [collectedIds, setCollectedIds] = useState<Set<string>>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return new Set(JSON.parse(saved));
      } catch {
        return new Set();
      }
    }
    return new Set();
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...collectedIds]));
  }, [collectedIds]);

  const toggleCollection = useCallback((cardId: string) => {
    setCollectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(cardId)) {
        next.delete(cardId);
      } else {
        next.add(cardId);
      }
      return next;
    });
  }, []);

  const isCollected = useCallback(
    (cardId: string) => collectedIds.has(cardId),
    [collectedIds]
  );

  const collectionCount = collectedIds.size;

  return {
    collectedIds,
    toggleCollection,
    isCollected,
    collectionCount,
  };
}
