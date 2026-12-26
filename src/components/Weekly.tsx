import { motion } from 'motion/react';
import { CalendarDays } from 'lucide-react';
import type { DailyWeather } from '../lib/types';
import { tempColor } from '../lib/weather';
import { getDayLabel, getShortDate, roundTemp } from '../lib/format';
import { WeatherIcon } from './WeatherIcon';

interface WeeklyProps {
  daily: DailyWeather;
}

export function Weekly({ daily }: WeeklyProps) {
  const count = Math.min(daily.time.length, 7);
  const mins = daily.temperature_2m_min.slice(0, count);
  const maxs = daily.temperature_2m_max.slice(0, count);
  const weekMin = Math.min(...mins);
  const weekMax = Math.max(...maxs);
  const span = Math.max(weekMax - weekMin, 1);

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="glass flex h-full min-w-0 flex-col rounded-[2rem] p-5 sm:p-6 lg:p-7"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="grid size-8 place-items-center rounded-xl bg-white/10 ring-1 ring-white/10">
            <CalendarDays className="size-4" />
          </div>
          <h2 className="text-base font-semibold sm:text-lg">주간 예보</h2>
        </div>
        <span className="text-xs text-white/55">7일</span>
      </div>

      <ul className="mt-4 flex flex-1 flex-col justify-between gap-0.5">
        {daily.time.slice(0, count).map((date, index) => {
          const rawLow = daily.temperature_2m_min[index];
          const rawHigh = daily.temperature_2m_max[index];
          const low = roundTemp(rawLow);
          const high = roundTemp(rawHigh);
          const pop = daily.precipitation_probability_max[index] ?? 0;

          const left = ((rawLow - weekMin) / span) * 100;
          const width = Math.max(((rawHigh - rawLow) / span) * 100, 7);
          const clampedLeft = Math.max(0, Math.min(left, 100 - width));

          return (
            <li
              key={date}
              className={`flex flex-1 items-center rounded-xl px-2 py-1.5 sm:py-2 ${
                index === 0 ? 'bg-white/[0.08] ring-1 ring-white/10' : ''
              }`}
              style={{
                display: 'grid',
                gridTemplateColumns: '3.2rem 1.6rem 2.2rem 2rem minmax(0, 1fr) 2rem',
                columnGap: '0.4rem',
                alignItems: 'center',
              }}
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white/95">
                  {getDayLabel(date, index)}
                </p>
                <p className="text-[10px] leading-tight text-white/45">{getShortDate(date)}</p>
              </div>

              <div className="grid place-items-center">
                <WeatherIcon
                  code={daily.weather_code[index]}
                  isDay
                  className="size-[22px] text-white/95"
                  strokeWidth={1.8}
                />
              </div>

              <span
                className={`text-right text-[11px] font-medium tabular-nums ${
                  pop >= 10 ? 'text-sky-200' : 'text-white/30'
                }`}
                aria-label={`강수확률 ${pop}%`}
              >
                {pop}%
              </span>

              <span className="text-right font-display text-sm font-medium tabular-nums text-white/60">
                {low}°
              </span>

              <div className="relative h-1.5 rounded-full bg-white/15" aria-hidden="true">
                <div
                  className="absolute inset-y-0 rounded-full"
                  style={{
                    left: `${clampedLeft}%`,
                    width: `${width}%`,
                    background: `linear-gradient(90deg, ${tempColor(rawLow)}, ${tempColor(rawHigh)})`,
                    boxShadow: '0 0 10px rgba(255,255,255,.18)',
                  }}
                />
              </div>

              <span className="text-right font-display text-sm font-semibold tabular-nums">
                {high}°
              </span>
            </li>
          );
        })}
      </ul>
    </motion.section>
  );
}
