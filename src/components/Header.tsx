'use client';

import { useState, useEffect, useCallback } from 'react';
import { useTheme } from 'next-themes';
import { Search, Sun, Moon, Heart } from 'lucide-react';
import { useCitySearch } from '@/hooks';
import { debounce } from '@/utils';
import { GeocodingResult } from '@/types';

interface HeaderProps {
  onCitySelect?: (city: GeocodingResult) => void;
  showFavorites?: () => void;
}

export function Header({ onCitySelect, showFavorites }: HeaderProps) {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const { theme, setTheme } = useTheme();

  const { data: searchResults, isLoading: isSearching } = useCitySearch(
    debouncedQuery,
    debouncedQuery.length > 2
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((query: string) => {
      setDebouncedQuery(query);
    }, 300),
    []
  );

  useEffect(() => {
    if (searchQuery.length > 2) {
      debouncedSearch(searchQuery);
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
      setDebouncedQuery('');
    }
  }, [searchQuery, debouncedSearch]);

  const handleCitySelect = (city: GeocodingResult) => {
    onCitySelect?.(city);
    setSearchQuery('');
    setShowSearchResults(false);
  };

  if (!mounted) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-700 dark:bg-gray-900/80">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 p-2">
              <Sun className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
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
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
              />
            </div>

            {/* Search Results Dropdown */}
            {showSearchResults && (
              <div className="absolute top-full mt-1 w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-y-auto z-50">
                {isSearching ? (
                  <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                    Searching...
                  </div>
                ) : searchResults && searchResults.length > 0 ? (
                  searchResults.map((city, index) => (
                    <button
                      key={`${city.lat}-${city.lon}-${index}`}
                      onClick={() => handleCitySelect(city)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-100 dark:border-gray-600 last:border-b-0"
                    >
                      <div className="font-medium text-gray-900 dark:text-white">
                        {city.name}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {city.state && `${city.state}, `}{city.country}
                      </div>
                    </button>
                  ))
                ) : debouncedQuery.length > 2 ? (
                  <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                    No cities found
                  </div>
                ) : null}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              title="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              ) : (
                <Moon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              )}
            </button>

            <button
              onClick={showFavorites}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              title="Show favorites"
            >
              <Heart className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}