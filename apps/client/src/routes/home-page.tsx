import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Cloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCityStore } from "@/store/city-store";

interface WeatherResponse {
  city: string;
  temperature: number;
  condition: string;
}

async function fetchWeather(city: string): Promise<WeatherResponse> {
  const baseUrl = import.meta.env.VITE_BFF_URL ?? "http://localhost:3001";
  const response = await fetch(`${baseUrl}/api/weather?city=${encodeURIComponent(city)}`);

  if (!response.ok) {
    throw new Error("Failed to load weather data");
  }

  return (await response.json()) as WeatherResponse;
}

export function HomePage() {
  const city = useCityStore((state) => state.city);
  const setCity = useCityStore((state) => state.setCity);
  const presetCities = useMemo(() => ["London", "Paris", "Tokyo", "New York"], []);

  const weatherQuery = useQuery({
    queryKey: ["weather", city],
    queryFn: () => fetchWeather(city),
  });

  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-wide text-zinc-500">
          Turbo Monorepo Starter
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">
          React + Fastify BFF setup
        </h1>
        <p className="text-zinc-600">
          This app uses TanStack Router, React Query, Zustand, and shadcn-style UI components.
        </p>
      </header>

      <div className="rounded-lg border border-zinc-200 p-4">
        <h2 className="text-lg font-semibold text-zinc-900">Pick a city</h2>
        <p className="mt-1 text-sm text-zinc-600">
          The selected city is persisted in a Zustand store.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {presetCities.map((presetCity) => (
            <Button
              key={presetCity}
              variant={presetCity === city ? "default" : "outline"}
              onClick={() => setCity(presetCity)}
            >
              {presetCity}
            </Button>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
        <div className="flex items-center gap-2">
          <Cloud className="h-5 w-5 text-zinc-700" />
          <h2 className="text-lg font-semibold text-zinc-900">Weather via BFF</h2>
        </div>
        {weatherQuery.isPending ? (
          <p className="mt-3 text-sm text-zinc-600">Loading weather data...</p>
        ) : null}
        {weatherQuery.isError ? (
          <p className="mt-3 text-sm text-red-600">
            Error loading weather data. Ensure `apps/server` is running.
          </p>
        ) : null}
        {weatherQuery.data ? (
          <div className="mt-3 space-y-1">
            <p className="text-zinc-800">
              <span className="font-medium">City:</span> {weatherQuery.data.city}
            </p>
            <p className="text-zinc-800">
              <span className="font-medium">Temperature:</span> {weatherQuery.data.temperature}
              {"\u00b0"}C
            </p>
            <p className="text-zinc-800">
              <span className="font-medium">Condition:</span> {weatherQuery.data.condition}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
