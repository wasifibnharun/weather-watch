import { MapPin } from 'lucide-react';

const CITIES = [
  { name: 'London', label: '🇬🇧 London' },
  { name: 'New York', label: '🇺🇸 New York' },
  { name: 'Tokyo', label: '🇯🇵 Tokyo' },
  { name: 'Paris', label: '🇫🇷 Paris' },
  { name: 'Dubai', label: '🇦🇪 Dubai' },
  { name: 'Sydney', label: '🇦🇺 Sydney' },
];

export default function QuickCities({ onSelectCity, activeCity }) {
  return (
    <div className="mt-4">
      <div className="flex items-center gap-1 text-white/70 text-xs font-semibold uppercase tracking-wider mb-2">
        <MapPin className="w-3.5 h-3.5" />
        <span>Popular Cities</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {CITIES.map((city) => {
          const isActive = activeCity?.toLowerCase() === city.name.toLowerCase();
          return (
            <button
              key={city.name}
              type="button"
              onClick={() => onSelectCity(city.name)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md transition-all duration-200 border ${
                isActive
                  ? 'bg-white text-gray-900 border-white shadow-lg scale-105'
                  : 'bg-white/10 text-white border-white/20 hover:bg-white/25 hover:border-white/40'
              }`}
            >
              {city.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
