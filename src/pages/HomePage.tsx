// Composes all components for the home page
import useWeather from "../hooks/useWeather";

const HomePage = () => {
  // ===TODO:===
  // <SearchBar />
  // {loading && <Loader />}
  // {error && <ErrorMessage />}
  // {weather && <WeatherCard />}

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

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await fetchWeather(city);
  };

  return (
    <div style={{ padding: "20px" }}>
      <form onSubmit={handleSearch}>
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
