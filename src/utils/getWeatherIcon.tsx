import React from "react";

const getWeatherIcon = () => {
  //   Clear         → Sun
  // Clouds        → Cloud
  // Rain          → CloudRain
  // Drizzle       → CloudDrizzle
  // Thunderstorm  → CloudLightning
  // Snow          → CloudSnow
  // Mist/Fog      → CloudFog
  // Extra ================
  //   Droplets → Humidity
  // Wind → Wind speed
  // Gauge → Pressure
  // Eye → Visibility
  // Thermometer → Feels like temperature
  // Sunrise / Sunset → Day cycle
  // Colors ================
  //   ☀️ Sun → yellow / amber
  // ☁️ Clouds → gray / slate
  // 🌧️ Rain → blue
  // ⛈️ Thunderstorm → purple / indigo
  // ❄️ Snow → cyan / light blue
  // 🌫️ Fog → muted gray
  // 🌙 Night → indigo
  //   | Condition    | Icon             | Tailwind Color    |
  // | ------------ | ---------------- | ----------------- |
  // | Clear        | `Sun`            | `text-amber-400`  |
  // | Clouds       | `Cloud`          | `text-slate-400`  |
  // | Rain         | `CloudRain`      | `text-blue-400`   |
  // | Drizzle      | `CloudDrizzle`   | `text-sky-400`    |
  // | Thunderstorm | `CloudLightning` | `text-violet-400` |
  // | Snow         | `CloudSnow`      | `text-cyan-300`   |
  // | Mist/Fog     | `CloudFog`       | `text-gray-400`   |
  // | Night        | `Moon`           | `text-indigo-300` |

  return <div>getWeatherIcon</div>;
};

export default getWeatherIcon;
