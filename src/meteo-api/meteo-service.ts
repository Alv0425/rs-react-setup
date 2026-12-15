import type { MeteoApiLocationData, MeteoApiWeatherResponse } from '../types/meteo-api-interfaces';
import {
  isMeteoApiError,
  isMeteoApiLocationResponse,
  isMeteoApiWeatherResponse,
} from '../types/type-guards';
import { METEO_API_ENDPOINTS, METEO_API_WEATHER_DEFAULTS } from './meteo-api-defaults';

export async function fetchLocationData(
  query: string,
  signal: AbortSignal,
): Promise<MeteoApiLocationData[]> {
  const queryParams = new URLSearchParams({
    name: query,
  });
  const response = await fetch(`${METEO_API_ENDPOINTS.SEARCH_LOCATION}?${queryParams.toString()}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (isMeteoApiError(data)) {
    throw new Error(data.reason || 'Unknown error');
  }

  if (!isMeteoApiLocationResponse(data)) {
    throw new Error('Invalid response format');
  }
  return data.results ?? [];
}

export async function fetchWeatherData(
  latitude: number,
  longitude: number,
  signal: AbortSignal,
): Promise<MeteoApiWeatherResponse> {
  const queryParams = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    ...METEO_API_WEATHER_DEFAULTS,
  });
  const response = await fetch(`${METEO_API_ENDPOINTS.GET_WEATHER}?${queryParams.toString()}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (isMeteoApiError(data)) {
    throw new Error(data.reason || 'Unknown error');
  }

  if (!isMeteoApiWeatherResponse(data)) {
    throw new Error('Invalid response format');
  }

  return data;
}
