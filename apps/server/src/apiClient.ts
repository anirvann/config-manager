import type { WeatherResponse } from "./types.js";

const apiBaseUrl = process.env.API_SERVER_URL ?? "https://api.open-meteo.com";

export async function fetchCityWeather(city: string): Promise<WeatherResponse> {
  // For demo purposes this BFF maps city names to fixed coordinates.
  const coordinates: Record<string, { latitude: number; longitude: number }> = {
    london: { latitude: 51.5072, longitude: -0.1276 },
    paris: { latitude: 48.8566, longitude: 2.3522 },
    tokyo: { latitude: 35.6764, longitude: 139.65 },
    newyork: { latitude: 40.7128, longitude: -74.006 },
  };

  const key = city.replace(/\s+/g, "").toLowerCase();
  const location = coordinates[key] ?? { latitude: 51.5072, longitude: -0.1276 };
  const url = new URL("/v1/forecast", apiBaseUrl);
  url.searchParams.set("latitude", String(location.latitude));
  url.searchParams.set("longitude", String(location.longitude));
  url.searchParams.set("current", "temperature_2m,weather_code");

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Upstream API failed with status ${response.status}`);
  }

  const data = (await response.json()) as {
    current?: { temperature_2m?: number; weather_code?: number };
  };

  const weatherCode = data.current?.weather_code ?? 0;
  return {
    city,
    temperature: data.current?.temperature_2m ?? 0,
    condition: mapWeatherCode(weatherCode),
  };
}

export function getApiBaseUrl() {
  return apiBaseUrl;
}

function mapWeatherCode(code: number): string {
  if (code === 0) return "Clear";
  if (code <= 3) return "Cloudy";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 99) return "Storm";
  return "Unknown";
}
