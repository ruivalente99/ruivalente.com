"use client";

import { useQuery } from "@tanstack/react-query";
import { useTheme } from "next-themes";

interface FetchState<T> {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
}

async function fetchData<T>(url: string, signal?: AbortSignal): Promise<T> {
  const timeoutSignal = AbortSignal.timeout(10000);
  const combinedSignal = signal
    ? AbortSignal.any([signal, timeoutSignal])
    : timeoutSignal;

  const response = await fetch(url, {
    signal: combinedSignal,
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return (await response.json()) as T;
}

export function useData<T>(url: string): FetchState<T> {
  const { theme } = useTheme();

  const isDarkSide = theme === "dark-side";
  const apiUrl =
    isDarkSide && !url.includes("/dark-side/")
      ? url.replace("/api/", "/api/dark-side/")
      : url;

  const { data, isLoading, error } = useQuery<T, Error>({
    queryKey: [apiUrl, theme],
    queryFn: ({ signal }) => fetchData<T>(apiUrl, signal),
    staleTime: 1000 * 60 * 5,
    retry: (failureCount, err) => {
      if (err.name === "AbortError" || err.name === "TimeoutError") {
        return false;
      }
      return failureCount < 2;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 3000),
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  });

  return {
    data: data ?? null,
    isLoading,
    error: error ?? null,
  };
}
