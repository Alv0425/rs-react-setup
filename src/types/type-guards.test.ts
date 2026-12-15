import { describe, it, expect } from 'vitest';
import {
  isMeteoApiError,
  isMeteoApiLocationResponse,
  isMeteoApiWeatherResponse,
  isLocationData,
  isLocationsData,
} from './type-guards';

const validLocationResponse = {
  generationtime_ms: 1.23,
  results: [
    {
      id: 1,
      name: 'sgdfg',
      latitude: 35434,
      longitude: 2334,
      country: 'sddfdd',
      admin1: 'sdfdsf',
    },
  ],
};

const validWeatherResponse = {
  latitude: 32534,
  longitude: 2345,
  current_units: {
    time: 'iso8601',
    temperature_2m: '°C',
    wind_speed_10m: 'km/h',
    relative_humidity_2m: '%',
    weather_code: 'wmo code',
  },
  current: {
    time: '2026-12-15T12:00',
    temperature_2m: 325,
    wind_speed_10m: 3245,
    relative_humidity_2m: 3245,
    weather_code: 235,
  },
};
const invalidLocationsResponse = {
  generationtime_ms: 1.23,
  results: [
    {
      id: 32451,
      name: 'dghdfgh',
      latitude: 234534,
      longitude: 2353,
      country: 123,
    },
  ],
};
const validSavedLocation = {
  id: '32453',
  name: 'erytrt',
  latitude: 23453,
  longitude: 2345,
  status: 'idle',
  units: 'metric',
  country: 'erytr',
  admin1: 'eryt',
};

describe('isMeteoApiError', () => {
  it('should return true for a valid MeteoApiError object', () => {
    expect(isMeteoApiError({ error: true, reason: 'Latitude must be in range' })).toBe(true);
  });

  it('should return false if error property is not true', () => {
    expect(isMeteoApiError({ error: false, reason: 'Some reason' })).toBe(false);
    expect(isMeteoApiError({ error: 'true', reason: 'Some reason' })).toBe(false);
  });

  it('should return false if reason is missing or not a string', () => {
    expect(isMeteoApiError({ error: true })).toBe(false);
    expect(isMeteoApiError({ error: true, reason: 123 })).toBe(false);
  });

  it('should return false for non-object or null values', () => {
    expect(isMeteoApiError(null)).toBe(false);
    expect(isMeteoApiError('error')).toBe(false);
  });
});

describe('isMeteoApiLocationResponse', () => {
  it('should return true for valid response without results property', () => {
    expect(isMeteoApiLocationResponse({ generationtime_ms: 1.23 })).toBe(true);
  });

  it('should return true for valid response with valid results array', () => {
    expect(isMeteoApiLocationResponse(validLocationResponse)).toBe(true);
  });

  it('should return false if generationtime_ms is missing or not a number', () => {
    expect(isMeteoApiLocationResponse({ results: [] })).toBe(false);
    expect(isMeteoApiLocationResponse({ generationtime_ms: '1.23' })).toBe(false);
  });

  it('should return false if results is not an array or contains invalid location data', () => {
    expect(isMeteoApiLocationResponse({ generationtime_ms: 1.23, results: 'invalid' })).toBe(false);
    expect(
      isMeteoApiLocationResponse({
        generationtime_ms: 1.23,
        results: [{ id: 'string', name: 'fdgh' }],
      }),
    ).toBe(false);
  });

  it('should return false if optional properties in results have wrong types', () => {
    expect(isMeteoApiLocationResponse(invalidLocationsResponse)).toBe(false);
  });
});

describe('isMeteoApiWeatherResponse', () => {
  it('should return true for a valid MeteoApiWeatherResponse object', () => {
    expect(isMeteoApiWeatherResponse(validWeatherResponse)).toBe(true);
  });

  it('should return false if latitude or longitude are missing or wrong type', () => {
    expect(isMeteoApiWeatherResponse({ ...validWeatherResponse, latitude: '51.5' })).toBe(false);
  });

  it('should return false if current_units properties have incorrect types', () => {
    const invalidUnits = {
      ...validWeatherResponse,
      current_units: { ...validWeatherResponse.current_units, temperature_2m: 123 },
    };
    expect(isMeteoApiWeatherResponse(invalidUnits)).toBe(false);
  });

  it('should return false if current properties have incorrect types', () => {
    const invalidCurrent = {
      ...validWeatherResponse,
      current: { ...validWeatherResponse.current, weather_code: '1' },
    };
    expect(isMeteoApiWeatherResponse(invalidCurrent)).toBe(false);
  });

  it('should return false for non-object inputs', () => {
    expect(isMeteoApiWeatherResponse(null)).toBe(false);
  });
});

describe('isLocationData', () => {
  it('should return true for a valid SavedLocation object', () => {
    expect(isLocationData(validSavedLocation)).toBe(true);
  });

  it('should return false if required properties are missing or wrong type', () => {
    expect(isLocationData({ ...validSavedLocation, id: 123 })).toBe(false);
    expect(isLocationData({ ...validSavedLocation, latitude: '51.5' })).toBe(false);
  });

  it('should return false if optional country or admin1 are not strings', () => {
    expect(isLocationData({ ...validSavedLocation, country: 123 })).toBe(false);
    expect(isLocationData({ ...validSavedLocation, admin1: true })).toBe(false);
  });
});

describe('isLocationsData', () => {
  it('should return true for a valid array of SavedLocation objects or empty array', () => {
    expect(isLocationsData([validSavedLocation])).toBe(true);
    expect(isLocationsData([])).toBe(true);
  });

  it('should return false if input is not an array', () => {
    expect(isLocationsData(validSavedLocation)).toBe(false);
    expect(isLocationsData(null)).toBe(false);
  });

  it('should return false if any item in the array is invalid', () => {
    expect(isLocationsData([validSavedLocation, { invalid: 'object' }])).toBe(false);
  });
});
