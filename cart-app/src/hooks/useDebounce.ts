import { useState, useEffect } from "react";

export function useDebounce<T>(value: T, delay: number = 1000): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  });

  return debounced;
}
