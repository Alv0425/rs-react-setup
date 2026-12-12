export interface MeteoApiLocationData {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
}

export interface MeteoApiLocationResponse {
  results?: MeteoApiLocationData[];
  generationtime_ms: number;
}

export interface MeteoApiError {
  error: true;
  reason: string;
}

export interface MeteoApiWeatherResponse {
  latitude: number;
  longitude: number;
  current_units: {
    time: string;
    temperature_2m: string;
    wind_speed_10m: string;
    relative_humidity_2m: string;
    weather_code: string;
  };
  current: {
    time: string;
    temperature_2m: number;
    wind_speed_10m: number;
    relative_humidity_2m: number;
    weather_code: number;
  };
}
