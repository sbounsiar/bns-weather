// WeatherData, ForecastDay

export interface WeatherData {
  name: string; // City name
  sys: {
    country: string; // Country code
    sunrise: number; // Sunrise time (timestamp)
    sunset: number; // Sunset time (timestamp)
  };
  main: {
    temp: number; // Current temperature
    feels_like: number; // Temperature feels like
    humidity: number; // Humidity percentage
    pressure: number; // Atmospheric pressure
  };
  weather: {
    main: string; // e.g., "Clear", "Clouds"
    description: string; // e.g., "clear sky", "few clouds"
    icon: string;
  }[];
  wind: {
    speed: number; // Wind speed
  };
  visibility: number; // Visibility distance
  dt: number; // Timestamp of the weather data
}

export interface ForecastData {
  list: ForecastItem[];
}

export interface ForecastItem {
  dt: number; // Timestamp of the forecast
  main: {
    // Temperature data
    temp: number;
    temp_min: number;
    temp_max: number;
  };
  weather: {
    main: string; // e.g., "Clear", "Clouds"
    description: string; // e.g., "clear sky", "few clouds"
    icon: string;
  }[];
  pop: number; // Probability of precipitation
  sys: {
    // "d" for day, "n" for night
    pod: "d" | "n";
  };
}
