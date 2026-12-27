'use client';

import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';

export function useLocalStorageState<T>(
  key: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>, () => void] {
  const [state, setState] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        const parsed = JSON.parse(raw) as Partial<T>;
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          setState({ ...initialValue, ...parsed });
        } else {
          setState(parsed as T);
        }
      }
    } catch {
      // Ignore malformed JSON or restricted storage
    } finally {
      setHydrated(true);
    }
    // Intentionally run once per key mount so edits aren't clobbered
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Ignore quota or private-browsing errors
    }
  }, [key, state, hydrated]);

  const reset = () => {
    setState(initialValue);
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage errors
    }
  };

  return [state, setState, reset];
}