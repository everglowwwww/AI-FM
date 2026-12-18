import { useEffect, useState } from 'react';
import { library } from '../data/stations';
import type { Track } from '../types/music';

// Keep the original numeric favorites. New recordings may only have an Apple ID.
export const trackKey = (track: Track) =>
  track.neteaseSongId ?? 'itunes:' + new URL(track.storeUrl).searchParams.get('i');

const key = 'chill-fm.favorites.v1';

function readFavorites(): (number | string)[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (Array.isArray(saved)) {
      return library.map(({ track }) => trackKey(track)).filter(id => saved.includes(id));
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

  const toggle = (id: number | string) => {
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
