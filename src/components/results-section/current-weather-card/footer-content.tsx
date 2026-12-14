import { SvgIcon } from '../../../utils/svg-helper';
import styles from './current-weather.module.css';
export function WeatherCardFooterContent({
  windspeed,
  humidity,
}: {
  windspeed: string;
  humidity: string;
}) {
  return (
    <>
      <p className={styles.currentWeather__windSpeed}>
        <span className={styles.currentWeather__badge}>
          <SvgIcon
            url="./src/assets/icons/wind_icon.svg"
            className={styles.currentWeather__badgeIcon}
          />
        </span>
        <span className={styles.currentWeather__badgeInfo}>
          <span className={styles.currentWeather__badgeLabel}>Wind speed</span>
          <span className={styles.currentWeather__badgeData}>{windspeed}</span>
        </span>
      </p>
      <p className={styles.currentWeather__humidity}>
        <span className={styles.currentWeather__badge}>
          <SvgIcon url="./src/assets/icons/drop.svg" className={styles.currentWeather__badgeIcon} />
        </span>
        <span className={styles.currentWeather__badgeInfo}>
          <span className={styles.currentWeather__badgeLabel}>Humidity</span>
          <span className={styles.currentWeather__badgeData}>{humidity}</span>
        </span>
      </p>
    </>
  );
}
