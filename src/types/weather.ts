// WeatherData, ForecastDay

export interface WeatherData {
  name: string;

  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };

  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };

  weather: {
    main: string;
    description: string;
    icon: string;
  }[];

  wind: {
    speed: number;
  };

  uvIndex?: number;
}

export interface ForecastDay {
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
}
