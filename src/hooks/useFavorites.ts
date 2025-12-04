import { FavoriteCity } from '@/types';
import { favoriteCitiesUtils } from '@/utils';
// Hook for using favorites with React state
import { useState, useEffect } from 'react';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<FavoriteCity[]>([]);

  useEffect(() => {
    setFavorites(favoriteCitiesUtils.getFavorites());
  }, []);

  const addFavorite = (city: Omit<FavoriteCity, 'addedAt'>) => {
    favoriteCitiesUtils.addFavorite(city);
    setFavorites(favoriteCitiesUtils.getFavorites());
  };

  const removeFavorite = (cityId: string) => {
    favoriteCitiesUtils.removeFavorite(cityId);
    setFavorites(favoriteCitiesUtils.getFavorites());
  };

  const isFavorite = (cityId: string): boolean => {
    return favoriteCitiesUtils.isFavorite(cityId);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  };
};