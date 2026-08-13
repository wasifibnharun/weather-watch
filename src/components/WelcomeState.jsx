import { CloudSun, Sparkles, Navigation } from 'lucide-react';

export default function WelcomeState({ onSelectCity }) {
  const featured = [
    { city: 'Tokyo', temp: '26°C', desc: 'Sunny', flag: '🇯🇵' },
    { city: 'London', temp: '18°C', desc: 'Cloudy', flag: '🇬🇧' },
    { city: 'New York', temp: '24°C', desc: 'Clear Sky', flag: '🇺🇸' },
  ];

  return (
    <div className="mt-8 rounded-3xl bg-white/10 backdrop-blur-xl p-8 border border-white/20 shadow-2xl text-center text-white">
      <div className="mx-auto w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mb-4 border border-white/20 shadow-inner">
        <CloudSun className="w-9 h-9 text-amber-300 animate-pulse" />
      </div>

      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
        Real-Time Weather Intelligence
      </h2>
      <p className="text-white/80 max-w-md mx-auto text-sm sm:text-base mb-6 leading-relaxed">
        Search any city worldwide or click a quick suggestion below to discover current weather conditions and atmospheric metrics.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {featured.map((item) => (
          <button
            key={item.city}
            type="button"
            onClick={() => onSelectCity(item.city)}
            className="flex items-center justify-between p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 transition-all duration-200 group text-left"
          >
            <div>
              <div className="flex items-center gap-1.5 font-bold text-sm">
                <span>{item.flag}</span>
                <span>{item.city}</span>
              </div>
              <span className="text-xs text-white/70">{item.desc}</span>
            </div>
            <span className="text-lg font-extrabold text-amber-300 group-hover:scale-110 transition-transform">
              {item.temp}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
