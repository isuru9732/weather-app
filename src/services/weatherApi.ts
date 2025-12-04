import axios from 'axios';
import { WeatherGroupResponse, GeocodingResult, CitiesData } from '@/types';

const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_OPENWEATHER_API_BASE_URL;

const weatherApi = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    units: 'metric'
  }
});

export const weatherService = {
  // Get weather data for multiple cities by ID (individual calls instead of group API)
  getWeatherByIds: async (cityIds: string[]): Promise<WeatherGroupResponse> => {
    const weatherPromises = cityIds.map(async (cityId: string) => {
      try {
        const response = await weatherApi.get('/weather', {
          params: { id: cityId }
        });
        return response.data;
      } catch (error) {
        console.warn(`Failed to fetch weather for city ${cityId}:`, error);
        return null;
      }
    });

    const results = await Promise.allSettled(weatherPromises);
    const validWeatherData = results
      .filter((result): result is PromiseFulfilledResult<any> =>
        result.status === 'fulfilled' && result.value !== null
      )
      .map(result => result.value);

    return {
      cnt: validWeatherData.length,
      list: validWeatherData
    };
  },

  // Get weather data for a single city by ID
  getWeatherById: async (cityId: string) => {
    const response = await weatherApi.get(`/weather`, {
      params: { id: cityId }
    });
    return response.data;
  },

  // Search cities using local cities.json file
  searchCities: async (query: string): Promise<GeocodingResult[]> => {
    if (query.length < 2) {
      return [];
    }

    try {
      // Load cities.json data
      const citiesData = await loadInitialCities();
      const normalizedQuery = query.toLowerCase().trim();

      // Filter cities that match the search query
      const matchingCities = citiesData.List.filter((city) =>
        city.CityName.toLowerCase().includes(normalizedQuery)
      );

      // Get weather data for matching cities and convert to GeocodingResult format
      const searchResults: GeocodingResult[] = [];

      for (const city of matchingCities.slice(0, 5)) {
        try {
          const weatherData = await weatherService.getWeatherById(city.CityCode);
          searchResults.push({
            name: city.CityName,
            country: weatherData.sys?.country || 'Unknown',
            state: undefined, // cities.json doesn't have state info
            lat: weatherData.coord?.lat || 0,
            lon: weatherData.coord?.lon || 0,
            weatherData: weatherData // Store full weather data for immediate use
          });
        } catch (error) {
          console.warn(`Failed to get weather for ${city.CityName}:`, error);
          // Skip this city and continue
        }
      }

      return searchResults;
    } catch (error) {
      console.error('Error searching cities:', error);
      return [];
    }
  },

  // Get weather by coordinates
  getWeatherByCoords: async (lat: number, lon: number) => {
    const response = await weatherApi.get('/weather', {
      params: { lat, lon }
    });
    return response.data;
  }
};

// Function to load cities from the JSON file
export const loadInitialCities = async (): Promise<CitiesData> => {
  const response = await fetch('/cities.json');
  if (!response.ok) {
    throw new Error('Failed to load cities data');
  }
  return response.json();
};