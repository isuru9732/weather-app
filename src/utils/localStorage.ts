import { FavoriteCity } from "@/types";

const FAVORITES_KEY = 'weather-app-favorites';

export const favoriteCitiesUtils = {
  // Get all favorite cities from localStorage
  getFavorites: (): FavoriteCity[] => {
    if (typeof window === 'undefined') return [];

    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading favorites from localStorage:', error);
      return [];
    }
  },

  // Add a city to favorites
  addFavorite: (city: Omit<FavoriteCity, 'addedAt'>): void => {
    if (typeof window === 'undefined') return;

    try {
      const favorites = favoriteCitiesUtils.getFavorites();
      const newFavorite: FavoriteCity = {
        ...city,
        addedAt: new Date().toISOString()
      };

      // Check if city is already in favorites
      const exists = favorites.some(fav => fav.id === city.id);
      if (!exists) {
        const updatedFavorites = [...favorites, newFavorite];
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
      }
    } catch (error) {
      console.error('Error adding favorite to localStorage:', error);
    }
  },

  // Remove a city from favorites
  removeFavorite: (cityId: string): void => {
    if (typeof window === 'undefined') return;

    try {
      const favorites = favoriteCitiesUtils.getFavorites();
      const filteredFavorites = favorites.filter(fav => fav.id !== cityId);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(filteredFavorites));
    } catch (error) {
      console.error('Error removing favorite from localStorage:', error);
    }
  },

  // Check if a city is in favorites
  isFavorite: (cityId: string): boolean => {
    const favorites = favoriteCitiesUtils.getFavorites();
    return favorites.some(fav => fav.id === cityId);
  },

  // Clear all favorites
  clearFavorites: (): void => {
    if (typeof window === 'undefined') return;

    try {
      localStorage.removeItem(FAVORITES_KEY);
    } catch (error) {
      console.error('Error clearing favorites from localStorage:', error);
    }
  }
};