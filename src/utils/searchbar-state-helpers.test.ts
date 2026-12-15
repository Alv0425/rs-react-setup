import { describe, it, expect, vi } from 'vitest';
import {
  getState,
  INITIAL_SEARCHBAR_STATE,
  inputChangeHandler,
  isShort,
  type SearchBarState,
} from './searchbar-state-helpers';
import type { MeteoApiLocationData } from '../types/meteo-api-interfaces';

describe('INITIAL_SEARCHBAR_STATE', () => {
  it('should have correct default values', () => {
    expect(INITIAL_SEARCHBAR_STATE).toEqual({
      suggestions: [],
      isSearching: false,
      showDropdown: false,
      searchError: null,
    });
  });
});

describe('getState', () => {
  it('should construct state object from provided parameters', () => {
    const mockSuggestions: MeteoApiLocationData[] = [
      {
        id: 1,
        name: 'KKK',
        latitude: 222,
        longitude: 111,
        country: 'dfhgfg',
      },
    ];

    const state = getState(mockSuggestions, true, true, 'Error message');

    expect(state).toEqual({
      suggestions: mockSuggestions,
      isSearching: true,
      showDropdown: true,
      searchError: 'Error message',
    });
  });
});

describe('isShort', () => {
  it('should return true for string lengths shorter than 2 non-whitespace characters', () => {
    expect(isShort('')).toBe(true);
    expect(isShort(' ')).toBe(true);
    expect(isShort('a')).toBe(true);
    expect(isShort('  a    ')).toBe(true);
  });

  it('should return false for string lengths of 2 or more non-whitespace characters', () => {
    expect(isShort('ab')).toBe(false);
    expect(isShort('Pardfxgfis')).toBe(false);
    expect(isShort('  dsfgxc    ')).toBe(false);
  });
});

describe('inputChangeHandler', () => {
  it('should update query and reset state to INITIAL_SEARCHBAR_STATE if query is short', () => {
    const setQuery = vi.fn();
    const setState = vi.fn();

    inputChangeHandler('a', setQuery, setState);

    expect(setQuery).toHaveBeenCalledWith('a');
    expect(setState).toHaveBeenCalledWith(INITIAL_SEARCHBAR_STATE);
  });

  it('should update query and set isSearching to true if query is valid (length >= 2)', () => {
    const setQuery = vi.fn();
    const setState = vi.fn();

    inputChangeHandler('KKK', setQuery, setState);

    expect(setQuery).toHaveBeenCalledWith('KKK');
    expect(setState).toHaveBeenCalledTimes(1);

    const updaterFn = setState.mock.calls[0][0];
    expect(typeof updaterFn).toBe('function');

    const prevState: SearchBarState = {
      suggestions: [],
      isSearching: false,
      showDropdown: false,
      searchError: null,
    };

    const newState = updaterFn(prevState);
    expect(newState).toEqual({
      ...prevState,
      isSearching: true,
    });
  });
});
