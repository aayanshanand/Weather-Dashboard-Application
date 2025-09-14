import React from 'react';
import { Current, Location } from '../types/weather';
import { Thermometer, Wind, Droplets, Eye, Gauge, Cloud, Sun } from 'lucide-react';

interface WeatherCardProps {
  location: Location;
  current: Current;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ location, current }) => {
  return (
    <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/30">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">{location.name}</h2>
          <p className="text-white/80">{location.region}, {location.country}</p>
          <p className="text-sm text-white/60 mt-1">{new Date(location.localtime).toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</p>
        </div>
        <img 
          src={`https:${current.condition.icon}`} 
          alt={current.condition.text}
          className="w-16 h-16"
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center">
          <div className="text-4xl font-bold text-white mb-1">{Math.round(current.temp_c)}°C</div>
          <div className="text-white/80">{current.condition.text}</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-semibold text-white mb-1">{Math.round(current.temp_f)}°F</div>
          <div className="text-white/80">Feels like {Math.round(current.feelslike_c)}°C</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="flex items-center space-x-2 text-white/90">
          <Wind className="w-4 h-4" />
          <div>
            <div className="text-sm">Wind</div>
            <div className="font-semibold">{current.wind_kph} km/h {current.wind_dir}</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-white/90">
          <Droplets className="w-4 h-4" />
          <div>
            <div className="text-sm">Humidity</div>
            <div className="font-semibold">{current.humidity}%</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-white/90">
          <Eye className="w-4 h-4" />
          <div>
            <div className="text-sm">Visibility</div>
            <div className="font-semibold">{current.vis_km} km</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-white/90">
          <Gauge className="w-4 h-4" />
          <div>
            <div className="text-sm">Pressure</div>
            <div className="font-semibold">{current.pressure_mb} mb</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-white/90">
          <Sun className="w-4 h-4" />
          <div>
            <div className="text-sm">UV Index</div>
            <div className="font-semibold">{current.uv}</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-white/90">
          <Cloud className="w-4 h-4" />
          <div>
            <div className="text-sm">Cloud Cover</div>
            <div className="font-semibold">{current.cloud}%</div>
          </div>
        </div>
      </div>
    </div>
  );
};