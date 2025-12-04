'use client';

import { useFavorites } from '@/hooks';
import { WeatherData } from '@/types';
import {
  formatTemperature,
  getWeatherIcon,
  getWindDirection,
  formatTime,
  getWeatherGradient,
  convertWindSpeed,
  getVisibilityDescription
} from '@/utils';
import { Heart, MapPin, Eye, Wind, Droplets, Gauge } from 'lucide-react';
import { useTheme } from 'next-themes';
import Image from 'next/image';

interface WeatherCardProps {
  weather: WeatherData;
  onPin?: () => void;
  isPinned?: boolean;
}

export function WeatherCard({ weather, onPin, isPinned }: WeatherCardProps) {
  const { theme } = useTheme();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const isCurrentlyFavorite = isPinned ?? isFavorite(weather.id.toString());
  const isDark = theme === 'dark';

  const handleToggleFavorite = () => {
    if (onPin) {
      onPin();
    } else {
      if (isCurrentlyFavorite) {
        removeFavorite(weather.id.toString());
      } else {
        addFavorite({
          id: weather.id.toString(),
          name: weather.name,
          country: weather.sys.country,
          lat: weather.coord.lat,
          lon: weather.coord.lon,
        });
      }
    }
  };

  const gradient = getWeatherGradient(weather.weather[0].main, isDark);

  return (
    <div className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${gradient} p-6 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl`}>
      {/* Pin/Favorite Button */}
      <button
        onClick={handleToggleFavorite}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
        title={isCurrentlyFavorite ? "Unpin city" : "Pin city"}
      >
        <Heart
          className={`h-4 w-4 ${isCurrentlyFavorite ? 'fill-red-400 text-red-400' : 'text-white'}`}
        />
      </button>

      {/* City Name and Country */}
      <div className="flex items-center mb-4">
        <MapPin className="h-4 w-4 mr-2" />
        <h3 className="text-lg font-semibold">
          {weather.name}, {weather.sys.country}
        </h3>
      </div>

      {/* Main Weather Info */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-4xl font-bold mb-2">
            {formatTemperature(weather.main.temp)}
          </div>
          <div className="text-sm opacity-90">
            Feels like {formatTemperature(weather.main.feels_like || weather.main.temp)}
          </div>
          <div className="text-sm opacity-90">
            H:{formatTemperature(weather.main.temp_max)}
            L:{formatTemperature(weather.main.temp_min)}
          </div>
        </div>

        <div className="text-center">
          <Image
            src={getWeatherIcon(weather.weather[0].icon)}
            alt={weather.weather[0].description}
            width={80}
            height={80}
            className="mb-2"
          />
          <div className="text-sm font-medium capitalize">
            {weather.weather[0].description}
          </div>
        </div>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center space-x-2">
          <Wind className="h-4 w-4" />
          <div>
            <div className="opacity-75">Wind</div>
            <div className="font-medium">
              {Math.round(convertWindSpeed(weather.wind.speed))} km/h {getWindDirection(weather.wind.deg)}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Droplets className="h-4 w-4" />
          <div>
            <div className="opacity-75">Humidity</div>
            <div className="font-medium">{weather.main.humidity}%</div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Gauge className="h-4 w-4" />
          <div>
            <div className="opacity-75">Pressure</div>
            <div className="font-medium">{weather.main.pressure} hPa</div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Eye className="h-4 w-4" />
          <div>
            <div className="opacity-75">Visibility</div>
            <div className="font-medium">
              {getVisibilityDescription(weather.visibility)}
            </div>
          </div>
        </div>
      </div>

      {/* Sunrise/Sunset */}
      <div className="flex justify-between mt-4 pt-4 border-t border-white/20 text-sm">
        <div>
          <div className="opacity-75">Sunrise</div>
          <div className="font-medium">{formatTime(weather.sys.sunrise)}</div>
        </div>
        <div className="text-right">
          <div className="opacity-75">Sunset</div>
          <div className="font-medium">{formatTime(weather.sys.sunset)}</div>
        </div>
      </div>

      {/* Last Updated */}
      <div className="mt-2 text-xs opacity-75 text-center">
        Updated: {formatTime(weather.dt)}
      </div>
    </div>
  );
}