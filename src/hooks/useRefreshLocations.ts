import { useEffect } from 'react';
import type { SavedLocation, WeatherData } from '../types/saved-data-types';
import { fetchWeatherData } from '../meteo-api/meteo-service';
import { adaptMeteoResponseToWeatherData } from '../utils/response-data-adapter';

export function useRefreshLocations(
  locations: SavedLocation[],
  fetchWeatherSuccess: (locationId: string, weatherData: WeatherData) => void,
  fetchWeatherError: (locationId: string, error: string) => void,
) {
  useEffect(() => {
    const pendingLocations = locations.filter((loc) => loc.status === 'loading');

    if (pendingLocations.length === 0) return;

    const controllers: AbortController[] = [];

    pendingLocations.forEach(async (loc) => {
      const controller = new AbortController();
      controllers.push(controller);

      try {
        const weatherData = await fetchWeatherData(loc.latitude, loc.longitude, controller.signal);

        fetchWeatherSuccess(loc.id, adaptMeteoResponseToWeatherData(weatherData));
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;

        const message =
          error instanceof Error ? error.message : 'Failed    to    update    weather';
        fetchWeatherError(loc.id, message);
      }
    });

    return () => {
      controllers.forEach((c) => c.abort());
    };
  }, [locations, fetchWeatherSuccess, fetchWeatherError]);
}
