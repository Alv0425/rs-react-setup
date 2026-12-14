import type { SavedLocation } from '../../../types/saved-data-types';
import {
  formatTemperature,
  formatWeatherCode,
  formatWindSpeed,
} from '../../../utils/data-formatters';
import { CardBackground } from './card-background';
import styles from './current-weather.module.css';
import { WeatherCardFooterContent } from './footer-content';

interface CurrentWeatherProps {
  weatherData: SavedLocation;
}

export function CurrentWeather({ weatherData }: CurrentWeatherProps) {
  return (
    <article className={styles.currentWeather}>
      <CardBackground weatherData={weatherData} />
      <div className={styles.currentWeather__header}>
        <div className={styles.currentWeather__title}>CURRENT WEATHER</div>
      </div>
      <div className={styles.currentWeather__body}>
        <div className={styles.currentWeather__details}>
          <p className={styles.currentWeather__location}>
            {`${weatherData.name}`}
            {weatherData.country ? `, ${weatherData.country}` : ''}
          </p>
          <p
            className={styles.currentWeather__coordinates}
          >{`${weatherData.longitude}, ${weatherData.latitude},`}</p>
          {weatherData.weather && (
            <>
              <p className={styles.currentWeather__temperature}>
                {formatTemperature(weatherData.weather.tempC, weatherData.units)}
              </p>
              <p className={styles.currentWeather__weatherCode}>
                {formatWeatherCode(weatherData.weather.code)}
              </p>
            </>
          )}
        </div>
      </div>
      <div className={styles.currentWeather__footer}>
        {weatherData.weather && (
          <WeatherCardFooterContent
            windspeed={formatWindSpeed(weatherData.weather.windSpeedKmh, weatherData.units)}
            humidity={`${weatherData.weather.humidity} %`}
          />
        )}
      </div>
    </article>
  );
}
