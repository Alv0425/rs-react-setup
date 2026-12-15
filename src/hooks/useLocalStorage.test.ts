import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useLocalStorage } from './useLocalStorage';
import { isLocationData } from '../types/type-guards';

const TEST_KEY = 'test__key__alv0425';
const initialValue = {
  id: 'string',
  name: 'string',
  latitude: 3454,
  longitude: 4534,
  status: 'string',
  units: 'string',
};
const existingData = {
  id: 'sdfg',
  name: 'ss',
  latitude: 3454,
  longitude: 4534,
  status: 'sss',
  units: 'strissng',
};

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should return initialValue and save it to localStorage when key is empty', () => {
    const { result } = renderHook(() => useLocalStorage(TEST_KEY, initialValue, isLocationData));

    expect(result.current[0]).toEqual(initialValue);
    expect(localStorage.getItem(TEST_KEY)).toBe(JSON.stringify(initialValue));
  });

  it('should return parsed data from localStorage if it passes typeGuard', () => {
    localStorage.setItem(TEST_KEY, JSON.stringify(existingData));

    const { result } = renderHook(() => useLocalStorage(TEST_KEY, initialValue, isLocationData));

    expect(result.current[0]).toEqual(existingData);
  });
});
describe('useLocalStorage: errors tests', () => {
  it('should fallback to initialValue and log error if data fails typeGuard', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const invalidData = { wrongField: 123 };
    localStorage.setItem(TEST_KEY, JSON.stringify(invalidData));

    const { result } = renderHook(() => useLocalStorage(TEST_KEY, initialValue, isLocationData));

    expect(result.current[0]).toEqual(initialValue);
    expect(consoleSpy).toHaveBeenCalledWith(
      `Data from localStorage key "${TEST_KEY}" does not match expected type.`,
    );
  });

  it('should fallback to initialValue and catch error when stored JSON is invalid', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    localStorage.setItem(TEST_KEY, 'corrupted-json-{%');

    const { result } = renderHook(() => useLocalStorage(TEST_KEY, initialValue, isLocationData));

    expect(result.current[0]).toEqual(initialValue);
    expect(consoleSpy).toHaveBeenCalledWith(
      `Error reading localStorage key "${TEST_KEY}":`,
      expect.any(Error),
    );
  });

  it('should update state and sync changes to localStorage when setValue is called', () => {
    const { result } = renderHook(() => useLocalStorage(TEST_KEY, initialValue, isLocationData));

    const updatedValue = {
      id: 'dfgsd',
      name: 'strsdfgdfging',
      latitude: 3454,
      longitude: 4534,
      status: 'string',
      units: 'string',
    };

    act(() => {
      const [, setValue] = result.current;
      setValue(updatedValue);
    });

    expect(result.current[0]).toEqual(updatedValue);
    expect(localStorage.getItem(TEST_KEY)).toBe(JSON.stringify(updatedValue));
  });
});
