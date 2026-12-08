import { useCallback, useEffect, useRef, useState } from "react";

// Pause for active pointer use, not for a stationary cursor left over a photo.
export function useCarouselInteraction() {
  const [active, setActive] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearTimer = useCallback(() => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
  }, []);
  const release = useCallback(() => {
    clearTimer();
    setActive(false);
  }, [clearTimer]);
  const move = useCallback(() => {
    clearTimer();
    setActive(true);
    timer.current = setTimeout(() => {
      timer.current = null;
      setActive(false);
    }, 1000);
  }, [clearTimer]);
  const hold = useCallback(() => {
    clearTimer();
    setActive(true);
  }, [clearTimer]);
  useEffect(() => clearTimer, [clearTimer]);
  return { active, move, hold, release };
}