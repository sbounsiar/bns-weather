export function getWeatherBackgroundColor(condition: string): string {
  switch (condition) {
    case "Clear":
      return "var(--weather-bg-clear)";

    case "Clouds":
      return "var(--weather-bg-clouds)";

    case "Rain":
    case "Drizzle":
      return "var(--weather-bg-rain)";

    case "Thunderstorm":
      return "var(--weather-bg-thunderstorm)";

    case "Snow":
      return "var(--weather-bg-snow)";

    case "Mist":
    case "Fog":
    case "Haze":
    case "Smoke":
      return "var(--weather-bg-fog)";

    default:
      return "var(--weather-bg-default)";
  }
}
