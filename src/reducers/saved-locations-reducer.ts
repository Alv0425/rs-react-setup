import type { SavedLocation, WeatherData } from '../types/saved-data-types';

export type SavedLocationAction =
  | { type: 'ADD_LOCATION'; data: { location: SavedLocation } }
  | { type: 'REMOVE_LOCATION'; data: { locationId: string } }
  | { type: 'FETCH_WEATHER_START'; data: { locationId: string } }
  | { type: 'FETCH_WEATHER_SUCCESS'; data: { locationId: string; weatherData: WeatherData } }
  | { type: 'FETCH_WEATHER_ERROR'; data: { locationId: string; error: string } }
  | { type: 'CLEAR_LOCATIONS' };

export function savedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD_LOCATION':
      for (const location of state) {
        if (location.id === action.data.location.id) {
          return state;
        }
      }
      return [...state, action.data.location];
    case 'REMOVE_LOCATION':
      return state.filter((location) => location.id !== action.data.locationId);
    case 'FETCH_WEATHER_START':
      return state.map((location) =>
        location.id === action.data.locationId
          ? { ...location, status: 'loading', error: undefined }
          : location,
      );
    case 'FETCH_WEATHER_SUCCESS':
      return state.map((location) =>
        location.id === action.data.locationId
          ? { ...location, weather: action.data.weatherData, status: 'success', error: undefined }
          : location,
      );
    case 'FETCH_WEATHER_ERROR':
      return state.map((location) =>
        location.id === action.data.locationId
          ? { ...location, status: 'error', error: action.data.error }
          : location,
      );
    case 'CLEAR_LOCATIONS':
      return [];
    default:
      return state;
  }
}
