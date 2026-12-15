import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useSavedLocations } from './useSavedLocations';
import type { SavedLocation, WeatherData } from '../types/saved-data-types';

const mockLocation: SavedLocation = {
  id: '1',
  name: 'fghff',
  country: 'sdfgf',
  latitude: 345345,
  longitude: 3454,
  units: 'metric',
  status: 'idle',
};

const mockWeatherData: WeatherData = {
  tempC: 15,
  code: 1,
  windSpeedKmh: 10,
  humidity: 70,
  fetchedAt: '2026-12-15T12:00:00.000Z',
};

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('useSavedLocations', () => {
  it('should initialize with an empty list of locations', () => {
    const { result } = renderHook(() => useSavedLocations());

    expect(result.current.locations).toEqual([]);
  });

  it('should initialize with persisted locations from localStorage if present', () => {
    const persisted = [mockLocation];
    localStorage.setItem('open-meteo_saved_locations_alv0425', JSON.stringify(persisted));

    const { result } = renderHook(() => useSavedLocations());

    expect(result.current.locations).toEqual(persisted);
  });

  it('should add a location via addLocation', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(mockLocation);
    });

    expect(result.current.locations).toContainEqual(mockLocation);
  });
});
describe('useSavedLocations', () => {
  it('should remove a location via removeLocation', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(mockLocation);
    });
    expect(result.current.locations).toHaveLength(1);

    act(() => {
      result.current.removeLocation('1');
    });

    expect(result.current.locations).toHaveLength(0);
  });

  it('should update location status on fetchWeatherStart', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(mockLocation);
    });

    act(() => {
      result.current.fetchWeatherStart('1');
    });

    const target = result.current.locations.find((loc) => loc.id === '1');
    expect(target?.status).toBe('loading');
  });
});
describe('useSavedLocations', () => {
  it('should update weather data and set status to success on fetchWeatherSuccess', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(mockLocation);
      result.current.fetchWeatherStart('1');
    });

    act(() => {
      result.current.fetchWeatherSuccess('1', mockWeatherData);
    });

    const target = result.current.locations.find((loc) => loc.id === '1');
    expect(target?.status).toBe('success');
    expect(target?.weather).toEqual(mockWeatherData);
  });

  it('should update error message and set status to error on fetchWeatherError', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(mockLocation);
    });

    act(() => {
      result.current.fetchWeatherError('1', 'Failed to fetch weather');
    });

    const target = result.current.locations.find((loc) => loc.id === '1');
    expect(target?.status).toBe('error');
    expect(target?.error).toBe('Failed to fetch weather');
  });
});
describe('useSavedLocations', () => {
  it('should clear all locations via clearLocations', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(mockLocation);
      result.current.addLocation({ ...mockLocation, id: '2', name: 'Paris' });
    });

    expect(result.current.locations).toHaveLength(2);

    act(() => {
      result.current.clearLocations();
    });

    expect(result.current.locations).toHaveLength(0);
  });

  it('should sync changes to localStorage when locations change', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(mockLocation);
    });

    const storedData = localStorage.getItem('open-meteo_saved_locations_alv0425');
    expect(storedData).not.toBeNull();
    expect(JSON.parse(storedData!)).toEqual([mockLocation]);
  });
});
