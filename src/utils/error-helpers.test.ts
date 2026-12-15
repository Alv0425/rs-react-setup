import { describe, it, expect } from 'vitest';
import { isAbortError, getErrorMsg } from './error-helpers'; // Укажите правильный путь к ваше у файлу

describe('isAbortError', () => {
  it('should return true for DOMException with name "AbortError"', () => {
    const abortError = new DOMException('Request was aborted', 'AbortError');
    expect(isAbortError(abortError)).toBe(true);
  });

  it('should return false for DOMException with a different name', () => {
    const networkError = new DOMException('Network error occurred', 'NetworkError');
    expect(isAbortError(networkError)).toBe(false);
  });

  it('should return false for a standard Error instance', () => {
    const standardError = new Error('AbortError');
    expect(isAbortError(standardError)).toBe(false);
  });

  it('should return false for non-error values (null, undefined, strings, objects)', () => {
    expect(isAbortError(null)).toBe(false);
    expect(isAbortError(undefined)).toBe(false);
    expect(isAbortError('AbortError')).toBe(false);
    expect(isAbortError({ name: 'AbortError' })).toBe(false);
  });
});

describe('getErrorMsg', () => {
  it('should return the error message when passed an Error instance', () => {
    const error = new Error('Failed to fetch weather data');
    expect(getErrorMsg(error)).toBe('Failed to fetch weather data');
  });

  it('should return the message for subclasses of Error like TypeError', () => {
    const typeError = new TypeError('Invalid parameters');
    expect(getErrorMsg(typeError)).toBe('Invalid parameters');
  });

  it('should return default message "Error occurred" when error is not an instance of Error', () => {
    expect(getErrorMsg('Something went wrong')).toBe('Error occurred');
    expect(getErrorMsg(500)).toBe('Error occurred');
    expect(getErrorMsg(null)).toBe('Error occurred');
    expect(getErrorMsg(undefined)).toBe('Error occurred');
    expect(getErrorMsg({ message: 'Custom object' })).toBe('Error occurred');
  });
});
