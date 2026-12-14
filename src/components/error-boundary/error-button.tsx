import { useState } from 'react';
import styles from './error-boundary.module.css';

export function ErrorTestButton() {
  const [isTestError, setIsTestError] = useState(false);

  if (isTestError) {
    throw new Error('Error  Boundary  caught  rendering  error  (test)');
  }

  return (
    <button type="button" className={styles.errorButton} onClick={() => setIsTestError(true)}>
      TEST ERROR
    </button>
  );
}
