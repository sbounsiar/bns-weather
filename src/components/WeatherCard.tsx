// Current temp, condition, icon
import useWeather from "../hooks/useWeather";
import { formatFullDate } from "../utils/formatDate";
import getWeatherIcon from "../utils/getWeatherIcon";
import { Thermometer } from "lucide-react";

const WeatherCard = () => {
  const { weather, unit } = useWeather();
  // Get weather icon depending on condition
  if (!weather) return null;
  const isNight =
    weather.dt < weather.sys.sunrise || weather.dt > weather.sys.sunset;
  const condition = weather.weather[0].main;
  const { Icon, colorClass } = getWeatherIcon(condition, isNight);

  // change icon color based on thresholds. For example, if humidity is above 80%, use a more intense blue color.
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
    <div className="glass center-col mt-6! mb-6!">
      {/* City Name */}
      <h3 className="text-2xl! font-semibold! mb-2!">
        {weather.name}, {weather.sys.country}
      </h3>
      {/* Date */}
      <p className="opacity-90!">{formatFullDate(weather.dt)}</p>
      {/* Weather Icon */}
      <Icon className={`h-26 w-26 ${colorClass} drop-shadow-md! mt-3! mb-3!`} />
      {/* Temperature */}
      <div className="text-3xl! font-bold!">
        {Math.round(weather.main.temp)}°{unit === "metric" ? "C" : "F"}
      </div>
      {/* Weather Condition */}
      <p className="capitalize! text-xl!">{weather.weather[0].description}</p>
      {/* Feels like */}
      <div className="flex items-center gap-2">
        <Thermometer className={`h-5 w-5 ${temperatureColor}`} />
        <p className="opacity-90!">
          Feels like {Math.round(weather.main.feels_like)}°
          {unit === "metric" ? "C" : "F"}
        </p>
      </div>
    </div>
  );
};

export default WeatherCard;
