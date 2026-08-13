import { useState } from 'react';
import SearchForm from './components/SearchForm';
import QuickCities from './components/QuickCities';
import WeatherCard from './components/WeatherCard';
import LoadingSkeleton from './components/LoadingSkeleton';
import WelcomeState from './components/WelcomeState';
import { getWeather, getWeatherByCoords } from './services/weather';
import { CloudSun, AlertCircle, Sparkles } from 'lucide-react';

export default function App() {
  const [city, setCity] = useState('');
  const [activeCity, setActiveCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState('metric'); // 'metric' (°C) | 'imperial' (°F)
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Helper to determine dynamic theme based on weather conditions
  function getThemeClass() {
    if (!weather) return 'theme-default';
    const mainCondition = weather.weather?.[0]?.main?.toLowerCase() || '';
    const iconCode = weather.weather?.[0]?.icon || '';
    const isNight = iconCode.endsWith('n');

    if (mainCondition.includes('clear')) {
      return isNight ? 'theme-clear-night' : 'theme-clear-day';
    }
    if (mainCondition.includes('cloud')) return 'theme-clouds';
    if (mainCondition.includes('rain') || mainCondition.includes('drizzle')) return 'theme-rain';
    if (mainCondition.includes('thunder')) return 'theme-thunderstorm';
    if (mainCondition.includes('snow')) return 'theme-snow';

    return isNight ? 'theme-clear-night' : 'theme-default';
  }

  // Handle City Search
  async function handleSearch(cityName, selectedUnit = unit) {
    if (!cityName || !cityName.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const data = await getWeather(cityName, selectedUnit);
      setWeather(data);
      setActiveCity(data.name);
      setCity('');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Unable to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  // Handle Unit Toggle (°C <-> °F)
  async function handleToggleUnit(newUnit) {
    if (newUnit === unit) return;
    setUnit(newUnit);
    if (activeCity) {
      handleSearch(activeCity, newUnit);
    }
  }

  // Handle Browser Geolocation
  function handleGeolocation() {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const data = await getWeatherByCoords(latitude, longitude, unit);
          setWeather(data);
          setActiveCity(data.name);
          setCity('');
        } catch (err) {
          setError(err.message || 'Failed to fetch weather for your location.');
        } finally {
          setLoading(false);
        }
      },
      (geoError) => {
        setLoading(false);
        if (geoError.code === geoError.PERMISSION_DENIED) {
          setError('Location permission denied. Please search for a city manually.');
        } else {
          setError('Could not retrieve your location. Try searching for your city.');
        }
      }
    );
  }

  return (
    <div className={`min-h-screen transition-all duration-700 ease-in-out py-8 px-4 flex flex-col justify-between ${getThemeClass()}`}>
      <div className="w-full max-w-xl mx-auto">
        {/* Header */}
        <header className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-white/90 mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Simple Weather App</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight flex items-center justify-center gap-3">
            <CloudSun className="w-10 h-10 text-amber-300 drop-shadow-md" />
            Weather Watch
          </h1>
          <p className="text-white/70 text-sm sm:text-base font-medium mt-1">
            Live Global Weather Insights & Atmospheric Metrics
          </p>
        </header>

        {/* Search Bar */}
        <SearchForm
          city={city}
          setCity={setCity}
          handleSearch={handleSearch}
          handleGeolocation={handleGeolocation}
          loading={loading}
        />

        {/* Quick Cities Pill Chips */}
        <QuickCities onSelectCity={(c) => handleSearch(c)} activeCity={activeCity} />

        {/* Error Alert */}
        {error && (
          <div className="mt-6 p-4 rounded-2xl bg-rose-500/20 backdrop-blur-md border border-rose-500/30 text-rose-100 flex items-start gap-3 shadow-xl">
            <AlertCircle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
            <div className="text-sm font-medium leading-relaxed">{error}</div>
          </div>
        )}

        {/* Loading State */}
        {loading && <LoadingSkeleton />}

        {/* Weather Display Card */}
        {!loading && weather && (
          <WeatherCard
            data={weather}
            unit={unit}
            onToggleUnit={handleToggleUnit}
          />
        )}

        {/* Welcome State when no weather is active */}
        {!loading && !weather && !error && (
          <WelcomeState onSelectCity={(c) => handleSearch(c)} />
        )}
      </div>

      {/* Footer */}
      <footer className="text-center text-xs text-white/50 mt-12 font-medium">
       • Powered by OpenWeatherMap API
      </footer>
    </div>
  );
}
