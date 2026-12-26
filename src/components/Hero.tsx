import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Droplets, Leaf, MapPin, Sunrise, Sunset, Umbrella, Wind } from 'lucide-react';
import type { AppLocation, WeatherBundle } from '../lib/types';
import {
  getAqiInfo,
  getCompass,
  getHumidityLabel,
  getTheme,
  getWeatherInfo,
} from '../lib/weather';
import {
  formatClock,
  formatHHMM,
  formatKoDate,
  formatRelativeTime,
  roundTemp,
} from '../lib/format';
import { WeatherIcon } from './WeatherIcon';

interface HeroProps {
  bundle: WeatherBundle;
  location: AppLocation;
  updatedAt: number;
  now: number;
}

const SOURCE_LABEL: Record<AppLocation['source'], string> = {
  auto: '현재 위치',
  manual: '선택한 위치',
  default: '기본 위치',
};

function StatTile({
  icon,
  label,
  value,
  sub,
}: {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  sub: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] px-3.5 py-3 sm:px-4 sm:py-3.5">
      <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-white/90 ring-1 ring-white/10 sm:size-10">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-medium tracking-wide text-white/60 sm:text-xs">{label}</p>
        <p className="mt-0.5 truncate text-[15px] font-semibold leading-tight sm:text-base">
          {value}
        </p>
        <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11px] text-white/60">{sub}</p>
      </div>
    </div>
  );
}

export function Hero({ bundle, location, updatedAt, now }: HeroProps) {
  const { weather, air } = bundle;
  const { current, daily } = weather;
  const isDay = current.is_day === 1;
  const info = getWeatherInfo(current.weather_code);
  const theme = getTheme(info.kind, isDay);

  const temperature = roundTemp(current.temperature_2m);
  const feelsLike = roundTemp(current.apparent_temperature);
  const high = roundTemp(daily.temperature_2m_max[0]);
  const low = roundTemp(daily.temperature_2m_min[0]);
  const humidity = Math.round(current.relative_humidity_2m);
  const windSpeed = current.wind_speed_10m;
  const compass = getCompass(current.wind_direction_10m);
  const pop = daily.precipitation_probability_max[0] ?? 0;

  const aqi = air?.current?.us_aqi ?? null;
  const aqiInfo = getAqiInfo(aqi);
  const pm25 = air?.current?.pm2_5 ?? null;

  const updatedClock = formatClock(new Date(updatedAt), weather.timezone);
  const relativeUpdated = formatRelativeTime(updatedAt, now);

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="glass text-shadow relative flex h-full min-w-0 flex-col overflow-hidden rounded-[2rem] p-5 sm:p-8 lg:p-9"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full opacity-40 blur-3xl"
        style={{ background: `radial-gradient(circle, ${theme.accent}, transparent 68%)` }}
        aria-hidden="true"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <MapPin className="size-4 shrink-0 text-white/80" />
          <h1 className="truncate text-lg font-semibold sm:text-xl">{location.name}</h1>
          <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/75 sm:text-[11px]">
            {SOURCE_LABEL[location.source]}
          </span>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white/85 ring-1 ring-white/10 sm:text-xs">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-300" />
          </span>
          실시간 · {updatedClock} 기준
        </span>
      </div>

      <p className="relative mt-1.5 text-sm text-white/65">
        {formatKoDate(current.time)} · {relativeUpdated} 업데이트
      </p>

      <div className="relative mt-6 flex flex-1 items-center justify-between gap-2 sm:mt-8">
        <div className="min-w-0">
          <div className="flex items-start font-display font-semibold leading-[0.85] tracking-[-0.055em]">
            <span className="text-[5.2rem] sm:text-[7.2rem] lg:text-[8.6rem]">{temperature}</span>
            <span className="mt-1 text-[2.4rem] font-light text-white/85 sm:mt-2 sm:text-[3.4rem] lg:text-[4rem]">
              °
            </span>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-xl font-semibold sm:text-2xl">{info.label}</span>
            <span className="text-sm text-white/70 sm:text-base">체감 {feelsLike}°</span>
          </div>
        </div>

        <div
          className="relative grid size-24 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10 sm:size-36 lg:size-44"
          style={{
            boxShadow: `0 0 80px -10px ${theme.accent}55, inset 0 1px 0 rgba(255,255,255,.25)`,
          }}
        >
          <div
            className="absolute inset-3 rounded-full border border-dashed border-white/10"
            aria-hidden="true"
          />
          <WeatherIcon
            code={current.weather_code}
            isDay={isDay}
            className="animate-float-soft size-12 text-white sm:size-20 lg:size-24"
            strokeWidth={1.5}
          />
        </div>
      </div>

      <div className="relative mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/80 sm:mt-7">
        <span>
          최고 <strong className="font-semibold text-white">{high}°</strong>
        </span>
        <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
        <span>
          최저 <strong className="font-semibold text-white">{low}°</strong>
        </span>
        <span className="hidden h-3.5 w-px bg-white/20 sm:block" aria-hidden="true" />
        <span className="inline-flex items-center gap-1.5">
          <Sunrise className="size-4 text-amber-200" />
          일출 {formatHHMM(daily.sunrise[0])}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Sunset className="size-4 text-orange-200" />
          일몰 {formatHHMM(daily.sunset[0])}
        </span>
      </div>

      <div className="relative mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3 lg:grid-cols-4">
        <StatTile
          icon={<Droplets className="size-[18px]" strokeWidth={1.9} />}
          label="습도"
          value={`${humidity}%`}
          sub={getHumidityLabel(humidity)}
        />
        <StatTile
          icon={<Wind className="size-[18px]" strokeWidth={1.9} />}
          label="바람"
          value={`${windSpeed.toFixed(1)} m/s`}
          sub={compass}
        />
        <StatTile
          icon={<Umbrella className="size-[18px]" strokeWidth={1.9} />}
          label="강수확률"
          value={`${pop}%`}
          sub="오늘 기준"
        />
        <StatTile
          icon={<Leaf className="size-[18px]" strokeWidth={1.9} />}
          label="대기질"
          value={
            <span title={pm25 != null ? `PM2.5 ${Math.round(pm25)}㎍/㎥` : undefined}>
              {aqi != null ? Math.round(aqi) : '--'}
            </span>
          }
          sub={
            <>
              <span
                className="size-1.5 shrink-0 rounded-full"
                style={{ background: aqiInfo.color }}
                aria-hidden="true"
              />
              <span className="truncate">{aqi != null ? aqiInfo.label : '정보 없음'}</span>
            </>
          }
        />
      </div>
    </motion.section>
  );
}
