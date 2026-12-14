import { useState, useEffect, useRef } from 'react';
import { useDebounce } from './useDebounce';
import { fetchLocationData } from '../meteo-api/meteo-service';
import {
  getState,
  INITIAL_SEARCHBAR_STATE,
  inputChangeHandler,
  isShort,
} from '../utils/searchbar-state-helpers';
import { getErrorMsg, isAbortError } from '../utils/error-helpers';

export function useLocationSearch() {
  const [query, setQuery] = useState('');
  const [state, setState] = useState(INITIAL_SEARCHBAR_STATE);
  const abortControllerRef = useRef<AbortController | null>(null);
  const debouncedQuery = useDebounce(query, 400);

  const handleInputChange = (val: string) => {
    abortControllerRef.current?.abort();
    inputChangeHandler(val, setQuery, setState);
  };

  useEffect(() => {
    if (isShort(debouncedQuery)) return;

    abortControllerRef.current?.abort();
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    fetchLocationData(debouncedQuery.trim(), abortController.signal)
      .then(
        (results) =>
          !abortController.signal.aborted && setState(getState(results, false, true, null)),
      )
      .catch((error: unknown) => {
        if (isAbortError(error)) return;
        if (!abortController.signal.aborted)
          setState(getState([], false, false, getErrorMsg(error)));
      });

    return () => {
      abortController.abort();
    };
  }, [debouncedQuery]);

  const clearSearch = () => {
    abortControllerRef.current?.abort();
    setQuery('');
    setState(INITIAL_SEARCHBAR_STATE);
  };

  return {
    query,
    ...state,
    handleInputChange,
    clearSearch,
  };
}
