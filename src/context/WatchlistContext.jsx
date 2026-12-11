import React, { createContext, useContext, useState, useEffect } from 'react';

const WatchlistContext = createContext({
  watchlist: [],
  watchlistCount: 0,
  toggleWatchlist: () => {},
  isSaved: () => false,
});

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem('patina_watchlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('patina_watchlist', JSON.stringify(watchlist));
    } catch (e) {
      console.warn('Could not save watchlist to localStorage', e);
    }
  }, [watchlist]);

  const toggleWatchlist = (productId) => {
    setWatchlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isSaved = (productId) => watchlist.includes(productId);

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        watchlistCount: watchlist.length,
        toggleWatchlist,
        isSaved,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  return useContext(WatchlistContext);
}
