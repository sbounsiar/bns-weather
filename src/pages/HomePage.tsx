// Composes all components for the home page
import { useState } from "react";
import SearchBar from "../components/SearchBar";
import useWeather from "../hooks/useWeather";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import Header from "../components/Header";
import { useTheme } from "../hooks/useTheme";

const HomePage = () => {
  // ===TODO:===
  // <SearchBar />
  // {loading && <Loader />}
  // {error && <ErrorMessage message={error} />}
  // {weather && <WeatherCard />}

  const { theme } = useTheme();
  const {
    weather,
    setWeather,
    city,
    setCity,
    error,
    setError,
    loading,
    setLoading,
    fetchWeather,
  } = useWeather();

  return (
    <>
      <div data-theme={theme} className="elements-page min-h-screen! p-8!">
        {/* Header with Theme Toggle */}
        <Header />

        {/* Search Bar */}
        <SearchBar />

        {/* Loading Spinner */}
        {loading && <LoadingSpinner />}

        {/* Error Message */}
        {error && <ErrorMessage />}

        {weather && (
          <div className="bg-yellow-50">
            <h3>
              {weather.name}, {weather.sys.country}
            </h3>
            <p>Temp: {weather.main.temp}°C</p>
            <p>Weather: {weather.weather[0].description}</p>
            <img
              src={`https://openweathermap.org/img/w/${weather.weather[0].icon}.png`}
              alt="weather icon"
            />
          </div>
        )}
      </div>
    </>
  );
};

export default HomePage;
