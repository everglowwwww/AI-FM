import { useEffect, useState } from 'react';
import { TRACKS } from '../data/musicLibrary';

const key = 'chill-fm.favorites.v1';

function readFavorites(): number[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (Array.isArray(saved)) {
      return TRACKS.map(track => track.neteaseSongId).filter(id => saved.includes(id));
    }
  } catch {
    // Private browsing or invalid data. The session can still use favorites.
  }
  return [];
}

export function useFavorites() {
  const [favorites, setFavorites] = useState(readFavorites);
  const [sessionOnly, setSessionOnly] = useState(false);

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === key || event.key === null) setFavorites(readFavorites());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const toggle = (id: number) => {
    const next = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
    setFavorites(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setSessionOnly(false);
    } catch {
      setSessionOnly(true);
    }
  };

  return { favorites, toggle, sessionOnly };
}
