import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import type { WeatherKind, WeatherTheme } from '../lib/weather';

/** Small deterministic PRNG so decorative particles are stable across renders. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Star {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

interface Drop {
  id: number;
  left: number;
  height: number;
  delay: number;
  duration: number;
  opacity: number;
}

interface Flake {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
  drift: number;
}

interface WeatherEffectsProps {
  kind: WeatherKind;
  isDay: boolean;
  theme: WeatherTheme;
}

/** Animated background: theme glow blobs + stars / rain / snow depending on the weather. */
export function WeatherEffects({ kind, isDay, theme }: WeatherEffectsProps) {
  const stars = useMemo<Star[]>(() => {
    if (isDay || (kind !== 'clear' && kind !== 'partly')) return [];
    const random = mulberry32(20261226);
    const count = kind === 'clear' ? 46 : 22;
    return Array.from({ length: count }, (_, id) => ({
      id,
      left: random() * 100,
      top: random() * 74,
      size: 1 + random() * 2.2,
      delay: random() * 6,
      duration: 2.8 + random() * 4.5,
      opacity: 0.35 + random() * 0.65,
    }));
  }, [kind, isDay]);

  const drops = useMemo<Drop[]>(() => {
    if (kind !== 'drizzle' && kind !== 'rain' && kind !== 'thunder') return [];
    const random = mulberry32(20261227);
    const count = kind === 'drizzle' ? 20 : kind === 'rain' ? 36 : 42;
    return Array.from({ length: count }, (_, id) => ({
      id,
      left: random() * 118,
      height: 34 + random() * 52,
      delay: -random() * 1.2,
      duration: 0.55 + random() * 0.5,
      opacity: 0.25 + random() * 0.45,
    }));
  }, [kind]);

  const flakes = useMemo<Flake[]>(() => {
    if (kind !== 'snow') return [];
    const random = mulberry32(20261228);
    return Array.from({ length: 34 }, (_, id) => ({
      id,
      left: random() * 100,
      size: 3 + random() * 5,
      delay: -random() * 14,
      duration: 6 + random() * 8,
      opacity: 0.45 + random() * 0.5,
      drift: -60 + random() * 120,
    }));
  }, [kind]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div
        className="weather-blob"
        style={{
          top: '-24%',
          right: '-14%',
          width: '60vw',
          height: '60vw',
          background: `radial-gradient(circle, ${theme.glow1} 0%, transparent 68%)`,
        }}
      />
      <div
        className="weather-blob"
        style={{
          bottom: '-28%',
          left: '-16%',
          width: '64vw',
          height: '64vw',
          animationDelay: '-7s',
          background: `radial-gradient(circle, ${theme.glow2} 0%, transparent 68%)`,
        }}
      />
      <div className="weather-vignette" />

      {stars.map((star) => (
        <span
          key={`star-${star.id}`}
          className="star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}

      {drops.map((drop) => (
        <span
          key={`drop-${drop.id}`}
          className="rain-drop"
          style={{
            left: `${drop.left}%`,
            height: drop.height,
            opacity: drop.opacity,
            animationDelay: `${drop.delay}s`,
            animationDuration: `${drop.duration}s`,
          }}
        />
      ))}

      {flakes.map((flake) => {
        const style = {
          left: `${flake.left}%`,
          width: flake.size,
          height: flake.size,
          opacity: flake.opacity,
          animationDelay: `${flake.delay}s`,
          animationDuration: `${flake.duration}s`,
          '--drift': `${flake.drift}px`,
        } as CSSProperties;
        return <span key={`flake-${flake.id}`} className="snow-flake" style={style} />;
      })}
    </div>
  );
}
