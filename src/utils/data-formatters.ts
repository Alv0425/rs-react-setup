import { weatherCodes } from '../meteo-api/weather-codes';
import type { Units } from '../types/saved-data-types';

export function formatTemperature(tempC: number, units: Units): string {
  if (units === 'imperial') {
    const tempF = (tempC * 9) / 5 + 32;
    return `${tempF.toFixed(1)} °F`;
  }
  return `${tempC.toFixed(1)} °C`;
}

export function formatWindSpeed(windSpeedKmh: number, units: Units): string {
  if (units === 'imperial') {
    const windSpeedMph = windSpeedKmh / 1.609344;
    return `${windSpeedMph.toFixed(2)} mph`;
  }
  return `${windSpeedKmh.toFixed(2)} km/h`;
}

export function formatHumidity(humidity: number): string {
  return `${humidity.toFixed(1)} %`;
}

export function formatWeatherCode(weatherCode: number): string {
  return weatherCodes[weatherCode] || 'Unknown weather condition';
}
