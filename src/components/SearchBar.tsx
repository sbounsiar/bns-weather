// City search input
import { useEffect, useState, type FormEvent } from "react";
import useWeather from "../hooks/useWeather";

const SearchBar = () => {
  const { fetchWeather, city, setCity, weather, loading } = useWeather();
  const [query, setQuery] = useState("");

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    fetchWeather(query.trim());
    setCity(query.trim());
  };

  // Fetch weather for the default city once on component mount
  useEffect(() => {
    if (!weather && !loading) {
      fetchWeather(city);
    }
  }, []);

  // Clear Input after successful weather updates
  useEffect(() => {
    if (weather) {
      setQuery("");
    }
  }, [weather]);

  return (
    <form onSubmit={handleSearch}>
      <div className="flex items-center! gap-3!">
        <input
          type="text"
          value={query}
          placeholder="Enter city..."
          className="input flex-1!"
          onChange={(e) => setQuery(e.target.value)}
          disabled={loading}
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
