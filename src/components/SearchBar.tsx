// City search input
import {
  useCallback,
  useEffect,
  useState,
  useRef,
  type FormEvent,
} from "react";
import useWeather from "../hooks/useWeather";
import type { CitySuggestion } from "../types/geocoding";

const SearchBar = () => {
  const {
    fetchWeather,
    fetchWeatherByCoords,
    city,
    setCity,
    weather,
    loading,
  } = useWeather();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<CitySuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<number | null>(null);
  const abortController = useRef<AbortController | null>(null);

  // Geocoding API details
  const geoApiUrl = "https://api.openweathermap.org/geo/1.0/direct";
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  // Fetch city suggestions from geocoding API
  const fetchSuggestions = useCallback(
    async (value: string) => {
      // Cancel previous request
      abortController.current?.abort();
      const controller = new AbortController();
      abortController.current = controller;
      // Don't fetch suggestions for very short queries to reduce API calls
      if (value.trim().length < 2) {
        setSuggestions([]);
        return;
      }
      // Fetch city suggestions from geocoding API
      try {
        const response = await fetch(
          `${geoApiUrl}?q=${encodeURIComponent(value)}&limit=5&appid=${apiKey}`,
          {
            signal: controller.signal,
          },
        );
        // Handle non-OK responses
        if (!response.ok) {
          const message = await response.text();
          throw new Error(`Suggestions error: ${response.status} ${message}`);
        }
        // Parse the response as JSON
        const data = await response.json();
        // Only update state if this request wasn't cancelled
        if (!controller.signal.aborted) {
          setSuggestions(data);
          setActiveIndex(-1);
          setShowSuggestions(true);
        }
      } catch (error) {
        // Ignore aborted requests
        if (error instanceof Error && error.name !== "AbortError") {
          console.error(error);
        }
      }
    },
    [geoApiUrl, apiKey],
  );

  // Centralize the selection logic
  const selectCity = (city: CitySuggestion) => {
    setQuery(city.name); // Update the input field
    setCity(city.name); // Update the global state
    fetchWeatherByCoords(city.lat, city.lon); // Perform the API call
    // Clear the UI
    setSuggestions([]);
    setActiveIndex(-1);
    setShowSuggestions(false);
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    abortController.current?.abort();
    // If there are suggestions, select the first one. This allows users to press Enter to select the top suggestion.
    if (suggestions.length > 0) {
      // If an active suggestion is highlighted, select that one. Otherwise, select the first suggestion.
      const selected =
        activeIndex >= 0 ? suggestions[activeIndex] : suggestions[0];
      selectCity(selected);
      return;
    }
    // If no suggestions, perform a search with the raw query. This allows users to type a full city name and press Enter without selecting from suggestions.
    fetchWeather(query.trim());
    // Close dropdown
    setSuggestions([]);
    setShowSuggestions(false);
    setActiveIndex(-1);
  };

  // Handle keyboard navigation in suggestions dropdown
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!suggestions.length) return;
    // Handle keyboard navigation in suggestions dropdown
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        // Move down the list, wrapping to the top if at the end
        setActiveIndex((prev) =>
          prev < suggestions.length - 1 ? prev + 1 : 0,
        );
        break;
      // Move up the list, wrapping to the bottom if at the top
      case "ArrowUp":
        e.preventDefault();
        // Move up the list, wrapping to the bottom if at the top
        setActiveIndex((prev) =>
          prev > 0 ? prev - 1 : suggestions.length - 1,
        );
        break;
      // Select the active suggestion on Enter
      case "Enter": {
        if (activeIndex >= 0) {
          e.preventDefault();
          selectCity(suggestions[activeIndex]);
        }
        break;
      }
      // Close suggestions on Escape
      case "Escape":
        setShowSuggestions(false);
        setActiveIndex(-1);
        break;
    }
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
    // Set a timer to fetch suggestions after the user stops typing for 300ms
    debounceRef.current = window.setTimeout(() => {
      fetchSuggestions(query);
    }, 300);
    // Clear the timer if the query changes before the timer completes
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [query, fetchSuggestions]);

  // Close suggestions dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
        setActiveIndex(-1);
      }
    };
    // Add event listener to detect clicks outside the search component
    document.addEventListener("mousedown", handleClickOutside);
    // Clean up the event listener on component unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <form onSubmit={handleSearch}>
      <div className="flex items-center! gap-3!">
        <div className="relative flex-1" ref={searchRef}>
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
                setActiveIndex(-1);
              }
            }}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 glass z-50">
              {suggestions.map((city, index) => (
                <button
                  key={`${city.name}-${city.lat}-${city.lon}`}
                  type="button"
                  className={`w-full text-left p-3 transition ${index === activeIndex ? "bg-white/20" : "hover:bg-white/20"}`}
                  onClick={() => selectCity(city)}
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
