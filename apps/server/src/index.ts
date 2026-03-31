import Fastify from "fastify";
import cors from "@fastify/cors";
import sensible from "@fastify/sensible";
import { fetchCityWeather, getApiBaseUrl } from "./apiClient.js";
import type { BffStatusResponse, WeatherResponse } from "./types.js";

const app = Fastify({
  logger: true,
});

await app.register(cors, {
  origin: true,
});
await app.register(sensible);

app.get<{ Reply: BffStatusResponse }>("/health", async () => {
  return {
    ok: true,
    apiBaseUrl: getApiBaseUrl(),
    timestamp: new Date().toISOString(),
  };
});

app.get<{ Querystring: { city?: string }; Reply: WeatherResponse }>(
  "/api/weather",
  async (request, reply) => {
    const city = request.query.city?.trim() || "London";
    try {
      return await fetchCityWeather(city);
    } catch (error) {
      request.log.error({ err: error }, "Failed to fetch weather from upstream API");
      throw reply.internalServerError("Unable to fetch weather from API server");
    }
  },
);

const port = Number(process.env.PORT ?? 3001);
const host = process.env.HOST ?? "0.0.0.0";

app
  .listen({ port, host })
  .then(() => {
    app.log.info(`BFF listening on http://${host}:${port}`);
  })
  .catch((error) => {
    app.log.error(error);
    process.exit(1);
  });
