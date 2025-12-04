'use client';

import { useState, useEffect, useCallback } from 'react';
import { Search, Heart, MapPin, Wind, Droplets, Gauge, Eye, Sun } from 'lucide-react';
import type { WeatherData, GeocodingResult } from '@/types/weather';
import type { FavoriteCity } from '@/types/city';
import { weatherService, loadInitialCities } from '@/services/weatherApi';

// Utility Functions
const debounce = <T extends (...args: any[]) => void>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

const formatTemperature = (temp: number): string => {
  return `${Math.round(temp)}°C`;
};

const getWindDirection = (degrees: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

// Favorites management
const getFavorites = (): FavoriteCity[] => {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem('weather-app-favorites');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveFavorites = (favorites: FavoriteCity[]) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('weather-app-favorites', JSON.stringify(favorites));
  } catch (error) {
    console.error('Error saving favorites:', error);
  }
};

export default function Home() {
  // State
  const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
  const [favoriteWeatherData, setFavoriteWeatherData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<GeocodingResult[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [favorites, setFavorites] = useState<FavoriteCity[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);

  // Load initial data
  useEffect(() => {
    loadInitialWeatherData();
    loadFavorites();
  }, []);

  // Load favorites data
  useEffect(() => {
    if (favorites.length > 0) {
      loadFavoriteWeatherData();
    }
  }, [favorites]);

  const loadFavorites = () => {
    setFavorites(getFavorites());
  };

  const loadInitialWeatherData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Load cities data
      const citiesData = await loadInitialCities();
      const cityIds = citiesData.List.map(city => city.CityCode);

      // Get weather data using the service
      const result = await weatherService.getWeatherByIds(cityIds);
      setWeatherData(result.list);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadFavoriteWeatherData = async () => {
    try {
      const favoritePromises = favorites.map(async (favorite) => {
        try {
          return await weatherService.getWeatherByCoords(favorite.lat, favorite.lon);
        } catch (error) {
          console.warn(`Failed to get weather for ${favorite.name}:`, error);
          return null;
        }
      });

      const results = await Promise.all(favoritePromises);
      setFavoriteWeatherData(results.filter(result => result !== null));
    } catch (error) {
      console.error('Error loading favorite weather data:', error);
    }
  };

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce(async (query: string) => {
      if (query.length < 2) {
        setSearchResults([]);
        setShowSearchResults(false);
        return;
      }

      setIsSearching(true);
      try {
        const results = await weatherService.searchCities(query);
        setSearchResults(results);
        setShowSearchResults(true);
      } catch (error) {
        console.error('Search error:', error);
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 300),
    []
  );

  // Handle search input
  useEffect(() => {
    debouncedSearch(searchQuery);
  }, [searchQuery, debouncedSearch]);

  // Add city to favorites
  const addToFavorites = async (city: GeocodingResult) => {
    const newFavorite: FavoriteCity = {
      id: `${city.lat}-${city.lon}`,
      name: city.name,
      country: city.country,
      lat: city.lat,
      lon: city.lon,
      addedAt: new Date().toISOString()
    };

    const updatedFavorites = [...favorites, newFavorite];
    setFavorites(updatedFavorites);
    saveFavorites(updatedFavorites);

    setSearchQuery('');
    setShowSearchResults(false);
  };

  // Remove from favorites
  const removeFromFavorites = (cityId: string) => {
    const updatedFavorites = favorites.filter(fav => fav.id !== cityId);
    setFavorites(updatedFavorites);
    saveFavorites(updatedFavorites);
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-xl text-blue-600">Loading weather data...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="text-6xl text-red-500 mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-red-800 mb-2">Error Loading Weather</h2>
          <p className="text-red-600 mb-6">{error}</p>

          <div className="space-y-4">
            <button
              onClick={loadInitialWeatherData}
              className="block w-full px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Try Again
            </button>

            <button
              onClick={() => window.location.reload()}
              className="block w-full px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
            >
              🔄 Reload Page
            </button>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-left">
            <h3 className="font-semibold mb-2 text-yellow-800">💡 Quick Fix:</h3>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Check if your API key is activated (takes 10-15 min)</li>
              <li>• Verify API key in .env.local file</li>
              <li>• Visit <a href="https://home.openweathermap.org/api_keys" className="underline">OpenWeatherMap dashboard</a></li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  const displayData = showFavorites ? favoriteWeatherData : weatherData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 transition-colors">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 p-2">
                <Sun className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">
                Weather App
              </h1>
            </div>

            {/* Search Bar */}
            <div className="relative flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search cities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-500"
                />
              </div>

              {/* Search Results */}
              {showSearchResults && (
                <div className="absolute top-full mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto z-50">
                  {isSearching ? (
                    <div className="p-4 text-center text-gray-500">
                      Searching...
                    </div>
                  ) : searchResults.length > 0 ? (
                    searchResults.map((city, index) => (
                      <button
                        key={`${city.lat}-${city.lon}-${index}`}
                        onClick={() => addToFavorites(city)}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                      >
                        <div className="font-medium text-gray-900">
                          {city.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {city.state && `${city.state}, `}{city.country}
                        </div>
                      </button>
                    ))
                  ) : searchQuery.length > 1 ? (
                    <div className="p-4 text-center text-gray-500">
                      No cities found
                    </div>
                  ) : null}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowFavorites(!showFavorites)}
                className={`p-2 rounded-lg transition-colors ${
                  showFavorites
                    ? 'bg-red-100 text-red-600'
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
                title={showFavorites ? 'Show All Cities' : 'Show Favorites'}
              >
                <Heart className={`h-5 w-5 ${showFavorites ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {showFavorites ? '⭐ Favorite Cities' : '🌤️ Weather Dashboard'}
          </h2>
          <p className="text-gray-600">
            {showFavorites
              ? `${favorites.length} pinned cities`
              : 'Current weather conditions from cities.json'
            }
          </p>
        </div>

        {/* Weather Cards Grid */}
        {displayData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayData.map((weather) => (
              <WeatherCard
                key={weather.id}
                weather={weather}
                isFavorite={favorites.some(fav =>
                  (weather.coord?.lat && weather.coord?.lon && fav.id === `${weather.coord.lat}-${weather.coord.lon}`) ||
                  fav.name === weather.name
                )}
                onToggleFavorite={() => {
                  if (showFavorites) {
                    const favoriteId = favorites.find(fav => fav.name === weather.name)?.id;
                    if (favoriteId) {
                      removeFromFavorites(favoriteId);
                    }
                  }
                }}
              />
            ))}
          </div>
        ) : showFavorites ? (
          // Empty Favorites State
          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No favorite cities yet
            </h3>
            <p className="text-gray-500 mb-6">
              Search for cities and pin them to see them here
            </p>
            <button
              onClick={() => setShowFavorites(false)}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Browse Cities
            </button>
          </div>
        ) : null}

        {/* API Status */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            API Connected • {displayData.length} cities loaded
          </div>
        </div>
      </main>
    </div>
  );
}

// Weather Card Component
function WeatherCard({ weather, isFavorite, onToggleFavorite }: {
  weather: WeatherData;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  const countryName = weather.sys?.country || 'Unknown';

  return (
    <div className="relative overflow-hidden rounded-xl bg-white p-6 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
      {/* Pin Button */}
      <button
        onClick={onToggleFavorite}
        className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
        title={isFavorite ? "Unpin city" : "Pin city"}
      >
        <Heart
          className={`h-4 w-4 ${isFavorite ? 'fill-red-400 text-red-400' : 'text-gray-400'}`}
        />
      </button>

      {/* City Name */}
      <div className="flex items-center mb-4">
        <MapPin className="h-4 w-4 mr-2 text-gray-400" />
        <h3 className="text-lg font-semibold text-gray-900">
          {weather.name}, {countryName}
        </h3>
      </div>

      {/* Main Weather Info */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-4xl font-bold mb-2 text-gray-900">
            {formatTemperature(weather.main.temp)}
          </div>
          <div className="text-sm text-gray-600">
            Feels like {formatTemperature(weather.main.feels_like)}
          </div>
          <div className="text-sm text-gray-600">
            H:{formatTemperature(weather.main.temp_max)} L:{formatTemperature(weather.main.temp_min)}
          </div>
        </div>

        <div className="text-center">
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
            width={80}
            height={80}
            className="mb-2"
          />
          <div className="text-sm font-medium capitalize text-gray-700">
            {weather.weather[0].description}
          </div>
        </div>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center space-x-2">
          <Wind className="h-4 w-4 text-gray-400" />
          <div>
            <div className="text-gray-500">Wind</div>
            <div className="font-medium text-gray-900">
              {Math.round(weather.wind.speed * 3.6)} km/h {getWindDirection(weather.wind.deg)}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Droplets className="h-4 w-4 text-gray-400" />
          <div>
            <div className="text-gray-500">Humidity</div>
            <div className="font-medium text-gray-900">{weather.main.humidity}%</div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Gauge className="h-4 w-4 text-gray-400" />
          <div>
            <div className="text-gray-500">Pressure</div>
            <div className="font-medium text-gray-900">{weather.main.pressure} hPa</div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Eye className="h-4 w-4 text-gray-400" />
          <div>
            <div className="text-gray-500">Visibility</div>
            <div className="font-medium text-gray-900">
              {weather.visibility ? `${(weather.visibility / 1000).toFixed(1)} km` : 'N/A'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}