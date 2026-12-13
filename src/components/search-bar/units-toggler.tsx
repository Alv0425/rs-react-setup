import type { UnitsToggleProps } from '../../types/ui-components-types';
import styles from './units-toggler.module.css';

export function UnitsToggler({ units, onUnitChange }: UnitsToggleProps) {
  const isChecked = units === 'imperial';

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onUnitChange(event.target.checked ? 'imperial' : 'metric');
  };

  return (
    <div className={styles.form__toggler}>
      <label className={styles.form__inputTogglerContainer}>
        <input
          type="checkbox"
          className={styles.form__inputToggler}
          checked={isChecked}
          onChange={handleChange}
          aria-label="Units"
        />
        <span className={styles.form__inputTogglerBase}>
          <span className={styles.form__inputTogglerMark} />
          <span className={styles.form__inputTogglerMetric}>°C Metric</span>
          <span className={styles.form__inputTogglerImperial}>°F Imperial</span>
        </span>
      </label>
    </div>
  );
}
