import type { MeteoApiLocationData } from '../types/meteo-api-interfaces';

export type SearchBarState = {
  suggestions: MeteoApiLocationData[];
  isSearching: boolean;
  showDropdown: boolean;
  searchError: string | null;
};

export const INITIAL_SEARCHBAR_STATE: SearchBarState = {
  suggestions: [],
  isSearching: false,
  showDropdown: false,
  searchError: null,
};

export const getState = (
  suggestions: MeteoApiLocationData[],
  isSearching: boolean,
  showDropdown: boolean,
  searchError: string | null,
): SearchBarState => ({
  suggestions,
  isSearching,
  showDropdown,
  searchError,
});

export const isShort = (query: string): boolean => query.trim().length < 2;

export const inputChangeHandler = (
  value: string,
  setQuery: (value: React.SetStateAction<string>) => void,
  setState: (value: React.SetStateAction<SearchBarState>) => void,
) => {
  setQuery(value);
  if (isShort(value)) setState(INITIAL_SEARCHBAR_STATE);
  else {
    setState((prevState) => ({ ...prevState, isSearching: true }));
  }
};
