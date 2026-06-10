// Composes all components for the home page
import SearchBar from "../components/SearchBar";
import useWeather from "../hooks/useWeather";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import Header from "../components/Header";
import { useTheme } from "../hooks/useTheme";
import WeatherCard from "../components/WeatherCard";
import { getWeatherBackgroundColor } from "../utils/getWeatherBackground";
import WeatherDetail from "../components/WeatherDetail";
import ForecastList from "../components/ForecastList";
import { useState } from "react";
import SettingsModal from "../components/SettingsModal";

const HomePage = () => {
  const { weather, forecast, error, loading } = useWeather();
  const { theme } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Determine background color based on weather condition
  const backgroundColor = weather
    ? getWeatherBackgroundColor(weather.weather[0].main)
    : "var(--weather-bg-default)";

  return (
    <>
      <div
        data-theme={theme}
        className="elements-page min-h-screen p-8"
        style={
          {
            "--color-bg-base": backgroundColor,
          } as React.CSSProperties
        }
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

        {/* Loading Spinner */}
        {loading && <LoadingSpinner />}

        {/* Error Message */}
        {error && <ErrorMessage />}

        {weather && <WeatherCard />}

        {weather && <WeatherDetail />}

        {forecast.length > 0 && <ForecastList />}
      </div>
    </>
  );
};

export default HomePage;
