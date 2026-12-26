import { motion } from 'motion/react';
import { Clock, Droplets } from 'lucide-react';
import type { ForecastResponse } from '../lib/types';
import { buildHourly } from '../lib/weather';
import { roundTemp } from '../lib/format';
import { WeatherIcon } from './WeatherIcon';

const COL_WIDTH = 76;
const CHART_HEIGHT = 56;
/** Matches the layout below the time label: 20px + 12px + 40px + 12px. */
const CHART_TOP = 84;

interface Point {
  x: number;
  y: number;
}

/** Satisfies the original points with Catmull-Rom style cubic Béziers. */
function smoothPath(points: Point[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

interface HourlyProps {
  weather: ForecastResponse;
}

export function Hourly({ weather }: HourlyProps) {
  const items = buildHourly(weather, 24);
  const temps = items.map((item) => item.temp);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const span = Math.max(max - min, 0.1);
  const pad = 8;

  const points: Point[] = items.map((item, index) => ({
    x: index * COL_WIDTH + COL_WIDTH / 2,
    y: pad + ((max - item.temp) / span) * (CHART_HEIGHT - pad * 2),
  }));
  const line = smoothPath(points);
  const area =
    points.length > 0
      ? `${line} L ${points[points.length - 1].x} ${CHART_HEIGHT} L ${points[0].x} ${CHART_HEIGHT} Z`
      : '';
  const stripWidth = items.length * COL_WIDTH;

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className="glass min-w-0 rounded-[2rem] p-5 sm:p-6 lg:p-7"
    >
      <div className="flex items-center gap-2.5">
        <div className="grid size-8 place-items-center rounded-xl bg-white/10 ring-1 ring-white/10">
          <Clock className="size-4" />
        </div>
        <div>
          <h2 className="text-base font-semibold sm:text-lg">시간별 예보</h2>
          <p className="mt-0.5 text-xs text-white/55">지금부터 24시간 · 좌우로 스크롤해 보세요</p>
        </div>
      </div>

      <div className="no-scrollbar mt-3 snap-x overflow-x-auto overscroll-x-contain pb-1">
        <div className="relative" style={{ width: stripWidth }}>
          <svg
            className="pointer-events-none absolute left-0"
            style={{ top: CHART_TOP }}
            width={stripWidth}
            height={CHART_HEIGHT}
            viewBox={`0 0 ${stripWidth} ${CHART_HEIGHT}`}
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hourly-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={area} fill="url(#hourly-area)" />
            <path
              d={line}
              stroke="rgba(255,255,255,0.88)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {points.map((point, index) =>
              index === 0 ? (
                <g key={index}>
                  <circle cx={point.x} cy={point.y} r="6" fill="rgba(255,255,255,0.22)" />
                  <circle cx={point.x} cy={point.y} r="3.2" fill="#ffffff" />
                </g>
              ) : (
                <circle
                  key={index}
                  cx={point.x}
                  cy={point.y}
                  r="2.1"
                  fill="rgba(255,255,255,0.82)"
                />
              ),
            )}
          </svg>

          <div className="relative flex">
            {items.map((item) => (
              <div
                key={item.time}
                className="flex shrink-0 snap-start flex-col items-center"
                style={{ width: COL_WIDTH }}
              >
                <span
                  className={`flex h-5 items-center justify-center rounded-full px-2 text-xs font-medium leading-none ${
                    item.isNow
                      ? 'bg-white/20 text-white ring-1 ring-white/20'
                      : 'text-white/60'
                  }`}
                >
                  {item.isNow ? '지금' : `${item.hour}시`}
                </span>

                <div className="mt-3 grid h-10 place-items-center">
                  <WeatherIcon
                    code={item.code}
                    isDay={item.isDay}
                    className="size-[26px] text-white"
                    strokeWidth={1.8}
                  />
                </div>

                {/* Reserved space for the temperature curve (see CHART_TOP). */}
                <div className="mt-3 h-14" aria-hidden="true" />

                <span className="mt-2 flex h-6 items-center font-display text-base font-semibold tabular-nums tracking-tight">
                  {roundTemp(item.temp)}°
                </span>
                <span
                  className={`mt-1 flex h-4 items-center gap-0.5 text-[11px] font-medium tabular-nums ${
                    item.pop > 0 ? 'text-sky-200' : 'text-white/30'
                  }`}
                >
                  <Droplets className="size-2.5" strokeWidth={2.2} />
                  {item.pop}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
