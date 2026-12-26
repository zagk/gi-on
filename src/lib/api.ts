import type {
  AirQualityResponse,
  ForecastResponse,
  WeatherBundle,
} from './types';

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const AIR_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const REVERSE_URL = 'https://api.bigdatacloud.net/data/reverse-geocode-client';

/** Fetches the 7-day forecast plus (optional) air quality for the given coordinates. */
export async function fetchWeather(
  lat: number,
  lon: number,
  signal?: AbortSignal,
): Promise<WeatherBundle> {
  const forecastParams = new URLSearchParams({
    latitude: lat.toFixed(4),
    longitude: lon.toFixed(4),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
    ].join(','),
    hourly: ['temperature_2m', 'weather_code', 'precipitation_probability', 'is_day'].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_probability_max',
      'sunrise',
      'sunset',
    ].join(','),
    timezone: 'auto',
    forecast_days: '7',
    wind_speed_unit: 'ms',
    temperature_unit: 'celsius',
  });

  const airParams = new URLSearchParams({
    latitude: lat.toFixed(4),
    longitude: lon.toFixed(4),
    current: 'pm10,pm2_5,us_aqi,european_aqi',
    timezone: 'auto',
  });

  // Air quality is a nice-to-have: never let it block or break the forecast.
  const airPromise = fetch(`${AIR_URL}?${airParams}`, { signal })
    .then(async (res) => (res.ok ? ((await res.json()) as AirQualityResponse) : null))
    .catch(() => null);

  let res: Response;
  try {
    res = await fetch(`${FORECAST_URL}?${forecastParams}`, { signal });
  } catch (error) {
    if ((error as Error | null)?.name === 'AbortError') throw error;
    throw new Error('네트워크에 연결할 수 없어요. 인터넷 연결을 확인한 뒤 다시 시도해 주세요.');
  }
  if (!res.ok) {
    throw new Error(`날씨 서버가 응답하지 않아요. 잠시 후 다시 시도해 주세요. (HTTP ${res.status})`);
  }
  const weather = (await res.json()) as ForecastResponse;
  const air = await airPromise;

  return { weather, air, fetchedAt: Date.now() };
}

export interface ReverseGeocodeResult {
  name: string;
  region: string;
}

/** Turns coordinates into a Korean place name (best effort). */
export async function reverseGeocode(lat: number, lon: number): Promise<ReverseGeocodeResult> {
  try {
    const params = new URLSearchParams({
      latitude: String(lat),
      longitude: String(lon),
      localityLanguage: 'ko',
    });
    const res = await fetch(`${REVERSE_URL}?${params}`);
    if (!res.ok) throw new Error('reverse geocode failed');

    const data = (await res.json()) as {
      city?: string;
      locality?: string;
      principalSubdivision?: string;
      countryName?: string;
    };
    const city = data.city?.trim() || data.principalSubdivision?.trim() || '';
    const locality = data.locality?.trim() || '';
    const parts = [city, locality && locality !== city ? locality : ''].filter(Boolean);
    return {
      name: parts.join(' ') || '현재 위치',
      region: data.principalSubdivision?.trim() || data.countryName?.trim() || '',
    };
  } catch {
    return { name: '현재 위치', region: '' };
  }
}

export interface BrowserPosition {
  lat: number;
  lon: number;
}

export function getBrowserPosition(): Promise<BrowserPosition> {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      reject(new Error('geolocation-unsupported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => resolve({ lat: position.coords.latitude, lon: position.coords.longitude }),
      (error) => reject(error),
      { enableHighAccuracy: false, timeout: 9000, maximumAge: 5 * 60 * 1000 },
    );
  });
}

export function describeGeoError(error: unknown): string {
  const code = (error as { code?: number } | null)?.code;
  if (code === 1) return '위치 권한이 거부되어 있어요. 브라우저 설정에서 위치 권한을 허용해 주세요.';
  if (code === 2) return '현재 위치를 확인할 수 없어요. 잠시 후 다시 시도해 주세요.';
  if (code === 3) return '위치 확인 시간이 초과됐어요. 다시 시도해 주세요.';
  return '위치를 확인하지 못했어요.';
}
