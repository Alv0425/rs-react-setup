export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface weatherData {
    tempC: number;
    code: number;
    windSpeed: number;
    humidity: number;
    fetchedAt: number;
}

export interface SavedLocation {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    units: Units;
    country?: string;
    admin1?: string;
    weather?: weatherData;
    status: Status;
    error?: string;
}