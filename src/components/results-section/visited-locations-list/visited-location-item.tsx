import type { SavedLocation } from '../../../types/saved-data-types';
import { SvgIcon } from '../../../utils/svg-helper';
import { VisitedLocationDetails } from './cisited-location-details';
import styles from './visited-location-list.module.css';

interface VisitedLocationItemProps {
  loc: SavedLocation;
  activeLocation: SavedLocation | null;
  onSelectActiveLocation: (id: string) => void;
  onRemoveLocation: (id: string) => void;
  onRefreshLocation: (id: string) => void;
}

export function VisitedLocationItem({
  loc,
  activeLocation,
  onSelectActiveLocation,
  onRemoveLocation,
  onRefreshLocation,
}: VisitedLocationItemProps) {
  return (
    <div
      className={`${styles.locationCard}  ${
        loc.id === activeLocation?.id ? styles.locationCard_active : ''
      }`}
    >
      <VisitedLocationDetails loc={loc} onSelectActiveLocation={onSelectActiveLocation} />
      <span className={styles.locationCard_controls}>
        <button
          type="button"
          aria-label={`remove  ${loc.name}`}
          className={styles.locationCard_removeButton}
          onClick={() => onRemoveLocation(loc.id)}
        >
          ✕
        </button>
        <button
          type="button"
          aria-label={`update  ${loc.name}`}
          className={styles.locationCard_updateButton}
          disabled={loc.status === 'loading'}
          onClick={() => onRefreshLocation(loc.id)}
        >
          <SvgIcon url="./src/assets/icons/update-icon.svg" />
        </button>
      </span>
    </div>
  );
}
