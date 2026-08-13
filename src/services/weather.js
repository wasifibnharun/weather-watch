const BASE = 'https://api.openweathermap.org/data/2.5/weather';
const KEY = import.meta.env.VITE_WEATHER_API_KEY;

export async function getWeather(city, unit = 'metric') {
  if (!city || !city.trim()) throw new Error('Please enter a city name');
  const response = await fetch(`${BASE}?q=${encodeURIComponent(city.trim())}&units=${unit}&appid=${KEY}`);
  if (!response.ok) {
    if (response.status === 401) throw new Error('Invalid API key configuration');
    if (response.status === 404) throw new Error(`City "${city}" not found. Please try another location.`);
    if (response.status === 500) throw new Error('OpenWeather server error. Try again later.');
    throw new Error('Failed to fetch weather data. Check your connection.');
  }
  return response.json();
}

export async function getWeatherByCoords(lat, lon, unit = 'metric') {
  const response = await fetch(`${BASE}?lat=${lat}&lon=${lon}&units=${unit}&appid=${KEY}`);
  if (!response.ok) {
    throw new Error('Unable to retrieve weather for your current location.');
  }
  return response.json();
}