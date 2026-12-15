import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useRefreshLocations } from './useRefreshLocations';
import { fetchWeatherData } from '../meteo-api/meteo-service';
import { adaptMeteoResponseToWeatherData } from '../utils/response-data-adapter';
import type { SavedLocation, WeatherData } from '../types/saved-data-types';
import type { MeteoApiWeatherResponse } from '../types/meteo-api-interfaces';

vi.mock('../meteo-api/meteo-service', () => ({
  fetchWeatherData: vi.fn(),
}));

vi.mock('../utils/response-data-adapter', () => ({
  adaptMeteoResponseToWeatherData: vi.fn(),
}));

const fetchWeatherSuccess = vi.fn();
const fetchWeatherError = vi.fn();

const mockLocationIdle: SavedLocation = {
  id: '3453245',
  name: 'dfdsfg',
  latitude: 51.5,
  longitude: -0.12,
  units: 'metric',
  status: 'idle',
};

const mockLocationLoading: SavedLocation = {
  id: '234532433',
  name: 'dfhgdfgh',
  latitude: 235,
  longitude: 23453,
  units: 'metric',
  status: 'loading',
};

const mockApiRawResponse: MeteoApiWeatherResponse = {
  latitude: 32,
  longitude: 3453,
  current_units: {
    time: 'iso8601',
    temperature_2m: '°C',
    wind_speed_10m: 'km/h',
    relative_humidity_2m: '%',
    weather_code: 'wmo code',
  },
  current: {
    time: '2026-12-15T12:00',
    temperature_2m: 15,
    wind_speed_10m: 10,
    relative_humidity_2m: 65,
    weather_code: 1,
  },
};

const mockAdaptedWeatherData: WeatherData = {
  tempC: 15,
  code: 1,
  windSpeedKmh: 10,
  humidity: 65,
  fetchedAt: '2026-12-15T12:00:00.000Z',
};
beforeEach(() => {
  vi.clearAllMocks();
});
describe('useRefreshLocations', () => {
  it('should not fetch weather if no locations have "loading" status', () => {
    renderHook(() =>
      useRefreshLocations([mockLocationIdle], fetchWeatherSuccess, fetchWeatherError),
    );

    expect(fetchWeatherData).not.toHaveBeenCalled();
  });

  it('should fetch weather for loading locations and call fetchWeatherSuccess on completion', async () => {
    vi.mocked(fetchWeatherData).mockResolvedValueOnce(mockApiRawResponse);
    vi.mocked(adaptMeteoResponseToWeatherData).mockReturnValueOnce(mockAdaptedWeatherData);

    renderHook(() =>
      useRefreshLocations(
        [mockLocationIdle, mockLocationLoading],
        fetchWeatherSuccess,
        fetchWeatherError,
      ),
    );

    expect(fetchWeatherData).toHaveBeenCalledWith(
      mockLocationLoading.latitude,
      mockLocationLoading.longitude,
      expect.any(AbortSignal),
    );

    await act(async () => {
      await Promise.resolve();
    });

    expect(adaptMeteoResponseToWeatherData).toHaveBeenCalledWith(mockApiRawResponse);
    expect(fetchWeatherSuccess).toHaveBeenCalledWith('234532433', mockAdaptedWeatherData);
    expect(fetchWeatherError).not.toHaveBeenCalled();
  });
});
describe('useRefreshLocations', () => {
  it('should call fetchWeatherError when network request fails', async () => {
    vi.mocked(fetchWeatherData).mockRejectedValueOnce(new Error('Failed to fetch'));

    renderHook(() =>
      useRefreshLocations([mockLocationLoading], fetchWeatherSuccess, fetchWeatherError),
    );

    await act(async () => {
      await Promise.resolve();
    });

    expect(fetchWeatherError).toHaveBeenCalledWith('234532433', 'Failed to fetch');
    expect(fetchWeatherSuccess).not.toHaveBeenCalled();
  });
});
describe('useRefreshLocations', () => {
  it('should ignore AbortError when request is cancelled', async () => {
    const abortError = new DOMException('Aborted', 'AbortError');
    vi.mocked(fetchWeatherData).mockRejectedValueOnce(abortError);

    renderHook(() =>
      useRefreshLocations([mockLocationLoading], fetchWeatherSuccess, fetchWeatherError),
    );

    await act(async () => {
      await Promise.resolve();
    });

    expect(fetchWeatherError).not.toHaveBeenCalled();
    expect(fetchWeatherSuccess).not.toHaveBeenCalled();
  });

  it('should trigger abort on active controllers when unmounted', () => {
    vi.mocked(fetchWeatherData).mockImplementation(
      (_lat, _lon, signal) =>
        new Promise((_, reject) => {
          signal?.addEventListener('abort', () => {
            reject(new DOMException('Aborted', 'AbortError'));
          });
        }),
    );

    const { unmount } = renderHook(() =>
      useRefreshLocations([mockLocationLoading], fetchWeatherSuccess, fetchWeatherError),
    );

    expect(fetchWeatherData).toHaveBeenCalled();

    unmount();
  });
});
