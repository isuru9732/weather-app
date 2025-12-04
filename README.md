# ☀️ Weather App

A modern, responsive weather application built with Next.js 16, TypeScript, and Tailwind CSS. Get real-time weather information for cities worldwide with a beautiful, intuitive interface.

![Weather App Preview](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwind-css&logoColor=white)

## ✨ Features

### 🌤️ Weather Information
- **Real-time weather data** from OpenWeatherMap API
- **Detailed weather metrics**: temperature, feels-like, humidity, pressure, wind speed & direction, visibility
- **Sunrise and sunset times** for each city
- **Weather icons** and descriptions
- **Temperature ranges** (high/low) for daily planning

### 🏙️ City Management
- **Pre-loaded cities** from curated cities.json dataset (Colombo, Tokyo, Liverpool, Paris, Sydney, Boston, Shanghai, Oslo)
- **City search** functionality with auto-complete
- **Favorite cities** - pin/unpin locations for quick access
- **Responsive grid layout** adapting to different screen sizes

### 🎨 User Experience
- **Modern, clean interface** with gradient backgrounds based on weather conditions
- **Responsive design** optimized for desktop, tablet, and mobile
- **Dark/Light theme** support with next-themes
- **Smooth animations** and hover effects
- **Loading states** and error handling
- **Real-time API status** indicator

### 🔧 Technical Features
- **TypeScript** for type safety and better developer experience
- **React Query** (@tanstack/react-query) for efficient data fetching and caching
- **Local storage** for persistent favorites
- **Custom hooks** for reusable logic
- **Component-based architecture** for maintainability
- **Comprehensive testing** setup with Jest and React Testing Library

## 🚀 Quick Start

### Prerequisites

- Node.js 18.17 or higher
- npm or yarn package manager
- OpenWeatherMap API key (free at [openweathermap.org](https://openweathermap.org/api))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd weather-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
   NEXT_PUBLIC_OPENWEATHER_API_BASE_URL=https://api.openweathermap.org/data/2.5
   ```

   > **Note**: After creating your OpenWeatherMap API key, it may take 10-15 minutes to activate.

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📋 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build the application for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint for code quality checks |
| `npm test` | Run Jest test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate test coverage report |

## 🐳 Docker Support

The application includes Docker configuration for containerized deployment:

### Using Docker Compose (Recommended)

```bash
# Build and run the application
docker-compose up --build

# Run in detached mode
docker-compose up -d --build
```

### Using Docker directly

```bash
# Build the image
docker build --build-arg BUILDCMD=build -t weather-app .

# Run the container
docker run -p 3000:3000 weather-app
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## 🏗️ Project Structure

```
weather-app/
├── src/
│   ├── app/                  # Next.js 16 App Router
│   │   ├── layout.tsx        # Root layout with providers
│   │   ├── page.tsx          # Main application page
│   │   └── globals.css       # Global styles
│   ├── components/           # Reusable UI components
│   │   ├── Header.tsx        # Application header
│   │   ├── WeatherCard.tsx   # Weather display component
│   │   └── LoadingCard.tsx   # Loading state component
│   ├── hooks/                # Custom React hooks
│   │   ├── useWeatherData.ts # Weather data management
│   │   ├── useFavorites.ts   # Favorites management
│   │   └── index.ts          # Hooks exports
│   ├── providers/            # React context providers
│   │   ├── ThemeProvider.tsx # Theme management
│   │   └── index.tsx         # Providers exports
│   ├── services/             # API services
│   │   └── weatherApi.ts     # OpenWeatherMap API integration
│   ├── types/                # TypeScript type definitions
│   │   ├── weather.ts        # Weather-related types
│   │   ├── city.ts          # City-related types
│   │   └── index.ts         # Type exports
│   └── utils/                # Utility functions
│       ├── weatherUtils.ts   # Weather data formatting
│       ├── localStorage.ts   # Local storage helpers
│       └── index.ts         # Utils exports
├── public/
│   ├── cities.json          # Pre-loaded cities dataset
│   └── favicon.ico          # Application icon
├── docker-compose.yml       # Docker Compose configuration
├── Dockerfile              # Docker build configuration
├── next.config.ts          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── jest.config.js          # Jest testing configuration
└── package.json            # Dependencies and scripts
```

## 🧪 Testing

The project includes a comprehensive testing setup:

```bash
# Run all tests
npm test

# Run tests in watch mode during development
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Configuration

- **Framework**: Jest with React Testing Library
- **Environment**: jsdom for DOM testing
- **Coverage**: Collects coverage from all `src/` TypeScript files
- **Setup**: Custom test setup in `jest.setup.js`

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_OPENWEATHER_API_KEY` | Your OpenWeatherMap API key | ✅ Yes |
| `NEXT_PUBLIC_OPENWEATHER_API_BASE_URL` | API base URL | ✅ Yes |

### API Configuration

The app uses the OpenWeatherMap API with the following endpoints:

- **Current Weather**: `/weather` - Get current weather for specific cities
- **Group Weather**: Individual calls for multiple cities (more reliable than group endpoint)
- **Geocoding**: Local search using cities.json for better performance

## 📦 Dependencies

### Core Dependencies
- **Next.js 16**: React framework with App Router
- **React 19**: UI library with latest features
- **TypeScript 5**: Type-safe development
- **Tailwind CSS 4**: Utility-first CSS framework

### Features & UI
- **@tanstack/react-query**: Data fetching and caching
- **next-themes**: Dark/light theme support
- **lucide-react**: Beautiful icons
- **axios**: HTTP client for API calls

### Development & Testing
- **Jest**: Testing framework
- **React Testing Library**: Component testing utilities
- **ESLint**: Code linting and quality

## 🌐 API Integration

### OpenWeatherMap API

The application integrates with OpenWeatherMap API for weather data:

1. **Weather by City ID**: Fetches weather for pre-defined cities
2. **Weather by Coordinates**: Supports user-searched locations
3. **Metric Units**: All temperatures in Celsius, wind speed in km/h
4. **Error Handling**: Graceful fallbacks for API failures

### Local Data

- **cities.json**: Contains curated list of major world cities
- **Local Storage**: Persists user favorites across sessions
- **Caching**: React Query handles intelligent caching

## 🎨 Theming

The application supports both light and dark themes:

- **Automatic**: Respects system preferences
- **Manual**: Toggle between themes
- **Dynamic**: Weather-based gradients adapt to theme
- **Persistent**: Theme choice saved to localStorage

## 🚨 Error Handling

Comprehensive error handling throughout the application:

- **API Errors**: Clear error messages with retry options
- **Network Issues**: Graceful degradation with helpful suggestions
- **Loading States**: Skeleton loaders and spinners
- **Validation**: Input validation with user feedback

## 🔄 Performance

Optimizations for fast, responsive experience:

- **React Query**: Intelligent caching and background updates
- **Code Splitting**: Automatic with Next.js
- **Image Optimization**: Next.js Image component for weather icons
- **Bundle Analysis**: Optimized production builds
- **Lazy Loading**: Components load as needed

## 📱 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive design
- Progressive Web App capabilities
- Accessibility features (ARIA labels, keyboard navigation)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and add tests
4. Run tests: `npm test`
5. Run linting: `npm run lint`
6. Commit changes: `git commit -m 'Add amazing feature'`
7. Push to branch: `git push origin feature/amazing-feature`
8. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🔗 Quick Links

- [OpenWeatherMap API Documentation](https://openweathermap.org/api)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Query Documentation](https://tanstack.com/query/latest)

---

**Built with ❤️ using Next.js, TypeScript, and modern web technologies.**
