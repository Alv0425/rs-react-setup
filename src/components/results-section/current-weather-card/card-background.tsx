import type { SavedLocation } from '../../../types/saved-data-types';
import { SvgIcon } from '../../../utils/svg-helper';
import styles from './current-weather.module.css';

export function CardBackground({ weatherData }: { weatherData: SavedLocation }) {
  return (
    <>
      <div className={styles.currentWeather__bgRings}>
        <SvgIcon url="#icon-circles" className={styles.currentWeather__rings} />
      </div>
      {weatherData.weather && (
        <SvgIcon
          url={`#icon-weather-codes-${weatherData.weather.code}`}
          className={styles.currentWeather__weatherIcon}
        />
      )}
    </>
  );
}
