import { useEffect, useState } from "react";

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useFetch<T>(url: string): FetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setData(data);
      })
      .catch(() => {
        if (!cancelled) setError("Failed to fetch products");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    // cleanup
    return () => {
      cancelled = true;
    };
  }, [url]);

  return { data, loading, error };
}
