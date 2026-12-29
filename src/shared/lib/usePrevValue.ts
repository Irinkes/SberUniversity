import { useRef, useEffect } from "react";

export const usePrevValue = <V>(value: V): V | undefined => {
  const prevValueRef = useRef<V | undefined>(undefined);

  useEffect(() => {
    prevValueRef.current = value;
  }, [value]);

  return prevValueRef.current;
};
