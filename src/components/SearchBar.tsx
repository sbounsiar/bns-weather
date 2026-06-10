// City search input
import { useCallback, useEffect, useState, type FormEvent } from "react";
import useWeather from "../hooks/useWeather";
import type { CitySuggestion } from "../types/geocoding";

const SearchBar = () => {
  const { fetchWeather, city, setCity, weather, loading } = useWeather();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<CitySuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Geocoding API details
  const geoApiUrl = import.meta.env.VITE_GEO_API_URL;
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  // Fetch city suggestions from geocoding API
  const fetchSuggestions = useCallback(
    async (value: string) => {
      if (value.trim().length < 2) {
        setSuggestions([]);
        return;
      }
      // Fetch city suggestions from geocoding API
      try {
        const response = await fetch(
          `${geoApiUrl}?q=${encodeURIComponent(value)}&limit=5&appid=${apiKey}`,
        );
        // Check if response is OK
        if (!response.ok) {
          throw new Error("Failed to fetch suggestions");
        }
        const data = await response.json();
        // Update suggestions and show dropdown
        setSuggestions(data);
        setShowSuggestions(true);
      } catch (error) {
        console.error(error);
      }
    },
    [geoApiUrl, apiKey],
  );

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    // Prevent empty searches
    if (!query.trim()) return;
    // Fetch weather for the selected city and save it to localStorage
    fetchWeather(query.trim());
    setCity(query.trim());
    // Clear suggestions after search
    setSuggestions([]);
    setShowSuggestions(false);
  };

  // Fetch weather for the default city once on component mount
  useEffect(() => {
    if (!weather && !loading) {
      fetchWeather(city);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Clear Input after successful weather updates
  useEffect(() => {
    if (weather) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery("");
    }
  }, [weather]);

  // Debounce city suggestions to avoid excessive API calls
  useEffect(() => {
    if (!query.trim()) return;
    // Set a timer to fetch suggestions after user stops typing for 300ms
    const timer = setTimeout(() => {
      fetchSuggestions(query);
    }, 300);
    // Clear the timer if the query changes before 300ms
    return () => clearTimeout(timer);
  }, [query, fetchSuggestions]);

  return (
    <form onSubmit={handleSearch}>
      <div className="flex items-center! gap-3!">
        <div className="relative flex-1">
          <input
            type="text"
            value={query}
            placeholder="Enter city..."
            className="input flex-1!"
            onChange={(e) => {
              const value = e.target.value;
              //
              setQuery(value);
              // Hide suggestions if input is cleared
              if (!value.trim()) {
                setSuggestions([]);
                setShowSuggestions(false);
              }
            }}
            disabled={loading}
          />
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 glass z-50">
              {suggestions.map((city) => (
                <button
                  key={`${city.name}-${city.lat}-${city.lon}`}
                  type="button"
                  className="w-full text-left p-3 hover:bg-white/20 transition"
                  onClick={() => {
                    setQuery(city.name);
                    setCity(city.name);
                    fetchWeather(city.name);
                    setSuggestions([]);
                    setShowSuggestions(false);
                  }}
                >
                  {city.name}
                  {city.state && `, ${city.state}`}, {city.country}
                </button>
              ))}
            </div>
          )}
        </div>
        <button type="submit" className="btn btn-glass" disabled={loading}>
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
