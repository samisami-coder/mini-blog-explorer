import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("favoris");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  useEffect(() => {
    localStorage.setItem("favoris", JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = (id) =>
    favorites.some((post) => post.id === id);

  const toggleFavorite = (post) => {
    setFavorites((previousFavorites) =>
      previousFavorites.some((item) => item.id === post.id)
        ? previousFavorites.filter((item) => item.id !== post.id)
        : [...previousFavorites, post]
    );
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}