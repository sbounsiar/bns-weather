// Composes all components for the home page
import { useState } from "react";
import SearchBar from "../components/SearchBar";
import useWeather from "../hooks/useWeather";

const HomePage = () => {
  // ===TODO:===
  // <SearchBar />
  // {loading && <Loader />}
  // {error && <ErrorMessage message={error} />}
  // {weather && <WeatherCard />}

  const [theme, setTheme] = useState<"light" | "dark">("light");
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

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <>
      <div data-theme={theme} className="elements-page min-h-screen! p-8!">
        {/* Header with Theme Toggle */}
        <div className="mb-12! relative">
          <button
            onClick={toggleTheme}
            className="btn btn-primary absolute right-0 top-0"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          <h1 className="text-2xl! font-bold!">
            Weather{" "}
            <span className="text-xs font-normal text-slate-400">BNS</span>
          </h1>
        </div>

        {/* Search Bar */}
        <SearchBar />

        {error && <p style={{ color: "red" }}>{error}</p>}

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
