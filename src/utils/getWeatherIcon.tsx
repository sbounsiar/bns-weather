import type { LucideIcon } from "lucide-react";
import {
  Sun,
  Cloud,
  CloudRain,
  CloudDrizzle,
  CloudLightning,
  Snowflake,
  CloudFog,
  CloudMoon,
  Moon,
  CloudMoonRain,
} from "lucide-react";

type WeatherIconData = {
  Icon: LucideIcon;
  colorClass: string;
};

const getWeatherIcon = (
  condition: string,
  isNight: boolean,
): WeatherIconData => {
  switch (condition) {
    case "Clear":
      return {
        Icon: isNight ? Moon : Sun,
        colorClass: isNight ? "text-indigo-400" : "text-amber-500",
      };

    case "Clouds":
      return {
        Icon: isNight ? CloudMoon : Cloud,
        colorClass: "text-slate-500",
      };

    case "Rain":
      return {
        Icon: isNight ? CloudMoonRain : CloudRain,
        colorClass: "text-blue-500",
      };

    case "Drizzle":
      return {
        Icon: CloudDrizzle,
        colorClass: "text-sky-500",
      };

    case "Thunderstorm":
      return {
        Icon: CloudLightning,
        colorClass: "text-violet-500",
      };

    case "Snow":
      return {
        Icon: Snowflake,
        colorClass: "text-cyan-500",
      };

    case "Mist":
    case "Fog":
    case "Haze":
    case "Smoke":
      return {
        Icon: CloudFog,
        colorClass: "text-gray-500",
      };

    default:
      return {
        Icon: Sun,
        colorClass: "text-slate-500",
      };
  }
};

export default getWeatherIcon;
