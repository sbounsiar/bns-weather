// Shares weather state globally
import React, { createContext, useState } from "react";
import type { WeatherData, ForecastData, ForecastItem } from "../types/weather";
import useLocalStorage from "../hooks/useLocalStorage";

// Define the temperature unit type
type TemperatureUnit = "metric" | "imperial";

// Define the type of our context
interface WeatherContextType {
  // For current weather data
  weather: WeatherData | null;
  setWeather: React.Dispatch<React.SetStateAction<WeatherData | null>>;
  // For forecast data
  forecast: ForecastItem[];
  setForecast: React.Dispatch<React.SetStateAction<ForecastItem[]>>;
  city: string;
  setCity: React.Dispatch<React.SetStateAction<string>>;
  unit: TemperatureUnit;
  setUnit: React.Dispatch<React.SetStateAction<TemperatureUnit>>;
  error: string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  fetchWeather: (city: string, selectedUnit?: TemperatureUnit) => Promise<void>;
  fetchWeatherByCoords: (lat: number, lon: number) => Promise<void>;
}

// Create the context with default values
const WeatherContext = createContext<WeatherContextType | null>(null);

// Create a provider component
export const WeatherProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastItem[]>([]);
  const [city, setCity] = useLocalStorage<string>("city", "");
  const [unit, setUnit] = useLocalStorage<TemperatureUnit>("unit", "metric");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // Fetch weather data from API
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
  const apiUrl = "https://api.openweathermap.org/data/2.5/weather";
  const forecastApiUrl = "https://api.openweathermap.org/data/2.5/forecast";

  // Fetch current weather data
  const fetchWeather = async (city: string, selectedUnit?: TemperatureUnit) => {
    if (!city.trim()) return;
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `${apiUrl}?q=${encodeURIComponent(city)}&units=${selectedUnit || unit}&appid=${apiKey}`,
      );
      if (!response.ok) throw new Error("City not found");
      const data: WeatherData = await response.json();
      setWeather(data);
      setCity(data.name); // Save successful search to localStorage
      await fetchForecast(city, selectedUnit);
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch 5-day forecast data
  const fetchForecast = async (
    city: string,
    selectedUnit?: TemperatureUnit,
  ) => {
    const response = await fetch(
      `${forecastApiUrl}?q=${encodeURIComponent(city)}&units=${selectedUnit || unit}&appid=${apiKey}`,
    );
    if (!response.ok) throw new Error("Forecast not available");
    const data: ForecastData = await response.json();
    // Keep one entry every 24 hours (8 intervals × 3 hours)
    const dailyForecast = data.list.filter((_, index) => index % 8 === 0);
    setForecast(dailyForecast);
  };

  // Fetch weather by geographic coordinates
  const fetchWeatherByCoords = async (lat: number, lon: number) => {
    setError("");
    setLoading(true);
    try {
      const response = await fetch(
        `${apiUrl}?lat=${lat}&lon=${lon}&units=${unit}&appid=${apiKey}`,
      );
      if (!response.ok) {
        throw new Error("Location weather unavailable");
      }
      const data: WeatherData = await response.json();
      setWeather(data);
      setCity(data.name);
      await fetchForecastByCoords(lat, lon);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // Fetch forecast by geographic coordinates
  const fetchForecastByCoords = async (lat: number, lon: number) => {
    const response = await fetch(
      `${forecastApiUrl}?lat=${lat}&lon=${lon}&units=${unit}&appid=${apiKey}`,
    );
    if (!response.ok) {
      throw new Error("Forecast not available");
    }
    const data: ForecastData = await response.json();
    const dailyForecast = data.list.filter((_, index) => index % 8 === 0);
    setForecast(dailyForecast);
  };

  // Pass the state and setters into provider
  return (
    <WeatherContext.Provider
      value={{
        weather,
        setWeather,
        forecast,
        setForecast,
        city,
        setCity,
        unit,
        setUnit,
        error,
        setError,
        loading,
        setLoading,
        fetchWeather,
        fetchWeatherByCoords,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export default WeatherContext;
