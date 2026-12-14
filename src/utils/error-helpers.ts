export const isAbortError = (error: unknown) =>
  error instanceof DOMException && error.name === 'AbortError';

export const getErrorMsg = (error: unknown) =>
  error instanceof Error ? error.message : 'Error occurred';
