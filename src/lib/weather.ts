import type { ForecastResponse } from './types';

export type WeatherKind =
  | 'clear'
  | 'partly'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunder';

export interface WeatherInfo {
  label: string;
  kind: WeatherKind;
}

/** WMO weather interpretation codes used by Open-Meteo. */
const CODE_MAP: Record<number, WeatherInfo> = {
  0: { label: '맑음', kind: 'clear' },
  1: { label: '대체로 맑음', kind: 'partly' },
  2: { label: '구름 조금', kind: 'partly' },
  3: { label: '흐림', kind: 'cloudy' },
  45: { label: '안개', kind: 'fog' },
  48: { label: '서리 안개', kind: 'fog' },
  51: { label: '약한 이슬비', kind: 'drizzle' },
  53: { label: '이슬비', kind: 'drizzle' },
  55: { label: '짙은 이슬비', kind: 'drizzle' },
  56: { label: '어는 이슬비', kind: 'drizzle' },
  57: { label: '어는 이슬비', kind: 'drizzle' },
  61: { label: '약한 비', kind: 'rain' },
  63: { label: '비', kind: 'rain' },
  65: { label: '강한 비', kind: 'rain' },
  66: { label: '어는 비', kind: 'rain' },
  67: { label: '어는 비', kind: 'rain' },
  71: { label: '약한 눈', kind: 'snow' },
  73: { label: '눈', kind: 'snow' },
  75: { label: '강한 눈', kind: 'snow' },
  77: { label: '눈 날림', kind: 'snow' },
  80: { label: '약한 소나기', kind: 'rain' },
  81: { label: '소나기', kind: 'rain' },
  82: { label: '강한 소나기', kind: 'rain' },
  85: { label: '눈 소나기', kind: 'snow' },
  86: { label: '강한 눈 소나기', kind: 'snow' },
  95: { label: '뇌우', kind: 'thunder' },
  96: { label: '우박 동반 뇌우', kind: 'thunder' },
  99: { label: '강한 우박 동반 뇌우', kind: 'thunder' },
};

export function getWeatherInfo(code: number): WeatherInfo {
  return CODE_MAP[code] ?? { label: '알 수 없음', kind: 'cloudy' };
}

export interface WeatherTheme {
  background: string;
  glow1: string;
  glow2: string;
  accent: string;
  metaColor: string;
}

function makeTheme(
  background: string,
  glow1: string,
  glow2: string,
  accent: string,
  metaColor: string,
): WeatherTheme {
  return { background, glow1, glow2, accent, metaColor };
}

const THEMES: Record<string, WeatherTheme> = {
  'clear-day': makeTheme(
    'linear-gradient(158deg, #0a3f96 0%, #1a6bd6 42%, #56b0ff 100%)',
    'rgba(255, 214, 102, 0.55)',
    'rgba(125, 211, 252, 0.45)',
    '#ffe08a',
    '#0a3f96',
  ),
  'clear-night': makeTheme(
    'linear-gradient(160deg, #050820 0%, #101844 46%, #283078 100%)',
    'rgba(124, 140, 255, 0.45)',
    'rgba(76, 29, 149, 0.5)',
    '#c7d2fe',
    '#050820',
  ),
  'partly-day': makeTheme(
    'linear-gradient(158deg, #164684 0%, #3a78c0 48%, #86bdec 100%)',
    'rgba(255, 224, 130, 0.42)',
    'rgba(147, 197, 253, 0.4)',
    '#ffe4a3',
    '#164684',
  ),
  'partly-night': makeTheme(
    'linear-gradient(160deg, #080d28 0%, #172453 50%, #37477f 100%)',
    'rgba(165, 180, 252, 0.36)',
    'rgba(59, 75, 160, 0.45)',
    '#dbe3ff',
    '#080d28',
  ),
  'cloudy-day': makeTheme(
    'linear-gradient(158deg, #2c3e55 0%, #51657e 50%, #8497ad 100%)',
    'rgba(226, 232, 240, 0.3)',
    'rgba(148, 163, 184, 0.35)',
    '#e2e8f0',
    '#2c3e55',
  ),
  'cloudy-night': makeTheme(
    'linear-gradient(160deg, #0c1425 0%, #223047 50%, #43536a 100%)',
    'rgba(148, 163, 184, 0.25)',
    'rgba(51, 65, 85, 0.45)',
    '#e2e8f0',
    '#0c1425',
  ),
  'fog-day': makeTheme(
    'linear-gradient(158deg, #3a4759 0%, #5f7187 50%, #94a3b5 100%)',
    'rgba(226, 232, 240, 0.35)',
    'rgba(148, 163, 184, 0.35)',
    '#e2e8f0',
    '#3a4759',
  ),
  'fog-night': makeTheme(
    'linear-gradient(160deg, #182130 0%, #344256 50%, #5b6b7f 100%)',
    'rgba(203, 213, 225, 0.25)',
    'rgba(100, 116, 139, 0.4)',
    '#e2e8f0',
    '#182130',
  ),
  'drizzle-day': makeTheme(
    'linear-gradient(160deg, #1a2b43 0%, #34506e 50%, #5e7f9f 100%)',
    'rgba(147, 197, 253, 0.32)',
    'rgba(56, 89, 140, 0.45)',
    '#bfdbfe',
    '#1a2b43',
  ),
  'drizzle-night': makeTheme(
    'linear-gradient(160deg, #0a1526 0%, #1c314c 50%, #3a5778 100%)',
    'rgba(147, 197, 253, 0.24)',
    'rgba(30, 58, 95, 0.5)',
    '#bfdbfe',
    '#0a1526',
  ),
  'rain-day': makeTheme(
    'linear-gradient(160deg, #14243d 0%, #2c4a73 50%, #557ba6 100%)',
    'rgba(125, 211, 252, 0.3)',
    'rgba(30, 64, 110, 0.5)',
    '#bae6fd',
    '#14243d',
  ),
  'rain-night': makeTheme(
    'linear-gradient(160deg, #070f1d 0%, #162a47 50%, #31527a 100%)',
    'rgba(125, 211, 252, 0.22)',
    'rgba(15, 35, 70, 0.55)',
    '#bae6fd',
    '#070f1d',
  ),
  'snow-day': makeTheme(
    'linear-gradient(160deg, #2c4a72 0%, #567aa6 50%, #95b6da 100%)',
    'rgba(224, 242, 254, 0.4)',
    'rgba(125, 211, 252, 0.32)',
    '#e0f2fe',
    '#2c4a72',
  ),
  'snow-night': makeTheme(
    'linear-gradient(160deg, #101d36 0%, #2a4268 50%, #56759e 100%)',
    'rgba(224, 242, 254, 0.28)',
    'rgba(56, 89, 140, 0.45)',
    '#e0f2fe',
    '#101d36',
  ),
  'thunder-day': makeTheme(
    'linear-gradient(160deg, #1b1538 0%, #372a61 50%, #5b4294 100%)',
    'rgba(253, 224, 71, 0.28)',
    'rgba(124, 58, 237, 0.45)',
    '#fde68a',
    '#1b1538',
  ),
  'thunder-night': makeTheme(
    'linear-gradient(160deg, #0e0a21 0%, #251a4a 50%, #44307a 100%)',
    'rgba(253, 224, 71, 0.22)',
    'rgba(91, 33, 182, 0.45)',
    '#fde68a',
    '#0e0a21',
  ),
};

export function getTheme(kind: WeatherKind, isDay: boolean): WeatherTheme {
  const mode = isDay ? 'day' : 'night';
  return THEMES[`${kind}-${mode}`] ?? THEMES[`${kind}-day`] ?? THEMES['clear-day'];
}

export interface AqiInfo {
  label: string;
  color: string;
}

/** US AQI category (Open-Meteo `us_aqi`). */
export function getAqiInfo(aqi: number | null | undefined): AqiInfo {
  if (aqi == null || Number.isNaN(aqi)) return { label: '정보 없음', color: '#94a3b8' };
  if (aqi <= 50) return { label: '좋음', color: '#86efac' };
  if (aqi <= 100) return { label: '보통', color: '#fde047' };
  if (aqi <= 150) return { label: '민감군 주의', color: '#fdba74' };
  if (aqi <= 200) return { label: '나쁨', color: '#fca5a5' };
  if (aqi <= 300) return { label: '매우 나쁨', color: '#d8b4fe' };
  return { label: '위험', color: '#fda4af' };
}

const COMPASS = ['북', '북동', '동', '남동', '남', '남서', '서', '북서'];

export function getCompass(degrees: number): string {
  const index = Math.round((((degrees % 360) + 360) % 360) / 45) % 8;
  return `${COMPASS[index]}풍`;
}

export function getHumidityLabel(humidity: number): string {
  if (humidity < 30) return '건조해요';
  if (humidity < 60) return '쾌적해요';
  return '다소 습해요';
}

/** Cold-to-warm tone used for the weekly temperature range bar. */
export function tempColor(temp: number): string {
  if (temp <= 0) return '#93c5fd';
  if (temp <= 10) return '#67e8f9';
  if (temp <= 20) return '#86efac';
  if (temp <= 27) return '#fde68a';
  if (temp <= 33) return '#fdba74';
  return '#fca5a5';
}

export interface HourlyItem {
  time: string;
  hour: number;
  temp: number;
  code: number;
  pop: number;
  isDay: boolean;
  isNow: boolean;
}

/** Next N hours starting from the hour that contains `current.time`. */
export function buildHourly(weather: ForecastResponse, count = 24): HourlyItem[] {
  const { hourly, current } = weather;
  const currentHourKey = current.time.slice(0, 13);
  let start = hourly.time.findIndex((t) => t.slice(0, 13) >= currentHourKey);
  if (start < 0) start = 0;

  const end = Math.min(hourly.time.length, start + count);
  const items: HourlyItem[] = [];
  for (let i = start; i < end; i++) {
    const time = hourly.time[i];
    items.push({
      time,
      hour: Number(time.slice(11, 13)),
      temp: hourly.temperature_2m[i],
      code: hourly.weather_code[i],
      pop: hourly.precipitation_probability?.[i] ?? 0,
      isDay: hourly.is_day[i] === 1,
      isNow: i === start,
    });
  }
  return items;
}
