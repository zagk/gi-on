import {
  ChevronDown,
  CloudSun,
  LoaderCircle,
  LocateFixed,
  MapPin,
  RefreshCw,
} from 'lucide-react';
import type { AppLocation } from '../lib/types';

interface HeaderProps {
  location: AppLocation;
  locating: boolean;
  isFetching: boolean;
  onOpenLocation: () => void;
  onUseMyLocation: () => void;
  onRefresh: () => void;
}

export function Header({
  location,
  locating,
  isFetching,
  onOpenLocation,
  onUseMyLocation,
  onRefresh,
}: HeaderProps) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 pb-1 pt-5 sm:px-6 sm:pt-7">
      <div className="flex shrink-0 items-center gap-2.5">
        <div className="glass grid size-10 place-items-center rounded-2xl sm:size-11">
          <CloudSun className="size-5 text-white" strokeWidth={2} />
        </div>
        <div className="leading-none">
          <p className="font-display text-lg font-bold tracking-tight sm:text-xl">GI-ON</p>
          <p className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.24em] text-white/55 sm:block">
            Weather
          </p>
        </div>
      </div>

      <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onOpenLocation}
          className="glass flex h-10 min-w-0 items-center gap-1.5 rounded-2xl px-3 text-sm font-medium transition hover:bg-white/15 active:scale-[0.98] sm:h-11 sm:gap-2 sm:px-4"
          aria-label={`위치 변경. 현재 위치: ${location.name}`}
          title="위치 변경"
        >
          <MapPin className="size-4 shrink-0 text-white/80" />
          <span className="max-w-[6.5rem] truncate sm:max-w-[14rem]">{location.name}</span>
          <ChevronDown className="size-4 shrink-0 text-white/55" />
        </button>

        <button
          type="button"
          onClick={onUseMyLocation}
          disabled={locating}
          className="glass grid size-10 shrink-0 place-items-center rounded-2xl transition hover:bg-white/15 active:scale-95 disabled:cursor-wait disabled:opacity-70 sm:size-11"
          aria-label="내 위치로 설정"
          title="내 위치로 설정"
        >
          {locating ? (
            <LoaderCircle className="size-[18px] animate-spin text-sky-100" />
          ) : (
            <LocateFixed className="size-[18px]" />
          )}
        </button>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isFetching}
          className="glass grid size-10 shrink-0 place-items-center rounded-2xl transition hover:bg-white/15 active:scale-95 disabled:cursor-wait disabled:opacity-70 sm:size-11"
          aria-label="날씨 새로고침"
          title="새로고침"
        >
          <RefreshCw className={`size-[18px] ${isFetching ? 'animate-spin' : ''}`} />
        </button>
      </div>
    </header>
  );
}
