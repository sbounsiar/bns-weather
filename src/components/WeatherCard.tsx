// Current temp, condition, icon
import useWeather from "../hooks/useWeather";
import LoadingSkeleton from "./LoadingSkeleton";

// ===TODO:===
// format date/time to local timezone of the city

const WeatherCard = () => {
  const { weather, loading } = useWeather();
  const current = new Date();
  const date = `${current.getDate()}/${current.getMonth() + 1}/${current.getFullYear()}`;

  // Show skeleton while loading or if weather data is not available
  if (loading || !weather) {
    return <LoadingSkeleton />;
  }

  // ===TODO:===
  // Double-check the loading mecanism between HomePage and WeatherCard

  return (
    <div className="glass center-col mt-8! mb-8!">
      <h3 className="text-2xl! font-semibold! mb-2!">
        {weather.name}, {weather.sys.country}
      </h3>
      <p className="opacity-90! mb-2!">{date}</p>
      <img
        src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`}
        alt="weather icon"
        className="mb-2!"
      />
      <div className="text-3xl! font-bold! mb-2!">{weather.main.temp}°C</div>
      <p>Weather: {weather.weather[0].description}</p>
      <p className="opacity-90! mb-2!">
        Feels like {weather.main.feels_like}°C
      </p>
    </div>
  );
};

export default WeatherCard;
