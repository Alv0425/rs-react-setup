import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { adaptMeteoResponseToWeatherData, formatLocationData } from './response-data-adapter';
import type { MeteoApiLocationData, MeteoApiWeatherResponse } from '../types/meteo-api-interfaces';
import type { Status, Units } from '../types/saved-data-types';

describe('adaptMeteoResponseToWeatherData', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-15T12:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should correctly transform MeteoApiWeatherResponse into WeatherData', () => {
    const mockResponse: MeteoApiWeatherResponse = {
      latitude: 11,
      longitude: 23,
      current_units: {
        time: 'iso8601',
        temperature_2m: '°C',
        wind_speed_10m: 'km/h',
        relative_humidity_2m: '%',
        weather_code: 'wmo code',
      },
      current: {
        time: '2026-12-15T12:00',
        temperature_2m: 14.5,
        wind_speed_10m: 18.2,
        relative_humidity_2m: 78,
        weather_code: 3,
      },
    };

    const result = adaptMeteoResponseToWeatherData(mockResponse);

    expect(result).toEqual({
      tempC: 14.5,
      code: 3,
      windSpeedKmh: 18.2,
      humidity: 78,
      fetchedAt: '2026-12-15T12:00:00.000Z',
    });
  });
});

describe('formatLocationData', () => {
  it('should format location data into SavedLocation structure correctly', () => {
    const mockApiLocation: MeteoApiLocationData = {
      id: 111,
      name: 'rrr',
      latitude: 11,
      longitude: 23,
      country: 'eee',
      admin1: 'rrreee',
    };

    const id = '111';
    const units: Units = 'metric';
    const status: Status = 'idle';

    const result = formatLocationData(id, mockApiLocation, units, status);

    expect(result).toEqual({
      id: '111',
      name: 'rrr',
      country: 'eee',
      admin1: 'rrreee',
      latitude: 11,
      longitude: 23,
      units: 'metric',
      status: 'idle',
    });
  });
});
