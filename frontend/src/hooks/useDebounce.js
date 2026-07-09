import { useEffect, useState } from "react";

/**
 * Returns a debounced copy of `value`, updating only after `delay` ms
 * of no further changes. Used for search suggestion input.
 */
const useDebounce = (value, delay = 400) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};

export default useDebounce;
