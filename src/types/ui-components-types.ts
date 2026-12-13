import type { Units } from './saved-data-types';

export interface UnitsToggleProps {
  units: Units;
  onUnitChange: (unit: Units) => void;
}
