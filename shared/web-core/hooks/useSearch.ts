"use client";

import { useState, useCallback } from "react";

type UseSearchOptions = {
  apiUrl: string;
};

export function useSearch<T = unknown>({ apiUrl }: UseSearchOptions) {
  const [results, setResults] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);

  const search = useCallback(
    async (query: string) => {
      setLoading(true);
      try {
        const res = await fetch(`${apiUrl}?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data.results ?? []);
      } finally {
        setLoading(false);
      }
    },
    [apiUrl],
  );

  return { results, loading, search };
}
