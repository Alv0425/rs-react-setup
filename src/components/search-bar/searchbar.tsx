import { UnitsToggler } from './units-toggler';
import { LocationsList } from './locations-list';
import { SvgIcon } from '../../utils/svg-helper';
import type { SearchBarProps } from '../../types/ui-components-types';
import type { MeteoApiLocationData } from '../../types/meteo-api-interfaces';
import styles from './searchbar.module.css';
import { useLocationSearch } from '../../hooks/useLocationsSearch';

export function SearchBar({ units, onUnitChange, onSelectLocation }: SearchBarProps) {
  const {
    query,
    suggestions,
    isSearching,
    showDropdown,
    searchError,
    handleInputChange,
    clearSearch,
  } = useLocationSearch();

  const handleSelect = (location: MeteoApiLocationData) => {
    onSelectLocation(location);
    clearSearch();
  };

  return (
    <div className={styles.formWrapper}>
      <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
        <div className={styles.form__inputWrapper}>
          {showDropdown && suggestions.length > 0 && (
            <LocationsList locationsSuggestions={suggestions} onSelectLocation={handleSelect} />
          )}
          {searchError && <div className={styles.form__searchError}>{searchError}</div>}

          <SvgIcon url="./src/assets/icons/search.svg" className={styles.form__searchIcon} />
          <input
            type="text"
            value={query}
            placeholder="Search city..."
            onChange={(e) => handleInputChange(e.target.value)}
            className={styles.form__input}
            aria-label="Search        city"
          />
          <div className={styles.form__searchButtonWrapper}>
            {isSearching && <span className={styles.form__searchSpinner} />}
            <button type="submit" className={styles.form__searchButton}>
              Search
            </button>
          </div>
        </div>
        <UnitsToggler units={units} onUnitChange={onUnitChange} />
      </form>
    </div>
  );
}
