// Humidity, wind, UV index, etc.
import { Wind, Droplets, Gauge, Eye } from "lucide-react";
import useWeather from "../hooks/useWeather";

const WeatherDetail = () => {
  const { weather } = useWeather();

  // change icon color based on thresholds. For example, if humidity is above 80%, use a more intense blue color.
  if (!weather) return null;
  const humidityColor =
    weather.main.humidity >= 80
      ? "text-blue-600 dark:text-blue-300"
      : "text-slate-500 dark:text-slate-300";
  const windColor =
    weather.wind.speed >= 10
      ? "text-sky-600 dark:text-sky-300"
      : "text-slate-500 dark:text-slate-300";

  return (
    <div className="grid grid-cols-2! lg:grid-cols-4! gap-2!">
      {/* Wind Speed */}
      <div key={1} className="stat-box">
        <div className="stat-value">
          <div className="flex items-center gap-2">
            <Wind className={`h-5 w-5 ${windColor}`} />
            <span>{weather.wind.speed} m/s</span>
          </div>
        </div>
        <div className="stat-label">Wind speed</div>
      </div>

      {/* Humidity */}
      <div key={2} className="stat-box">
        <div className="stat-value">
          <div className="flex items-center gap-2">
            <Droplets className={`h-5 w-5 ${humidityColor}`} />
            <span>{weather.main.humidity}%</span>
          </div>
        </div>
        <div className="stat-label">Humidity</div>
      </div>

      {/* Visibility */}
      <div key={4} className="stat-box">
        <div className="stat-value">
          <div className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-indigo-500 dark:text-indigo-300" />
            <span>{(weather.visibility / 1000).toFixed(1)} km</span>
          </div>
        </div>
        <div className="stat-label">Visibility</div>
      </div>

      {/* Pressure */}
      <div key={3} className="stat-box">
        <div className="stat-value">
          <div className="flex items-center gap-2">
            <Gauge className="h-5 w-5 text-purple-500 dark:text-purple-300" />
            <span>{weather.main.pressure} hPa</span>
          </div>
        </div>
        <div className="stat-label">Pressure</div>
      </div>
    </div>
  );
};

export default WeatherDetail;
