// Composes all components for the home page

import { useState } from "react";
import type { WeatherData } from "../types/weather";

const HomePage = () => {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
  const apiUrl = import.meta.env.VITE_API_URL;

  const fetchWeather = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!city) return;

    setLoading(true);
    try {
      const response = await fetch(
        `${apiUrl}?q=${city}&units=metric&appid=${apiKey}`,
      );
      if (!response.ok) throw new Error("City not found");

      const data = await response.json();
      console.log(data);
      setWeather(data);
      setError("");
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <form onSubmit={fetchWeather}>
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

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
  );
};

export default HomePage;
