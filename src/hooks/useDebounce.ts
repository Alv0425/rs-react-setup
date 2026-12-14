import { useEffect, useState } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [dValue, setDValue] = useState<T>(value);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDValue(value);
    }, delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return dValue;
}
