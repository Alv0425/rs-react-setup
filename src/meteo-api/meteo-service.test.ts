import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchLocationData, fetchWeatherData } from './meteo-service';
import type { MeteoApiLocationData, MeteoApiWeatherResponse } from '../types/meteo-api-interfaces';
const mockWeather: MeteoApiWeatherResponse = {
  latitude: 3245,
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
    temperature_2m: 14.5,
    wind_speed_10m: 12.0,
    relative_humidity_2m: 75,
    weather_code: 1,
  },
};

beforeEach(() => {
  vi.restoreAllMocks();
});

const mockLocations: MeteoApiLocationData[] = [
  { id: 1, name: 'fdghdfg', latitude: 33, longitude: 22, country: 'erttr' },
];

const mockSignal = new AbortController().signal;

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('fetchLocationData: fetchLocationData', () => {
  it('should fetch and return location results on successful response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => await { results: mockLocations, generationtime_ms: 1.2 },
      }),
    );

    const data = await fetchLocationData('London', mockSignal);

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(data).toEqual(mockLocations);
  });

  it('should return empty array if results property is missing', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => await { generationtime_ms: 3 },
      }),
    );

    const data = await fetchLocationData('UnknownPlace', mockSignal);

    expect(data).toEqual([]);
  });
});
describe('meteo-service: fetchLocationData', () => {
  it('should throw an error if HTTP status is not ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );

    await expect(fetchLocationData('Paris', mockSignal)).rejects.toThrow('Error: 500');
  });

  it('should throw error reason if API returns an error payload', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => await { error: true, reason: 'Rate limit exceeded' },
      }),
    );

    await expect(fetchLocationData('Berlin', mockSignal)).rejects.toThrow('Rate limit exceeded');
  });
});
describe('meteo-service: fetchLocationData', () => {
  it('should throw error if response format fails type-guard check', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => await { invalid_field: 123 },
      }),
    );

    await expect(fetchLocationData('Madrid', mockSignal)).rejects.toThrow(
      'Invalid response format',
    );
  });
});

describe('fetchWeatherData', () => {
  it('should fetch and return weather data on successful response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => await mockWeather,
      }),
    );

    const data = await fetchWeatherData(51.5, -0.12, mockSignal);

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(data).toEqual(mockWeather);
  });
});
describe('meteo-service: fetchWeatherData', () => {
  it('should throw an error if HTTP status is not ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
      }),
    );

    await expect(fetchWeatherData(0, 0, mockSignal)).rejects.toThrow('Error: 404');
  });

  it('should throw error if weather response format is invalid', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => await { unexpected: 'data' },
      }),
    );

    await expect(fetchWeatherData(22, 33, mockSignal)).rejects.toThrow('Invalid response format');
  });
});
