import type { SavedLocation } from '../../../types/saved-data-types';
import { formatWindSpeed } from '../../../utils/data-formatters';
import { SvgIcon } from '../../../utils/svg-helper';
import { CardBackground } from './card-background';
import { CurrentWeatherBody } from './current-weather-body';
import styles from './current-weather.module.css';
import { WeatherCardFooterContent } from './footer-content';

interface CurrentWeatherProps {
  weatherData: SavedLocation;
  onRefreshLocation: (id: string) => void;
}

export function CurrentWeather({ weatherData, onRefreshLocation }: CurrentWeatherProps) {
  return (
    <article className={styles.currentWeather}>
      <CardBackground weatherData={weatherData} />
      <div className={styles.currentWeather__header}>
        <div className={styles.currentWeather__title}>CURRENT WEATHER</div>
        <div className={`${styles.currentWeather__statusBadge} ${styles[weatherData.status]}`}>
          {weatherData.status}
        </div>
      </div>
      <CurrentWeatherBody weatherData={weatherData} />
      <div className={styles.currentWeather__footer}>
        {weatherData.weather && (
          <WeatherCardFooterContent
            windspeed={formatWindSpeed(weatherData.weather.windSpeedKmh, weatherData.units)}
            humidity={`${weatherData.weather.humidity} %`}
          />
        )}
        <button
          type={'button'}
          className={styles.currentWeather__refreshButton}
          disabled={weatherData.status === 'loading'}
          onClick={() => onRefreshLocation(weatherData.id)}
        >
          <SvgIcon url="./src/assets/icons/update-icon.svg" />
        </button>
      </div>
    </article>
  );
}
