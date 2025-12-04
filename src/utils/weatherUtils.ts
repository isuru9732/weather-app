// Weather icon mapping
export const getWeatherIcon = (iconCode: string): string => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

// Temperature formatting
export const formatTemperature = (temp: number, unit: 'C' | 'F' = 'C'): string => {
  const rounded = Math.round(temp);
  return `${rounded}°${unit}`;
};

// Wind direction from degrees
export const getWindDirection = (degrees: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

// Format timestamp to readable time
export const formatTime = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Format timestamp to readable date
export const formatDate = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

// Get weather condition background color/gradient
export const getWeatherGradient = (condition: string, isDark: boolean = false): string => {
  const gradients = {
    Clear: isDark ? 'from-blue-900 to-purple-900' : 'from-blue-400 to-blue-600',
    Clouds: isDark ? 'from-gray-800 to-gray-600' : 'from-gray-300 to-gray-500',
    Rain: isDark ? 'from-gray-900 to-blue-800' : 'from-gray-400 to-blue-400',
    Drizzle: isDark ? 'from-gray-800 to-blue-700' : 'from-gray-300 to-blue-300',
    Thunderstorm: isDark ? 'from-gray-900 to-purple-900' : 'from-gray-600 to-purple-600',
    Snow: isDark ? 'from-gray-700 to-white' : 'from-blue-100 to-white',
    Mist: isDark ? 'from-gray-800 to-gray-700' : 'from-gray-200 to-gray-400',
    Fog: isDark ? 'from-gray-800 to-gray-700' : 'from-gray-200 to-gray-400',
    Haze: isDark ? 'from-yellow-900 to-orange-900' : 'from-yellow-200 to-orange-300',
  };

  return gradients[condition as keyof typeof gradients] || (isDark ? 'from-gray-800 to-gray-600' : 'from-gray-300 to-gray-500');
};

// Determine if it's day or night based on current time and sunrise/sunset
export const isDayTime = (currentTime: number, sunrise: number, sunset: number): boolean => {
  return currentTime >= sunrise && currentTime <= sunset;
};

// Get air quality description
export const getAirQualityDescription = (aqi: number): { label: string; color: string } => {
  if (aqi <= 50) return { label: 'Good', color: 'text-green-500' };
  if (aqi <= 100) return { label: 'Moderate', color: 'text-yellow-500' };
  if (aqi <= 150) return { label: 'Unhealthy for Sensitive', color: 'text-orange-500' };
  if (aqi <= 200) return { label: 'Unhealthy', color: 'text-red-500' };
  if (aqi <= 300) return { label: 'Very Unhealthy', color: 'text-red-700' };
  return { label: 'Hazardous', color: 'text-purple-700' };
};

// Convert meters per second to other units
export const convertWindSpeed = (mps: number, unit: 'kmh' | 'mph' = 'kmh'): number => {
  if (unit === 'kmh') return mps * 3.6;
  if (unit === 'mph') return mps * 2.237;
  return mps;
};

// Get visibility description
export const getVisibilityDescription = (visibility: number): string => {
  if (visibility >= 10000) return 'Excellent';
  if (visibility >= 5000) return 'Good';
  if (visibility >= 2000) return 'Moderate';
  if (visibility >= 1000) return 'Poor';
  return 'Very Poor';
};

// Debounce function for search
export const debounce = <T extends (...args: any[]) => void>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};