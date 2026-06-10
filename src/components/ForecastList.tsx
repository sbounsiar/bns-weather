// 5 day horizontal forecast
import useWeather from "../hooks/useWeather";
import { formatDay } from "../utils/formatDate";
import getWeatherIcon from "../utils/getWeatherIcon";

const ForecastList = () => {
  const { forecast, unit } = useWeather();

  if (forecast.length === 0) return null;

  // ===TODO:===
  // enhance temperature average

  return (
    <div className="glass mt-6! mb-6! grid grid-cols-5! gap-0!">
      {forecast.map((item) => {
        // Determine whether this forecast item is day or night
        const isNight = item.sys.pod === "n";
        // Get the weather condition for this specific item
        const condition = item.weather[0].main;
        // Select the appropriate icon and color
        const { Icon, colorClass } = getWeatherIcon(condition, isNight);

        return (
          <div key={item.dt} className="stat-box-grid">
            <div className="stat-label">{formatDay(item.dt)}</div>
            <Icon
              className={`h-6 w-6 sm:h-10 sm:w-10 mt-2! mb-2! ${colorClass} drop-shadow-md`}
            />
            <div className="stat-label">
              {Math.round(item.main.temp)}°{unit === "metric" ? "C" : "F"}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ForecastList;
