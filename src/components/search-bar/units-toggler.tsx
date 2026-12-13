import type { UnitsToggleProps } from '../../types/ui-components-types';
import styles from './units-toggler.module.css';

export function UnitsToggler({ units, onUnitChange }: UnitsToggleProps) {
  const isChecked = units === 'imperial';

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onUnitChange(event.target.checked ? 'imperial' : 'metric');
  };

  return (
    <div className={styles.form__toggler}>
      <label className={styles.form__inputTogglerContainer} aria-label="Units">
        <input
          type="checkbox"
          className={styles.form__inputToggler}
          checked={isChecked}
          onChange={handleChange}
        />
        <span className={styles.form__inputTogglerBase}>
          <span className={styles.form__inputTogglerMark} />
          <span className={styles.form__inputTogglerMetric}>°C</span>
          <span className={styles.form__inputTogglerImperial}>°F</span>
          <span className={styles.form__inputTogglerMetricFootnote}>metric</span>
          <span className={styles.form__inputTogglerImperialFootnote}>imperial</span>
        </span>
      </label>
    </div>
  );
}
