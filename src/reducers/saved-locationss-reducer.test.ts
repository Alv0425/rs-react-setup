import { describe, it, expect } from 'vitest';
import { savedLocationsReducer, type SavedLocationAction } from './saved-locations-reducer';
import type { SavedLocation, WeatherData } from '../types/saved-data-types';

const mockLocation: SavedLocation = {
  id: '34534',
  name: 'City',
  latitude: 34.534,
  longitude: 3.4534,
  units: 'metric',
  status: 'loading',
};

const mockWeatherData: WeatherData = {
  tempC: 234324,
  code: 42,
  fetchedAt: '4356546663',
  windSpeedKmh: 234,
  humidity: 0,
};

describe('savedLocationsReducer - adding/removing cities', () => {
  it('should add a new location when handling ADD_LOCATION', () => {
    const initialState: SavedLocation[] = [];
    const action: SavedLocationAction = {
      type: 'ADD_LOCATION',
      data: { location: mockLocation },
    };

    const nextState = savedLocationsReducer(initialState, action);

    expect(nextState).toHaveLength(1);
    expect(nextState[0]).toEqual(mockLocation);
  });

  it('should prevent adding duplicate locations with the same id', () => {
    const initialState: SavedLocation[] = [mockLocation];
    const action: SavedLocationAction = {
      type: 'ADD_LOCATION',
      data: { location: { ...mockLocation } },
    };

    const nextState = savedLocationsReducer(initialState, action);

    expect(nextState).toHaveLength(1);
    expect(nextState).toBe(initialState);
  });

  it('should remove a location by ID when handling REMOVE_LOCATION', () => {
    const initialState: SavedLocation[] = [mockLocation];
    const action: SavedLocationAction = {
      type: 'REMOVE_LOCATION',
      data: { locationId: '34534' },
    };

    const nextState = savedLocationsReducer(initialState, action);

    expect(nextState).toHaveLength(0);
  });

  it('should return an empty array when handling CLEAR_LOCATIONS', () => {
    const initialState: SavedLocation[] = [mockLocation];
    const action: SavedLocationAction = { type: 'CLEAR_LOCATIONS' };

    const nextState = savedLocationsReducer(initialState, action);

    expect(nextState).toEqual([]);
  });
});

describe('SavedLocationsReducer - changing status of selected location', () => {
  it('should change status to "loading" and clear error on FETCH_WEATHER_START', () => {
    const initialState: SavedLocation[] = [
      { ...mockLocation, status: 'error', error: 'Network error' },
    ];
    const action: SavedLocationAction = {
      type: 'FETCH_WEATHER_START',
      data: { locationId: '34534' },
    };

    const nextState = savedLocationsReducer(initialState, action);

    expect(nextState[0].status).toBe('loading');
    expect(nextState[0].error).toBeUndefined();
  });

  it('should update data and set status to success on FETCH_WEATHER_SUCCESS', () => {
    const initialState: SavedLocation[] = [mockLocation];
    const action: SavedLocationAction = {
      type: 'FETCH_WEATHER_SUCCESS',
      data: { locationId: '34534', weatherData: mockWeatherData },
    };

    const nextState = savedLocationsReducer(initialState, action);

    expect(nextState[0].status).toBe('success');
    expect(nextState[0].weather).toEqual(mockWeatherData);
    expect(nextState[0].error).toBeUndefined();
  });

  it('should update error message and set status to error on FETCH_WEATHER_ERROR', () => {
    const initialState: SavedLocation[] = [mockLocation];
    const action: SavedLocationAction = {
      type: 'FETCH_WEATHER_ERROR',
      data: { locationId: '34534', error: 'Failed to fetch weather data' },
    };

    const nextState = savedLocationsReducer(initialState, action);

    expect(nextState[0].status).toBe('error');
    expect(nextState[0].error).toBe('Failed to fetch weather data');
  });
});
