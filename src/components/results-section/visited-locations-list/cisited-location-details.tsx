import type { SavedLocation } from '../../../types/saved-data-types';
import { formatTemperature, formatTimestamp } from '../../../utils/data-formatters';
import styles from './visited-location-list.module.css';

export function VisitedLocationDetails({
  loc,
  onSelectActiveLocation,
}: {
  loc: SavedLocation;
  onSelectActiveLocation: (id: string) => void;
}) {
  return (
    <button
      type="button"
      className={styles.locationCard__select}
      onClick={() => onSelectActiveLocation(loc.id)}
    >
      <div className={styles.locationCard__info}>
        <span className={styles.locationCard__name}>{loc.name}</span>
        <span className={styles.locationCard__country}>{loc.country}</span>
        <span className={`${styles.location__spinner}    ${styles[loc.status]}`}></span>
        {loc.weather && (
          <span className={styles.locationCard__time}>
            {formatTimestamp(loc.weather.fetchedAt)}
          </span>
        )}
        <span className={`${styles.locationCard__statusBadge}    ${styles[loc.status]}`}>
          {loc.status}
        </span>
      </div>

      {loc.weather && (
        <span className={styles.locationCard__temperature}>
          {formatTemperature(loc.weather.tempC, loc.units)}
        </span>
      )}
    </button>
  );
}
