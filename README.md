# 🌤️ Weather Watch — Real-Time Weather Intelligence

> A modern, glassmorphic React weather web application featuring live global forecasts, dynamic ambient themes, detailed atmospheric metrics, unit toggling, and geolocation integration.

---

## ✨ Features

- **🎨 Ambient Glassmorphism Design**: Frosted glass UI cards with adaptive color themes that dynamically respond to live weather conditions (Sunny, Night, Cloudy, Rainy, Stormy, Snowy).
- **📊 Comprehensive Weather Metrics**: High-density metrics grid displaying:
  - 🌡️ **Feels Like Temperature**
  - 💧 **Humidity Percentage**
  - 💨 **Wind Speed & Direction** (`m/s` or `mph`)
  - ⏲️ **Atmospheric Pressure** (`hPa`)
  - 👁️ **Visibility Range** (`km`)
  - ⬆️ **Daily Min / Max Temperature Range**
- **🔄 Dual Unit Switcher**: Toggle seamlessly between **Metric (°C)** and **Imperial (°F)** measurements.
- **📍 One-Tap Geolocation**: Auto-detect your local weather using browser location services.
- **⚡ Quick City Selection Chips**: One-click exploration buttons for popular global hubs (London 🇬🇧, New York 🇺🇸, Tokyo 🇯🇵, Paris 🇫🇷, Dubai 🇦🇪, Sydney 🇦🇺).
- **💀 Polished UX & Feedback**: Includes glassmorphism shimmer skeletons during data fetching and user-friendly error alerts.

---

## 🛠️ Tech Stack & Architecture

- **Core**: [React 19](https://react.dev/), [JavaScript (ES6+)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **API Provider**: [OpenWeatherMap Current Weather API](https://openweathermap.org/api)

### 📁 Project Architecture

```text
weather-watch/
├── public/
├── src/
│   ├── components/
│   │   ├── SearchForm.jsx        # Glassmorphic search input with location & clear buttons
│   │   ├── QuickCities.jsx       # Popular city selection chips
│   │   ├── WeatherCard.jsx       # Hero card with graphic, temp display & unit toggle
│   │   ├── WeatherDetails.jsx    # 6-card metric grid (feels like, wind, humidity, etc.)
│   │   ├── WelcomeState.jsx      # Initial hero empty state with featured cities
│   │   └── LoadingSkeleton.jsx   # Animated shimmer loading skeleton
│   ├── services/
│   │   └── weather.js            # OpenWeather API fetch service (by city name & lat/lon coords)
│   ├── App.jsx                   # Main state container & dynamic theme orchestrator
│   ├── main.jsx                  # React application root
│   └── index.css                 # Custom glassmorphic utilities & theme gradients
├── .env                          # API Key environment variable
├── package.json
└── README.md
```

---

## 🚀 Getting Started

Follow these instructions to set up and run **Weather Watch** on your local machine.

### 📋 Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### 📥 Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/wasifibnharun/weather-watch.git
   cd weather-watch
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   VITE_WEATHER_API_KEY=your_openweathermap_api_key_here
   ```
   *(Get a free API key from [OpenWeatherMap](https://home.openweathermap.org/users/sign_up))*

4. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser to view the app!

---

## 📦 Scripts

- `npm run dev` — Launch Vite dev server with hot module replacement (HMR)
- `npm run build` — Compile production bundle to `dist/`
- `npm run preview` — Locally preview the production build

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
