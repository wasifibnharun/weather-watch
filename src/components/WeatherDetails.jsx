import { Thermometer, Droplets, Wind, Gauge, Eye, ArrowUp } from 'lucide-react';

export default function WeatherDetails({ data, unit }) {
  if (!data) return null;

  const { main, wind, visibility } = data;
  const tempUnitSymbol = unit === 'metric' ? '°C' : '°F';
  const speedUnitSymbol = unit === 'metric' ? 'm/s' : 'mph';

  const metrics = [
    {
      id: 'feels_like',
      label: 'Feels Like',
      value: `${Math.round(main.feels_like)}${tempUnitSymbol}`,
      icon: Thermometer,
      color: 'text-amber-300',
    },
    {
      id: 'humidity',
      label: 'Humidity',
      value: `${main.humidity}%`,
      icon: Droplets,
      color: 'text-sky-300',
    },
    {
      id: 'wind',
      label: 'Wind Speed',
      value: `${wind.speed} ${speedUnitSymbol}`,
      icon: Wind,
      color: 'text-teal-300',
    },
    {
      id: 'pressure',
      label: 'Pressure',
      value: `${main.pressure} hPa`,
      icon: Gauge,
      color: 'text-purple-300',
    },
    {
      id: 'visibility',
      label: 'Visibility',
      value: visibility ? `${(visibility / 1000).toFixed(1)} km` : 'N/A',
      icon: Eye,
      color: 'text-indigo-300',
    },
    {
      id: 'temp_range',
      label: 'Min / Max',
      value: `${Math.round(main.temp_min)}° / ${Math.round(main.temp_max)}°`,
      icon: ArrowUp,
      color: 'text-rose-300',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6">
      {metrics.map((item) => {
        const IconComponent = item.icon;
        return (
          <div
            key={item.id}
            className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition duration-200"
          >
            <div className="flex items-center gap-1.5 mb-1 text-white/80 text-xs font-medium uppercase tracking-wider">
              <IconComponent className={`w-4 h-4 ${item.color}`} />
              <span>{item.label}</span>
            </div>
            <p className="text-lg sm:text-xl font-bold text-white tracking-tight">
              {item.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}
