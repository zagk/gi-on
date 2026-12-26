import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from 'lucide-react';
import { getWeatherInfo } from '../lib/weather';

interface WeatherIconProps {
  code: number;
  isDay?: boolean;
  className?: string;
  strokeWidth?: number;
}

export function WeatherIcon({
  code,
  isDay = true,
  className,
  strokeWidth = 1.75,
}: WeatherIconProps) {
  const { kind } = getWeatherInfo(code);

  let Icon = Cloud;
  switch (kind) {
    case 'clear':
      Icon = isDay ? Sun : Moon;
      break;
    case 'partly':
      Icon = isDay ? CloudSun : CloudMoon;
      break;
    case 'cloudy':
      Icon = Cloud;
      break;
    case 'fog':
      Icon = CloudFog;
      break;
    case 'drizzle':
      Icon = CloudDrizzle;
      break;
    case 'rain':
      Icon = CloudRain;
      break;
    case 'snow':
      Icon = CloudSnow;
      break;
    case 'thunder':
      Icon = CloudLightning;
      break;
  }

  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
