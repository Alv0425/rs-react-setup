import { UnitsToggler } from './units-toggler';
import type { SearchBarProps } from '../../types/ui-components-types';
import styles from './searchbar.module.css';
import { SvgIcon } from '../../utils/svg-helper';

export function SearchBar({ units, onUnitChange }: SearchBarProps) {
  let isSearching = true;
  return (
    <div className={styles.formWrapper}>
      <form className={styles.form}>
        <div className={styles.form__inputWrapper}>
          <SvgIcon url="./src/assets/icons/search.svg" className={styles.form__searchIcon} />
          <input
            type="text"
            placeholder="Search city..."
            className={styles.form__input}
            aria-label="Search city"
          />
          <div className={styles.form__searchButtonWrapper}>
            {isSearching && <span className={styles.form__searchSpinner}></span>}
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
