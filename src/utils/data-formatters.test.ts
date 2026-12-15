import { describe, it, expect, vi } from 'vitest';
import {
  formatTemperature,
  formatWindSpeed,
  formatHumidity,
  formatWeatherCode,
  formatTimestamp,
} from './data-formatters';

vi.mock('../meteo-api/weather-codes', () => ({
  weatherCodes: {
    0: 'Clear sky',
    1: 'Mainly clear',
  },
}));

describe('formatTemperature', () => {
  it('should format metric temperature correctly', () => {
    expect(formatTemperature(20, 'metric')).toBe('20°C');
    expect(formatTemperature(0, 'metric')).toBe('0°C');
    expect(formatTemperature(-5.4, 'metric')).toBe('-5°C');
  });

  it('should convert and format imperial temperature correctly', () => {
    expect(formatTemperature(0, 'imperial')).toBe('32°F');
    expect(formatTemperature(20, 'imperial')).toBe('68°F');
    expect(formatTemperature(-10, 'imperial')).toBe('14°F');
  });
});

describe('formatWindSpeed', () => {
  it('should format metric wind speed with 2 decimal places', () => {
    expect(formatWindSpeed(12.5, 'metric')).toBe('12.50 km/h');
    expect(formatWindSpeed(0, 'metric')).toBe('0.00 km/h');
  });

  it('should convert and format imperial wind speed in mph', () => {
    expect(formatWindSpeed(10, 'imperial')).toBe('6.21 mph');
    expect(formatWindSpeed(0, 'imperial')).toBe('0.00 mph');
  });
});

describe('formatHumidity', () => {
  it('should format humidity percentage with 1 decimal place', () => {
    expect(formatHumidity(80)).toBe('80 %');
    expect(formatHumidity(45.7)).toBe('46 %');
  });
});

describe('formatWeatherCode', () => {
  it('should return correct description for a known weather code', () => {
    expect(formatWeatherCode(0)).toBe('Clear sky');
    expect(formatWeatherCode(1)).toBe('Mainly clear');
  });

  it('should return fallback message for an unknown weather code', () => {
    expect(formatWeatherCode(2342)).toBe('Unknown weather condition');
  });
});

describe('formatTimestamp', () => {
  it('should format ISO timestamp string to local string', () => {
    const isoString = '2026-12-15T12:00:00.000Z';
    const expected = new Date(isoString).toLocaleString();
    expect(formatTimestamp(isoString)).toBe(expected);
  });
});
