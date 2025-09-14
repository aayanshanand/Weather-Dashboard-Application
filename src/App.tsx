import React, { useState, useEffect } from 'react';
import { WeatherResponse } from './types/weather';
import { fetchWeatherData } from './services/weatherApi';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { AirQualityCard } from './components/AirQualityCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { CloudSun } from 'lucide-react';

function App() {
  const [weatherData, setWeatherData] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchWeatherData(query);
      setWeatherData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data. Please check the location and try again.');
    } finally {
      setLoading(false);
    }
  };

  // Load default location on mount
  useEffect(() => {
    handleSearch('London');
  }, []);

  const getBackgroundGradient = () => {
    if (!weatherData) return 'from-blue-400 via-blue-600 to-blue-800';
    
    const condition = weatherData.current.condition.code;
    const isDay = weatherData.current.is_day;
    
    if (!isDay) {
      return 'from-indigo-900 via-purple-900 to-blue-900';
    }
    
    // Sunny
    if (condition === 1000) return 'from-yellow-400 via-orange-500 to-red-500';
    // Cloudy
    if (condition >= 1003 && condition <= 1009) return 'from-gray-400 via-gray-600 to-gray-800';
    // Rain
    if (condition >= 1063 && condition <= 1201) return 'from-gray-600 via-blue-700 to-blue-900';
    // Snow
    if (condition >= 1210 && condition <= 1282) return 'from-gray-300 via-blue-400 to-blue-600';
    
    return 'from-blue-400 via-blue-600 to-blue-800';
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBackgroundGradient()} transition-all duration-1000 ease-in-out`}>
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <CloudSun className="w-10 h-10 text-white" />
            <h1 className="text-4xl font-bold text-white">WeatherScope</h1>
          </div>
          <p className="text-white/80 text-lg">Real-time weather and air quality information</p>
        </div>

        <SearchBar onSearch={handleSearch} loading={loading} />

        {loading && <LoadingSpinner />}
        
        {error && <ErrorMessage message={error} />}
        
        {weatherData && !loading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
            <div>
              <WeatherCard location={weatherData.location} current={weatherData.current} />
            </div>
            <div>
              <AirQualityCard airQuality={weatherData.current.air_quality} />
            </div>
          </div>
        )}

        <footer className="text-center mt-12 text-white/60">
          <p>Weather data provided by WeatherAPI.com</p>
        </footer>
      </div>
    </div>
  );
}

export default App;