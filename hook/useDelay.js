import { useCallback } from "react";

export function useDelay() {
  const wait = useCallback((ms) => {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }, []);

  return wait;
}