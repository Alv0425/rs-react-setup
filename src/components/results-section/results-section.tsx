import type { SavedLocation } from '../../types/saved-data-types';
import { CurrentWeather } from './current-weather-card/results-current';
import styles from './results-section.module.css';
import { VisitedLocationsList } from './visited-locations-list/visited-location-list';

interface ResultsSectionProps {
  locations: SavedLocation[];
  activeLocationId: string | null;
  onSelectActiveLocation: (id: string) => void;
  onRemoveLocation: (id: string) => void;
  onRefreshLocation: (id: string) => void;
}

export function ResultsSection({
  locations,
  activeLocationId,
  onSelectActiveLocation,
  onRemoveLocation,
  onRefreshLocation,
}: ResultsSectionProps) {
  const activeLocation = locations.find((loc) => loc.id === activeLocationId) ?? locations[0];
  if (locations.length === 0) {
    return null;
  }
  return (
    <section className={styles.results__wrapper}>
      {activeLocation && (
        <CurrentWeather weatherData={activeLocation} onRefreshLocation={onRefreshLocation} />
      )}
      <VisitedLocationsList
        locations={locations}
        activeLocation={activeLocation}
        onRemoveLocation={onRemoveLocation}
        onSelectActiveLocation={onSelectActiveLocation}
        onRefreshLocation={onRefreshLocation}
      />
    </section>
  );
}
