import { Search, LocateFixed, X } from 'lucide-react';

export default function SearchForm({ city, setCity, handleSearch, handleGeolocation, loading }) {
  function handleSubmit(e) {
    e.preventDefault();
    if (city.trim()) {
      handleSearch(city);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/60">
          <Search className="w-5 h-5" />
        </div>

        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search any city (e.g. Tokyo, Paris)..."
          type="text"
          disabled={loading}
          className="w-full rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 pl-11 pr-10 py-3.5 text-white placeholder-white/60 text-sm sm:text-base outline-none focus:border-white focus:bg-white/20 focus:ring-4 focus:ring-white/10 transition-all duration-200 shadow-lg disabled:opacity-60"
        />

        {city && (
          <button
            type="button"
            onClick={() => setCity('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-white/60 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <button
        type="button"
        title="Use Current Location"
        onClick={handleGeolocation}
        disabled={loading}
        className="p-3.5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 text-white hover:bg-white/25 hover:border-white/50 active:scale-95 transition-all duration-200 shadow-lg disabled:opacity-60"
      >
        <LocateFixed className="w-5 h-5" />
      </button>

      <button
        type="submit"
        disabled={loading || !city.trim()}
        className="px-5 py-3.5 rounded-2xl bg-white text-gray-900 font-semibold text-sm sm:text-base hover:bg-white/90 active:scale-95 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Search
      </button>
    </form>
  );
}
