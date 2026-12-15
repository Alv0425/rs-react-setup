import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchLocationData } from '../meteo-api/meteo-service';
import type { MeteoApiLocationData } from '../types/meteo-api-interfaces';
import { useLocationSearch } from './useLocationsSearch';

const mockResults: MeteoApiLocationData[] = [
  { id: 1, name: 'uoi', latitude: 3452, longitude: 3452, country: '2345454' },
];

vi.mock('../meteo-api/meteo-service', () => ({
  fetchLocationData: vi.fn(),
}));

beforeEach(() => {
  vi.clearAllMocks();
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('useLocationSearch', () => {
  it('should return correct initial state', () => {
    const { result } = renderHook(() => useLocationSearch());

    expect(result.current.query).toBe('');
    expect(result.current.suggestions).toEqual([]);
    expect(result.current.isSearching).toBe(false);
    expect(result.current.showDropdown).toBe(false);
    expect(result.current.searchError).toBeNull();
  });

  it('should not trigger API fetch if query is short (< 2 characters)', () => {
    const { result } = renderHook(() => useLocationSearch());

    act(() => {
      result.current.handleInputChange('a');
    });

    act(() => {
      vi.advanceTimersByTime(400);
    });

    expect(fetchLocationData).not.toHaveBeenCalled();
    expect(result.current.suggestions).toEqual([]);
    expect(result.current.isSearching).toBe(false);
  });
});

describe('useLocationSearch:', () => {
  it('should fetch location suggestions after debounce delay when query is valid', async () => {
    vi.mocked(fetchLocationData).mockResolvedValueOnce(mockResults);

    const { result } = renderHook(() => useLocationSearch());

    act(() => {
      result.current.handleInputChange('London');
    });

    expect(fetchLocationData).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(400);
    });

    expect(fetchLocationData).toHaveBeenCalledWith('London', expect.any(AbortSignal));

    await act(async () => {
      await Promise.resolve();
    });

    expect(result.current.suggestions).toEqual(mockResults);
    expect(result.current.isSearching).toBe(false);
    expect(result.current.showDropdown).toBe(true);
    expect(result.current.searchError).toBeNull();
  });
});

describe('useLocationSearch', () => {
  it('should handle API search errors correctly', async () => {
    vi.mocked(fetchLocationData).mockRejectedValueOnce(new Error('Network error'));

    const { result } = renderHook(() => useLocationSearch());

    act(() => {
      result.current.handleInputChange('fhgf');
    });

    act(() => {
      vi.advanceTimersByTime(400);
    });

    await act(async () => {
      await Promise.resolve();
    });

    expect(result.current.suggestions).toEqual([]);
    expect(result.current.isSearching).toBe(false);
    expect(result.current.showDropdown).toBe(true);
    expect(result.current.searchError).toBe('Network error');
  });

  it('should reset search state when clearSearch is called', () => {
    const { result } = renderHook(() => useLocationSearch());

    act(() => {
      result.current.handleInputChange('dfghfdg');
    });

    act(() => {
      result.current.clearSearch();
    });

    expect(result.current.query).toBe('');
    expect(result.current.suggestions).toEqual([]);
    expect(result.current.isSearching).toBe(false);
    expect(result.current.showDropdown).toBe(false);
    expect(result.current.searchError).toBeNull();
  });
});
