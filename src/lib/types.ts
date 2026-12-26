export interface CurrentWeather {
  time: string;
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  is_day: number;
  precipitation: number;
  weather_code: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  wind_gusts_10m: number;
}

export interface HourlyWeather {
  time: string[];
  temperature_2m: number[];
  weather_code: number[];
  precipitation_probability: number[];
  is_day: number[];
}

export interface DailyWeather {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_probability_max: (number | null)[];
  sunrise: string[];
  sunset: string[];
}

export interface ForecastResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  utc_offset_seconds: number;
  current: CurrentWeather;
  hourly: HourlyWeather;
  daily: DailyWeather;
}

export interface AirQualityResponse {
  current?: {
    time?: string;
    pm10?: number | null;
    pm2_5?: number | null;
    us_aqi?: number | null;
    european_aqi?: number | null;
  };
}

export interface WeatherBundle {
  weather: ForecastResponse;
  air: AirQualityResponse | null;
  fetchedAt: number;
}

export interface AppLocation {
  lat: number;
  lon: number;
  name: string;
  region: string;
  source: 'auto' | 'manual' | 'default';
}

export interface City {
  name: string;
  region: string;
  lat: number;
  lon: number;
  aliases?: string[];
}
