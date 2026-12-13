import { describe, it, expect } from 'vitest';
import { savedLocationsReducer, type SavedLocationAction } from './saved-locations-reducer';
import type { SavedLocation } from '../types/saved-data-types';

describe('savedLocationsReducer', () => {
  const mockLocation: SavedLocation = {
    id: '34534',
    name: 'City',
    latitude: 34.534,
    longitude: 3.4534,
    units: 'metric',
    status: 'loading',
  };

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
});
