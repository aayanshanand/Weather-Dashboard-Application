import { WeatherResponse } from '../types/weather';

const API_KEY = '8655c019c4a74fef931124857251708';
const BASE_URL = 'https://api.weatherapi.com/v1';

export const fetchWeatherData = async (query: string): Promise<WeatherResponse> => {
  const response = await fetch(
    `${BASE_URL}/current.json?key=${API_KEY}&q=${encodeURIComponent(query)}&aqi=yes`
  );
  
  if (!response.ok) {
    throw new Error('Failed to fetch weather data');
  }
  
  return response.json();
};