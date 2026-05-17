// Current temp, condition, icon
import useWeather from "../hooks/useWeather";
import getWeatherIcon from "../utils/getWeatherIcon";
import LoadingSkeleton from "./LoadingSkeleton";
import { Wind, Droplets, Thermometer, Gauge, Eye } from "lucide-react";

// ===TODO:===
// format date/time to local timezone of the city
// SIMPLIFY: Only show the most relevant info (temp, condition, icon) and move the rest to a "Details" section that can be toggled open/close. This will make the card cleaner and less overwhelming at first glance.

const WeatherCard = () => {
  const { weather, loading } = useWeather();
  // Format date as DD/MM/YYYY
  const current = new Date();
  const date = `${current.getDate()}/${current.getMonth() + 1}/${current.getFullYear()}`;
  // Get weather icon depending on condition
  if (!weather) return null;
  const isNight =
    weather.dt < weather.sys.sunrise || weather.dt > weather.sys.sunset;
  const condition = weather.weather[0].main;
  const { Icon, colorClass } = getWeatherIcon(condition, isNight);

  // Show skeleton while loading or if weather data is not available
  if (loading || !weather) {
    return <LoadingSkeleton />;
  }

  // change the icon color based on thresholds. For example, if humidity is above 80%, use a more intense blue color.
  const humidityColor =
    weather.main.humidity >= 80
      ? "text-blue-600 dark:text-blue-300"
      : "text-slate-500 dark:text-slate-300";
  const windColor =
    weather.wind.speed >= 10
      ? "text-sky-600 dark:text-sky-300"
      : "text-slate-500 dark:text-slate-300";
  const temp = Math.round(weather.main.temp);
  const temperatureColor =
    temp < 5
      ? "text-cyan-500 dark:text-cyan-300"
      : temp < 16
        ? "text-sky-500 dark:text-sky-300"
        : temp < 26
          ? "text-emerald-500 dark:text-emerald-300"
          : temp < 35
            ? "text-amber-500 dark:text-amber-300"
            : "text-rose-500 dark:text-rose-300";

  // ===TODO:===
  // Double-check the loading mecanism between HomePage and WeatherCard

  return (
    <div className="glass center-col mt-8! mb-8!">
      <h3 className="text-2xl! font-semibold! mb-2!">
        {weather.name}, {weather.sys.country}
      </h3>
      <p className="opacity-90! mb-2!">{date}</p>
      {/* <img
        src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`}
        alt="weather icon"
        className="mb-2!"
      /> */}
      <Icon className={`h-26 w-26 ${colorClass} drop-shadow-md`} />
      <div className="text-2xl! font-bold! mt-2! mb-2!">
        {Math.round(weather.main.temp)}°C
      </div>
      <p>Weather: {weather.weather[0].description}</p>
      {/* Feels like */}
      <div className="flex items-center gap-2">
        <Thermometer className={`h-5 w-5 ${temperatureColor}`} />
        <p className="opacity-90!">
          Feels like {Math.round(weather.main.feels_like)}°C
        </p>
      </div>
      {/* Wind Speed */}
      <div className="flex items-center gap-2">
        <Wind className={`h-5 w-5 ${windColor}`} />
        <span>{weather.wind.speed} m/s</span>
      </div>
      {/* Humidity */}
      <div className="flex items-center gap-2">
        <Droplets className={`h-5 w-5 ${humidityColor}`} />
        <span>{weather.main.humidity}%</span>
      </div>
      {/* Pressure */}
      <div className="flex items-center gap-2">
        <Gauge className="h-5 w-5 text-purple-500 dark:text-purple-300" />
        <span>{weather.main.pressure} hPa</span>
      </div>

      {/* Visibility */}
      <div className="flex items-center gap-2">
        <Eye className="h-5 w-5 text-indigo-500 dark:text-indigo-300" />
        <span>{(weather.visibility / 1000).toFixed(1)} km</span>
      </div>
    </div>
  );
};

export default WeatherCard;
