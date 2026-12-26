import { useQuery } from '@tanstack/react-query';
import { fetchWeather } from '../lib/api';

/** Open-Meteo updates its models every 15 minutes; polling every 10 minutes keeps the page fresh. */
export const REFRESH_INTERVAL_MS = 10 * 60 * 1000;

export function useWeather(location: { lat: number; lon: number }) {
  return useQuery({
    queryKey: ['weather', location.lat.toFixed(4), location.lon.toFixed(4)],
    queryFn: ({ signal }) => fetchWeather(location.lat, location.lon, signal),
    staleTime: 5 * 60 * 1000,
    refetchInterval: REFRESH_INTERVAL_MS,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
    retry: 2,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 5000),
  });
}
