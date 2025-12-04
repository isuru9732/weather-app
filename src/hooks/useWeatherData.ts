import { useQuery, useQueries } from '@tanstack/react-query';
import { weatherService, loadInitialCities } from '@/services/weatherApi';
import { WeatherData, GeocodingResult } from '@/types/weather';

// 5 minutes cache time as required
const CACHE_TIME = 5 * 60 * 1000; // 5 minutes in milliseconds

// Hook to get initial cities data
export const useInitialCities = () => {
  return useQuery({
    queryKey: ['initialCities'],
    queryFn: loadInitialCities,
    staleTime: CACHE_TIME,
    gcTime: CACHE_TIME,
  });
};

// Hook to get weather data for initial cities
export const useInitialWeatherData = (cityIds: string[]) => {
  return useQuery({
    queryKey: ['weatherGroup', cityIds],
    queryFn: () => weatherService.getWeatherByIds(cityIds),
    enabled: cityIds.length > 0,
    staleTime: CACHE_TIME,
    gcTime: CACHE_TIME,
  });
};

// Hook to get weather data for a single city
export const useWeatherByCity = (cityId: string) => {
  return useQuery({
    queryKey: ['weather', cityId],
    queryFn: () => weatherService.getWeatherById(cityId),
    enabled: !!cityId,
    staleTime: CACHE_TIME,
    gcTime: CACHE_TIME,
  });
};

// Hook to search cities with debouncing
export const useCitySearch = (query: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['citySearch', query],
    queryFn: () => weatherService.searchCities(query),
    enabled: enabled && query.length > 2,
    staleTime: 10 * 60 * 1000, // 10 minutes for search results
    gcTime: 10 * 60 * 1000,
  });
};

// Hook to get weather by coordinates
export const useWeatherByCoords = (lat: number, lon: number, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['weatherCoords', lat, lon],
    queryFn: () => weatherService.getWeatherByCoords(lat, lon),
    enabled: enabled && lat !== 0 && lon !== 0,
    staleTime: CACHE_TIME,
    gcTime: CACHE_TIME,
  });
};

// Hook to get weather data for multiple favorite cities
export const useFavoriteWeatherData = (favoriteCoords: Array<{lat: number, lon: number, name: string}>) => {
  return useQueries({
    queries: favoriteCoords.map((coord) => ({
      queryKey: ['weatherCoords', coord.lat, coord.lon],
      queryFn: () => weatherService.getWeatherByCoords(coord.lat, coord.lon),
      staleTime: CACHE_TIME,
      gcTime: CACHE_TIME,
    }))
  });
};