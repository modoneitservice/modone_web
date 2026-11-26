import { useCallback, useEffect, useState } from "react";

/**
 * Loads data once on mount (and again on reload()).
 * `fetcher` must be a stable reference (a module-level function) and receives { signal }.
 */
export function useFetch(fetcher) {
  const [state, setState] = useState({ data: null, loading: true, error: "" });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: "" }));

    fetcher({ signal: controller.signal })
      .then((data) => setState({ data, loading: false, error: "" }))
      .catch((err) => {
        if (controller.signal.aborted) return;
        console.error("Request failed:", err);
        setState({ data: null, loading: false, error: "Unable to load data. Please try again." });
      });

    return () => controller.abort();
  }, [fetcher, tick]);

  const reload = useCallback(() => setTick((t) => t + 1), []);
  return { ...state, reload };
}
