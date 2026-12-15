import { useEffect, useReducer } from 'react';
import { savedLocationsReducer } from '../reducers/saved-locations-reducer';
import type { SavedLocation, WeatherData } from '../types/saved-data-types';
import { useLocalStorage } from './useLocalStorage';
import { isLocationsData } from '../types/type-guards';

const LOCALSTORAGE_KEY = 'open-meteo_saved_locations_alv0425';

export function useSavedLocations() {
  const [persistedLocations, setPersistedLocations] = useLocalStorage<SavedLocation[]>(
    LOCALSTORAGE_KEY,
    [],
    isLocationsData,
  );
  const [locations, dispatch] = useReducer(savedLocationsReducer, persistedLocations);
  useEffect(() => {
    setPersistedLocations(locations);
  }, [locations, setPersistedLocations]);
  return {
    locations,
    addLocation: (location: SavedLocation) =>
      dispatch({ type: 'ADD_LOCATION', data: { location } }),
    removeLocation: (locationId: string) =>
      dispatch({ type: 'REMOVE_LOCATION', data: { locationId } }),
    fetchWeatherStart: (locationId: string) =>
      dispatch({ type: 'FETCH_WEATHER_START', data: { locationId } }),
    fetchWeatherSuccess: (locationId: string, weatherData: WeatherData) =>
      dispatch({ type: 'FETCH_WEATHER_SUCCESS', data: { locationId, weatherData } }),
    fetchWeatherError: (locationId: string, error: string) =>
      dispatch({ type: 'FETCH_WEATHER_ERROR', data: { locationId, error } }),
    clearLocations: () => dispatch({ type: 'CLEAR_LOCATIONS' }),
  };
}
