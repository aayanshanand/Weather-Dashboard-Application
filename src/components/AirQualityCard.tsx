import React from 'react';
import { AirQuality } from '../types/weather';
import { Leaf, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface AirQualityCardProps {
  airQuality: AirQuality;
}

export const AirQualityCard: React.FC<AirQualityCardProps> = ({ airQuality }) => {
  const getAQIStatus = (index: number) => {
    if (index <= 2) return { text: 'Good', color: 'text-green-300', icon: CheckCircle, bg: 'bg-green-500/20' };
    if (index <= 4) return { text: 'Moderate', color: 'text-yellow-300', icon: AlertTriangle, bg: 'bg-yellow-500/20' };
    if (index <= 6) return { text: 'Unhealthy for Sensitive', color: 'text-orange-300', icon: AlertTriangle, bg: 'bg-orange-500/20' };
    if (index <= 9) return { text: 'Unhealthy', color: 'text-red-300', icon: XCircle, bg: 'bg-red-500/20' };
    return { text: 'Very Unhealthy', color: 'text-red-400', icon: XCircle, bg: 'bg-red-600/20' };
  };

  const epaStatus = getAQIStatus(airQuality['us-epa-index']);
  const defraStatus = getAQIStatus(airQuality['gb-defra-index']);

  return (
    <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/30">
      <div className="flex items-center space-x-2 mb-4">
        <Leaf className="w-6 h-6 text-white" />
        <h3 className="text-xl font-bold text-white">Air Quality</h3>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className={`p-3 rounded-lg ${epaStatus.bg} border border-white/20`}>
          <div className="flex items-center space-x-2 mb-1">
            <epaStatus.icon className={`w-4 h-4 ${epaStatus.color}`} />
            <span className="text-white font-semibold">US EPA</span>
          </div>
          <div className={`text-sm ${epaStatus.color}`}>{epaStatus.text}</div>
          <div className="text-white text-lg font-bold">{airQuality['us-epa-index']}</div>
        </div>
        
        <div className={`p-3 rounded-lg ${defraStatus.bg} border border-white/20`}>
          <div className="flex items-center space-x-2 mb-1">
            <defraStatus.icon className={`w-4 h-4 ${defraStatus.color}`} />
            <span className="text-white font-semibold">UK DEFRA</span>
          </div>
          <div className={`text-sm ${defraStatus.color}`}>{defraStatus.text}</div>
          <div className="text-white text-lg font-bold">{airQuality['gb-defra-index']}</div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div className="text-center p-2 bg-white/10 rounded-lg border border-white/20">
          <div className="text-xs text-white/70">CO</div>
          <div className="text-white font-semibold">{airQuality.co.toFixed(1)}</div>
        </div>
        <div className="text-center p-2 bg-white/10 rounded-lg border border-white/20">
          <div className="text-xs text-white/70">NO₂</div>
          <div className="text-white font-semibold">{airQuality.no2.toFixed(1)}</div>
        </div>
        <div className="text-center p-2 bg-white/10 rounded-lg border border-white/20">
          <div className="text-xs text-white/70">O₃</div>
          <div className="text-white font-semibold">{airQuality.o3.toFixed(1)}</div>
        </div>
        <div className="text-center p-2 bg-white/10 rounded-lg border border-white/20">
          <div className="text-xs text-white/70">SO₂</div>
          <div className="text-white font-semibold">{airQuality.so2.toFixed(1)}</div>
        </div>
        <div className="text-center p-2 bg-white/10 rounded-lg border border-white/20">
          <div className="text-xs text-white/70">PM2.5</div>
          <div className="text-white font-semibold">{airQuality.pm2_5.toFixed(1)}</div>
        </div>
        <div className="text-center p-2 bg-white/10 rounded-lg border border-white/20">
          <div className="text-xs text-white/70">PM10</div>
          <div className="text-white font-semibold">{airQuality.pm10.toFixed(1)}</div>
        </div>
      </div>
    </div>
  );
};