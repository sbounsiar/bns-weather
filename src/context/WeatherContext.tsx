// Shares weather state globally
import React, { createContext, useState } from "react";
import type { WeatherData } from "../types/weather";
import useLocalStorage from "../hooks/useLocalStorage";

// Define the type of our context
interface WeatherContextType {
  weather: WeatherData | null;
  setWeather: React.Dispatch<React.SetStateAction<WeatherData | null>>;
  city: string;
  setCity: React.Dispatch<React.SetStateAction<string>>;
  error: string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  fetchWeather: (city: string) => Promise<void>;
}
// ===TODO:===
// add functions to context for better encapsulation
// fetchWeather()
// clearWeather()
// saveCity()

// Create the context with default values
const WeatherContext = createContext<WeatherContextType | null>(null);

// Create a provider component
export const WeatherProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [city, setCity] = useLocalStorage<string>("city", "");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // Fetch weather data from API
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
  const apiUrl = import.meta.env.VITE_API_URL;

  const fetchWeather = async (city: string) => {
    if (!city.trim()) return;
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `${apiUrl}?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`,
      );
      if (!response.ok) throw new Error("City not found");
      const data: WeatherData = await response.json();
      setWeather(data);
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // Pass the state and setters into provider
  return (
    <WeatherContext.Provider
      value={{
        weather,
        setWeather,
        city,
        setCity,
        error,
        setError,
        loading,
        setLoading,
        fetchWeather,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export default WeatherContext;
