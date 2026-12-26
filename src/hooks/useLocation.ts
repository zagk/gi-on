import { useCallback, useEffect, useRef, useState } from 'react';
import { describeGeoError, getBrowserPosition, reverseGeocode } from '../lib/api';
import { DEFAULT_LOCATION } from '../lib/cities';
import type { AppLocation, City } from '../lib/types';

const MANUAL_KEY = 'gion:manual-location:v1';
const LAST_KEY = 'gion:last-location:v1';

function readStoredLocation(key: string): AppLocation | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AppLocation>;
    if (
      typeof parsed.lat !== 'number' ||
      typeof parsed.lon !== 'number' ||
      typeof parsed.name !== 'string' ||
      !Number.isFinite(parsed.lat) ||
      !Number.isFinite(parsed.lon)
    ) {
      return null;
    }
    return {
      lat: parsed.lat,
      lon: parsed.lon,
      name: parsed.name,
      region: typeof parsed.region === 'string' ? parsed.region : '',
      source: parsed.source === 'manual' ? 'manual' : 'auto',
    };
  } catch {
    return null;
  }
}

function writeStoredLocation(key: string, value: AppLocation | null): void {
  try {
    if (value) localStorage.setItem(key, JSON.stringify(value));
    else localStorage.removeItem(key);
  } catch {
    // Storage can be unavailable (private mode, quota) — ignore.
  }
}

export interface UseLocationResult {
  location: AppLocation;
  locating: boolean;
  notice: string | null;
  dismissNotice: () => void;
  detectMyLocation: () => Promise<boolean>;
  selectCity: (city: City) => void;
}

export function useLocation(): UseLocationResult {
  const [location, setLocation] = useState<AppLocation>(() => {
    const manual = readStoredLocation(MANUAL_KEY);
    if (manual) return { ...manual, source: 'manual' };
    const cached = readStoredLocation(LAST_KEY);
    if (cached) return { ...cached, source: 'auto' };
    return DEFAULT_LOCATION;
  });
  const [locating, setLocating] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const autoStarted = useRef(false);
  const locationRef = useRef(location);
  locationRef.current = location;

  const detect = useCallback(async (userInitiated: boolean): Promise<boolean> => {
    setLocating(true);
    try {
      const position = await getBrowserPosition();
      const place = await reverseGeocode(position.lat, position.lon);
      const next: AppLocation = {
        lat: position.lat,
        lon: position.lon,
        name: place.name,
        region: place.region,
        source: 'auto',
      };
      setLocation(next);
      writeStoredLocation(LAST_KEY, next);
      writeStoredLocation(MANUAL_KEY, null);
      if (userInitiated) setNotice('현재 위치로 설정했어요.');
      return true;
    } catch (error) {
      if (userInitiated) {
        const current = locationRef.current;
        setNotice(`${describeGeoError(error)} ${current.name} 기준으로 표시하고 있어요.`);
      }
      // On initial load we keep the cached location, or Seoul as the default fallback.
      return false;
    } finally {
      setLocating(false);
    }
  }, []);

  // On first visit (no manually chosen city) ask the browser for the current location.
  useEffect(() => {
    if (autoStarted.current) return;
    autoStarted.current = true;
    if (readStoredLocation(MANUAL_KEY)) return;
    void detect(false);
  }, [detect]);

  const detectMyLocation = useCallback(() => detect(true), [detect]);

  const selectCity = useCallback((city: City) => {
    const next: AppLocation = {
      lat: city.lat,
      lon: city.lon,
      name: city.name,
      region: city.region,
      source: 'manual',
    };
    setLocation(next);
    writeStoredLocation(MANUAL_KEY, next);
    writeStoredLocation(LAST_KEY, next);
    setNotice(`${city.name} 날씨를 보여드릴게요.`);
  }, []);

  const dismissNotice = useCallback(() => setNotice(null), []);

  return {
    location,
    locating,
    notice,
    dismissNotice,
    detectMyLocation,
    selectCity,
  };
}
