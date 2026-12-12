export const METEO_API_ENDPOINTS = {
  SEARCH_LOCATION: 'https://geocoding-api.open-meteo.com/v1/search',
  GET_WEATHER: 'https://api.open-meteo.com/v1/forecast',
};

export const METEO_API_WEATHER_DEFAULTS = {
  current: 'temperature_2m,wind_speed_10m,relative_humidity_2m,weather_code',
  temperature_unit: 'celsius',
  windspeed_unit: 'kmh',
};
