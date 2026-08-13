import WeatherDetails from './WeatherDetails';
import { Calendar, Compass } from 'lucide-react';

export default function WeatherCard({ data, unit, onToggleUnit }) {
  if (!data) return null;

  const { name, sys, main, weather, wind } = data;
  const condition = weather?.[0] || {};
  const iconCode = condition.icon || '01d';
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  const temp = Math.round(main.temp);

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="mt-6 rounded-3xl bg-white/10 backdrop-blur-xl p-6 sm:p-8 border border-white/20 shadow-2xl text-white transition-all duration-300">
      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {name}
            {sys?.country && <span className="ml-2 text-lg text-white/70 font-normal">, {sys.country}</span>}
          </h2>
          <div className="flex items-center gap-1.5 text-xs text-white/70 mt-1 font-medium">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formattedDate}</span>
          </div>
        </div>

        {/* Unit Toggle Button */}
        <div className="flex items-center bg-black/20 p-1 rounded-xl border border-white/10 backdrop-blur-md">
          <button
            type="button"
            onClick={() => onToggleUnit('metric')}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              unit === 'metric'
                ? 'bg-white text-gray-900 shadow-md'
                : 'text-white/70 hover:text-white'
            }`}
          >
            °C
          </button>
          <button
            type="button"
            onClick={() => onToggleUnit('imperial')}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              unit === 'imperial'
                ? 'bg-white text-gray-900 shadow-md'
                : 'text-white/70 hover:text-white'
            }`}
          >
            °F
          </button>
        </div>
      </div>

      {/* Main Temperature & Graphic */}
      <div className="flex flex-col sm:flex-row items-center justify-between my-6 gap-4">
        <div className="flex items-center gap-2">
          <img
            src={iconUrl}
            alt={condition.description || 'Weather icon'}
            className="w-28 h-28 drop-shadow-xl hover:scale-105 transition-transform"
          />
          <div>
            <div className="flex items-baseline">
              <span className="text-6xl sm:text-7xl font-black tracking-tighter">
                {temp}
              </span>
              <span className="text-3xl font-light text-white/80 ml-1">
                {unit === 'metric' ? '°C' : '°F'}
              </span>
            </div>
            <p className="capitalize text-lg font-semibold text-white/90 tracking-wide mt-1">
              {condition.description}
            </p>
          </div>
        </div>

        {/* High / Low Badge */}
        <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1 text-right bg-white/5 px-4 py-3 rounded-2xl border border-white/10">
          <span className="text-xs text-white/60 uppercase font-medium">Daily Range</span>
          <span className="text-base font-bold">
            H: {Math.round(main.temp_max)}° &nbsp; L: {Math.round(main.temp_min)}°
          </span>
        </div>
      </div>

      {/* Embedded Weather Details Metric Cards */}
      <WeatherDetails data={data} unit={unit} />
    </div>
  );
}
