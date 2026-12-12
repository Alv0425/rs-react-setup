import { useEffect, useState } from 'react';

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  typeGuard: (value: unknown) => value is T,
): [T, (value: T) => void] {
  const [storedValue, setValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      if (!item) return initialValue;
      const data: unknown = JSON.parse(item);
      if (!typeGuard(data)) {
        console.error(`Data from localStorage key "${key}" does not match expected type.`);
        return initialValue;
      }
      return data;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error saving to localStorage:`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
}
