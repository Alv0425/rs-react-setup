import type { SavedLocation } from '../../../types/saved-data-types';
import {
  formatTemperature,
  formatTimestamp,
  formatWeatherCode,
} from '../../../utils/data-formatters';
import styles from './current-weather.module.css';

export function CurrentWeatherBody({ weatherData }: { weatherData: SavedLocation }) {
  return (
    <div className={styles.currentWeather__body}>
      <div className={styles.currentWeather__details}>
        <p className={styles.currentWeather__location}>
          {`${weatherData.name}`}
          {weatherData.country ? `,  ${weatherData.country}` : ''}
        </p>
        <p
          className={styles.currentWeather__coordinates}
        >{`${weatherData.longitude},  ${weatherData.latitude},`}</p>
        {weatherData.weather && (
          <>
            <p className={styles.currentWeather__temperature}>
              {formatTemperature(weatherData.weather.tempC, weatherData.units)}
            </p>
            <p className={styles.currentWeather__weatherCode}>
              {formatWeatherCode(weatherData.weather.code)}
            </p>
            <p className={styles.currentWeather__weatherUpd}>
              <span>last update:</span>
              <span>{formatTimestamp(weatherData.weather.fetchedAt)}</span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
