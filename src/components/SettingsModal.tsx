// Settings modal component

import { useTheme } from "../hooks/useTheme";
import { Sun, Moon, X } from "lucide-react";
import useWeather from "../hooks/useWeather";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal = ({ isOpen, onClose }: SettingsModalProps) => {
  const { theme, toggleTheme } = useTheme();
  const { unit, setUnit, city, fetchWeather, fetchWeatherByCoords, loading } =
    useWeather();

  // Handle temperature unit change and refetch weather data
  const handleUnitChange = async (newUnit: "metric" | "imperial") => {
    setUnit(newUnit);
    if (city) {
      await fetchWeather(city, newUnit);
    }
  };

  // Handle location change and refetch weather data
  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported");
      return;
    }
    // Get user's current position and fetch weather data based on coordinates
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        // Fetch weather data based on user's current coordinates
        await fetchWeatherByCoords(latitude, longitude);
        // Close the modal after fetching weather data
        onClose();
      },
      (error) => {
        console.error(error);
        alert("Unable to retrieve location");
      },
    );
  };

  // Don't render the modal if it's not open
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="glass relative p-6 rounded-xl flex flex-col gap-4 w-[85vw] sm:w-80"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-bold! mb-2!">Settings</h2>

        <h4>Select Theme</h4>
        <div className="flex gap-2 mb-2!">
          <button
            disabled={theme !== "dark"}
            onClick={toggleTheme}
            className="btn btn-glass btn-option transition-all"
          >
            <Sun size={20} />
          </button>
          <button
            disabled={theme === "dark"}
            onClick={toggleTheme}
            className="btn btn-glass btn-option transition-all"
          >
            <Moon size={20} />
          </button>
        </div>

        <h4>Temperature Unit</h4>
        <div className="flex gap-2 mb-2!">
          <button
            disabled={unit === "metric"}
            onClick={() => handleUnitChange("metric")}
            className="btn btn-glass btn-option transition-all"
          >
            °C
          </button>
          <button
            disabled={unit === "imperial"}
            onClick={() => handleUnitChange("imperial")}
            className="btn btn-glass btn-option transition-all"
          >
            °F
          </button>
        </div>

        <h4>Location</h4>
        <div className="flex gap-2 mb-2!">
          <button
            onClick={handleLocateMe}
            className="btn btn-glass transition-all"
            disabled={loading}
          >
            {loading ? "Locating..." : "Locate Me"}
          </button>
        </div>

        <button
          className="btn btn-option absolute right-2 top-2"
          onClick={onClose}
        >
          <X size={25} />
        </button>
      </div>
    </div>
  );
};

export default SettingsModal;
