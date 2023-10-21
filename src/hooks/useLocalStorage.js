import { useEffect, useState } from 'react';

// A small resilient localStorage hook. The app works when storage is blocked.
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      if (typeof window === 'undefined') return initialValue;
      const saved = window.localStorage.getItem(key);
      return saved === null ? initialValue : JSON.parse(saved);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The UI remains usable if storage is denied, full, or disabled.
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
