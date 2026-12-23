# 🌤️ BNS Weather

A responsive weather application built with React, TypeScript, and Tailwind CSS. Search for cities, check current weather conditions, and explore forecasts with a clean and intuitive interface.

**[Live Demo](https://bns-weather.netlify.app/)**

## ✨ Features

- **Current Weather:** View temperature, weather conditions, and detailed weather information.
- **City Search:** Search for cities with autocomplete suggestions.
- **Keyboard Navigation:** Navigate search suggestions using your keyboard.
- **Geolocation:** Get weather information for your current location.
- **Weather Forecast:** View the upcoming 5-day forecast.
- **Temperature Units:** Switch between Celsius and Fahrenheit.
- **Theme Switching:** Choose between light and dark themes.
- **Settings Page:** Manage temperature units and theme preferences.
- **Dynamic Backgrounds:** Background colors adapt to current weather conditions.
- **Responsive Design:** Optimized for desktop and mobile devices.
- **Persistent Preferences:** Remember your selected city, temperature unit, and theme across sessions.
- **Loading & Error States:** Clear feedback while fetching weather data or when something goes wrong.

## 🛠️ Tech Stack

- **React** – UI development
- **TypeScript** – Static typing
- **Vite** – Development server and build tool
- **Tailwind CSS** – Styling
- **React Router** – Client-side routing
- **Lucide React** – Icons
- **OpenWeather API** – Current weather, forecast, and city geocoding
- **Browser Geolocation API** – Detecting the user's current location
- **localStorage** – Persisting user preferences

## 📸 Screenshots

| Homepage                                                 | Dark Mode                                                  |
| -------------------------------------------------------- | ---------------------------------------------------------- |
| ![BNS Weather Homepage](./docs/screenshots/homepage.png) | ![BNS Weather Dark mode](./docs/screenshots/dark-mode.png) |

| Settings                                                 | Mobile View                                                    |
| -------------------------------------------------------- | -------------------------------------------------------------- |
| ![BNS Weather Settings](./docs/screenshots/settings.png) | ![BNS Weather Mobile view](./docs/screenshots/mobile-view.png) |

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- An [OpenWeather API key](https://openweathermap.org/api)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/sbounsiar/bns-weather
   ```

2. Navigate to the project directory:

   ```bash
   cd bns-weather
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create your environment file by copying the example:

   ```bash
   cp .env.example .env
   ```

   Then open `.env` and replace `your_api_key_here` with your own OpenWeather API key:

   ```env
   VITE_WEATHER_API_KEY=your_api_key_here
   VITE_WEATHER_API_URL=https://api.openweathermap.org/data/2.5/weather
   VITE_FORECAST_API_URL=https://api.openweathermap.org/data/2.5/forecast
   VITE_GEO_API_URL=https://api.openweathermap.org/geo/1.0/direct
   ```

   **Important:** Never commit your real `.env` file. `VITE_` variables are bundled into the client, so the key is visible in the deployed app.

5. Start the development server:

   ```bash
   npm run dev
   ```

   Open the local URL displayed in your terminal.

### Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Build the application for production |
| `npm run lint`    | Run ESLint checks                    |
| `npm run preview` | Preview the production build locally |

## 🌐 Deployment

Deployed on [Netlify](https://www.netlify.com/).

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
