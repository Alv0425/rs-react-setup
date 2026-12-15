import type { MeteoApiLocationData, MeteoApiWeatherResponse } from '../types/meteo-api-interfaces';
import type { Status, Units, WeatherData } from '../types/saved-data-types';

export function adaptMeteoResponseToWeatherData(response: MeteoApiWeatherResponse): WeatherData {
  const { current } = response;

  return {
    tempC: current.temperature_2m,
    code: current.weather_code,
    windSpeedKmh: current.wind_speed_10m,
    humidity: current.relative_humidity_2m,
    fetchedAt: new Date().toISOString(),
  };
}

export const formatLocationData = (
  id: string,
  apiLocation: MeteoApiLocationData,
  units: Units,
  status: Status,
) => {
  return {
    id,
    name: apiLocation.name,
    country: apiLocation.country,
    admin1: apiLocation.admin1,
    latitude: apiLocation.latitude,
    longitude: apiLocation.longitude,
    units,
    status,
  };
};
