import type { SavedLocation } from '../../../types/saved-data-types';
import { SvgIcon } from '../../../utils/svg-helper';
import { VisitedLocationItem } from './visited-location-item';
import styles from './visited-location-list.module.css';

interface VisitedLocationsListProps {
  locations: SavedLocation[];
  activeLocation: SavedLocation;
  onSelectActiveLocation: (id: string) => void;
  onRemoveLocation: (id: string) => void;
  onRefreshLocation: (id: string) => void;
}

export function VisitedLocationsList({
  locations,
  activeLocation,
  onSelectActiveLocation,
  onRemoveLocation,
  onRefreshLocation,
}: VisitedLocationsListProps) {
  return (
    <div className={styles.results__visitedList}>
      <div className={styles.results__visitedListHeader}>
        <span className={styles.results__badge}>
          <SvgIcon
            url="./src/assets/icons/history-icon.svg"
            className={styles.results__badgeIcon}
          />
        </span>
        <h2>Visited locations</h2>
      </div>
      <p>Revisit a recently searched city.</p>
      <div className={styles.results__locationsList}>
        {locations.map((loc) => (
          <VisitedLocationItem
            key={loc.id}
            loc={loc}
            activeLocation={activeLocation}
            onRemoveLocation={onRemoveLocation}
            onSelectActiveLocation={onSelectActiveLocation}
            onRefreshLocation={onRefreshLocation}
          />
        ))}
      </div>
    </div>
  );
}
