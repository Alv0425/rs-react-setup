export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface WeatherData {
  tempC: number;
  code: number;
  windSpeedKmh: number;
  humidity: number;
  fetchedAt: string;
}

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  country?: string;
  admin1?: string;
  weather?: WeatherData;
  status: Status;
  error?: string;
}
