import { useEffect, useRef, useState } from "react";

export const useDebounce = <V>(value: V, debounceMS: number): V => {
  const [debounceValue, setDebounceValue] = useState(value);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setDebounceValue(value);
    }, debounceMS);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [value, debounceMS]);

  return debounceValue;
};
