export interface WeatherResponse {
  city: string;
  temperature: number;
  condition: string;
}

export interface BffStatusResponse {
  ok: boolean;
  apiBaseUrl: string;
  timestamp: string;
}
