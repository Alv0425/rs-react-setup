import type { LocationsListProps } from '../../types/ui-components-types';
import styles from './locations-list.module.css';

export function LocationsList({
  locationsSuggestions,
  searchError,
  onSelectLocation,
}: LocationsListProps) {
  return (
    <ul className={styles.form__locationsList}>
      {searchError && (
        <li className={`${styles.form__locationsListItem} ${styles.form__locationsListItemError}`}>
          ⚠️ {searchError}
        </li>
      )}
      {!searchError && locationsSuggestions.length === 0 && (
        <li className={`${styles.form__locationsListItem} ${styles.form__locationsListItemEmpty}`}>
          Nothing found
        </li>
      )}
      {locationsSuggestions.map((item) => (
        <li key={item.id} className={styles.form__locationsListItem}>
          <button
            className={styles.form__locationListItemButton}
            onClick={() => onSelectLocation(item)}
          >
            <span className={styles.form__locationName}>{item.name}</span>
            <span className={styles.form__locationDetails}>
              {item.admin1 ? `${item.admin1},   ` : ''}
              {item.country || ''}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
