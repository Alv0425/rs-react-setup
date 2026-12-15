import type {
  MeteoApiError,
  MeteoApiLocationData,
  MeteoApiLocationResponse,
  MeteoApiWeatherResponse,
} from './meteo-api-interfaces';
import type { SavedLocation } from './saved-data-types';

export function isMeteoApiError(obj: unknown): obj is MeteoApiError {
  if (typeof obj !== 'object' || obj === null) return false;
  if (!('error' in obj && 'reason' in obj)) return false;
  if (obj.error !== true) return false;
  if (typeof obj.reason !== 'string') return false;
  return true;
}

function hasRequiredProps(obj: unknown, props: { [key: string]: string }): boolean {
  if (typeof obj !== 'object' || obj === null) return false;

  for (const [prop, expectedType] of Object.entries(props)) {
    if (!(prop in obj) || typeof Reflect.get(obj, prop) !== expectedType) {
      return false;
    }
  }
  return true;
}

function isMeteoApiLocationData(obj: unknown): obj is MeteoApiLocationData {
  if (typeof obj !== 'object' || obj === null) return false;

  if (
    !hasRequiredProps(obj, {
      id: 'number',
      name: 'string',
      latitude: 'number',
      longitude: 'number',
    })
  )
    return false;
  if ('country' in obj && typeof obj.country !== 'string') return false;
  if ('admin1' in obj && typeof obj.admin1 !== 'string') return false;
  return true;
}

export function isMeteoApiLocationResponse(obj: unknown): obj is MeteoApiLocationResponse {
  if (typeof obj !== 'object' || obj === null) return false;

  if (!('generationtime_ms' in obj) || typeof obj.generationtime_ms !== 'number') return false;

  if ('results' in obj) {
    if (!Array.isArray(obj.results)) return false;
    for (const result of obj.results) {
      if (!isMeteoApiLocationData(result)) return false;
    }
  }
  return true;
}

export function isMeteoApiWeatherResponse(obj: unknown): obj is MeteoApiWeatherResponse {
  if (typeof obj !== 'object' || obj === null) return false;

  if (
    !hasRequiredProps(obj, {
      latitude: 'number',
      longitude: 'number',
    })
  )
    return false;

  if (!('current_units' in obj) || !('current' in obj)) return false;
  if (
    !hasRequiredProps(obj.current_units, {
      time: 'string',
      temperature_2m: 'string',
      wind_speed_10m: 'string',
      relative_humidity_2m: 'string',
      weather_code: 'string',
    })
  )
    return false;
  if (
    !hasRequiredProps(obj.current, {
      time: 'string',
      temperature_2m: 'number',
      wind_speed_10m: 'number',
      relative_humidity_2m: 'number',
      weather_code: 'number',
    })
  )
    return false;

  return true;
}

export function isLocationData(obj: unknown): obj is SavedLocation {
  if (typeof obj !== 'object' || obj === null) return false;
  if (
    !hasRequiredProps(obj, {
      id: 'string',
      name: 'string',
      latitude: 'number',
      longitude: 'number',
      status: 'string',
      units: 'string',
    })
  )
    return false;

  if ('country' in obj && typeof obj.country !== 'string') return false;
  if ('admin1' in obj && typeof obj.admin1 !== 'string') return false;

  return true;
}

export function isLocationsData(obj: unknown): obj is SavedLocation[] {
  if (typeof obj !== 'object' || obj === null) return false;
  if (!Array.isArray(obj)) return false;
  for (const result of obj) {
    if (!isLocationData(result)) return false;
  }
  return true;
}
