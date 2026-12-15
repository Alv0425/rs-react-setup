import type { MeteoApiLocationData } from './meteo-api-interfaces';
import type { Units } from './saved-data-types';

export interface UnitsToggleProps {
  units: Units;
  onUnitChange: (unit: Units) => void;
}

export interface SearchBarProps {
  units: Units;
  onUnitChange: (units: Units) => void;
  onSelectLocation: (location: MeteoApiLocationData) => void;
}

export interface LocationsListProps {
  locationsSuggestions: MeteoApiLocationData[];
  searchError: string | null;
  onSelectLocation: (location: MeteoApiLocationData) => void;
}
