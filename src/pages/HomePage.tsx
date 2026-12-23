// Composes all components for the home page
import SearchBar from "../components/SearchBar";
import useWeather from "../hooks/useWeather";
import ErrorMessage from "../components/ErrorMessage";
import Header from "../components/Header";
import { useTheme } from "../hooks/useTheme";
import WeatherCard from "../components/WeatherCard";
import { getWeatherBackgroundColor } from "../utils/getWeatherBackground";
import WeatherDetail from "../components/WeatherDetail";
import ForecastList from "../components/ForecastList";
import { useState } from "react";
import SettingsModal from "../components/SettingsModal";
import LoadingSkeleton from "../components/LoadingSkeleton";

const HomePage = () => {
  const { weather, forecast, error, loading } = useWeather();
  const { theme } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Determine background color based on weather condition
  const backgroundColor = weather
    ? getWeatherBackgroundColor(weather.weather[0].main)
    : "var(--weather-bg-default)";
  console.log("Background:", backgroundColor);

  return (
    <>
      <div
        data-theme={theme}
        className="elements-page min-h-screen p-8"
        style={{
          backgroundColor,
        }}
      >
        {/* Header with Theme Toggle */}
        <Header setIsModalOpen={setIsModalOpen} />

        {/* Settings */}
        <SettingsModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />

        {/* Search Bar */}
        <SearchBar />

        {loading ? (
          // Show loading skeleton when loading
          <LoadingSkeleton />
        ) : error ? (
          // Show error message if there's an error
          <ErrorMessage />
        ) : weather ? (
          <>
            {/* Show weather cards and details if weather data is available */}
            {weather && <WeatherCard />}
            {weather && <WeatherDetail />}
            {forecast.length > 0 && <ForecastList />}
          </>
        ) : null}

        {/* Footer */}
        <footer className="mt-12 border-t border-white/20 py-5 text-center text-sm text-(--text-muted)">
          <p>© {new Date().getFullYear()} sbounsiar. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
};

export default HomePage;
