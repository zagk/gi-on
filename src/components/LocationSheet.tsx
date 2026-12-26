import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronRight, LoaderCircle, LocateFixed, MapPin, Search, X } from 'lucide-react';
import { POPULAR_CITIES, searchCities } from '../lib/cities';
import type { AppLocation, City } from '../lib/types';

interface LocationSheetProps {
  open: boolean;
  current: AppLocation;
  locating: boolean;
  onClose: () => void;
  onSelect: (city: City) => void;
  onUseMyLocation: () => Promise<boolean>;
}

function isCurrent(current: AppLocation, city: City): boolean {
  return current.source === 'manual' && current.name === city.name && current.region === city.region;
}

export function LocationSheet({
  open,
  current,
  locating,
  onClose,
  onSelect,
  onUseMyLocation,
}: LocationSheetProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    setQuery('');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    // Only auto-focus on desktop; on touch devices the keyboard would hide the city list.
    const focusTimer = window.setTimeout(() => {
      if (window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus();
    }, 120);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  const normalizedQuery = query.trim();
  const results = useMemo(() => searchCities(normalizedQuery), [normalizedQuery]);

  const choose = (city: City) => {
    onSelect(city);
    onClose();
  };

  const handleUseMyLocation = async () => {
    const ok = await onUseMyLocation();
    if (ok) onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
          <motion.button
            type="button"
            aria-label="위치 선택 닫기"
            className="absolute inset-0 bg-slate-950/65 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="location-title"
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-[1.75rem] border border-white/15 shadow-2xl backdrop-blur-2xl sm:max-w-lg sm:rounded-[1.75rem]"
            style={{ backgroundColor: 'rgba(12, 20, 44, 0.92)' }}
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/10 to-transparent"
              aria-hidden="true"
            />

            <div className="relative flex items-center justify-between gap-3 px-5 pb-2 pt-5 sm:px-6 sm:pt-6">
              <div>
                <h2 id="location-title" className="text-lg font-bold sm:text-xl">
                  위치 선택
                </h2>
                <p className="mt-0.5 text-xs text-white/55">
                  대한민국 도시·지역을 검색할 수 있어요
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/15 hover:text-white active:scale-95"
                aria-label="닫기"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="relative px-5 pt-3 sm:px-6">
              <div className="flex h-12 items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.07] px-4 transition focus-within:border-white/30 focus-within:bg-white/10">
                <Search className="size-[18px] shrink-0 text-white/50" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  type="search"
                  inputMode="search"
                  enterKeyHint="search"
                  placeholder="도시·지역 검색 (예: 부산, 제주, 수원)"
                  className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40"
                  aria-label="도시 검색"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      inputRef.current?.focus();
                    }}
                    className="grid size-6 shrink-0 place-items-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
                    aria-label="검색어 지우기"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  void handleUseMyLocation();
                }}
                disabled={locating}
                className="mt-3 flex w-full items-center gap-3 rounded-2xl border border-sky-300/20 bg-sky-300/10 px-4 py-3 text-left transition hover:border-sky-300/35 hover:bg-sky-300/15 active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sky-300/15 text-sky-100">
                  {locating ? (
                    <LoaderCircle className="size-5 animate-spin" />
                  ) : (
                    <LocateFixed className="size-5" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">내 위치 자동 감지</span>
                  <span className="mt-0.5 block truncate text-xs text-white/55">
                    브라우저 위치 권한으로 현재 동네를 찾아요
                  </span>
                </span>
                {!locating && <ChevronRight className="size-4 shrink-0 text-white/40" />}
              </button>
            </div>

            <div className="nice-scrollbar relative mt-4 min-h-0 flex-1 overflow-y-auto px-5 pb-6 sm:px-6">
              {normalizedQuery ? (
                <>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold tracking-wide text-white/55">검색 결과</h3>
                    <span className="text-[11px] text-white/40">{results.length}곳</span>
                  </div>

                  {results.length > 0 ? (
                    <ul className="mt-2 space-y-1">
                      {results.map((city) => {
                        const selected = isCurrent(current, city);
                        return (
                          <li key={`${city.name}-${city.region}-${city.lat}`}>
                            <button
                              type="button"
                              onClick={() => choose(city)}
                              className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition hover:bg-white/[0.08] active:scale-[0.995]"
                            >
                              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/[0.07] text-white/70 ring-1 ring-white/10">
                                <MapPin className="size-4" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-semibold">
                                  {city.name}
                                </span>
                                <span className="mt-0.5 block text-[11px] text-white/50">
                                  {city.region}
                                </span>
                              </span>
                              {selected ? (
                                <Check className="size-4 shrink-0 text-emerald-300" />
                              ) : (
                                <ChevronRight className="size-4 shrink-0 text-white/30" />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <div className="mt-4 rounded-2xl border border-dashed border-white/15 px-4 py-8 text-center">
                      <p className="text-sm font-medium text-white/80">검색 결과가 없어요</p>
                      <p className="mt-1 text-xs leading-relaxed text-white/50">
                        도시·군 이름으로 다시 검색해 보세요.
                        <br />
                        예: 춘천, 여수, 서귀포
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <h3 className="text-xs font-semibold tracking-wide text-white/55">
                    자주 찾는 도시
                  </h3>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {POPULAR_CITIES.map((city) => {
                      const selected = isCurrent(current, city);
                      return (
                        <button
                          key={`${city.name}-${city.region}`}
                          type="button"
                          onClick={() => choose(city)}
                          className={`flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 text-left transition active:scale-[0.98] ${
                            selected
                              ? 'border-white/30 bg-white/[0.13]'
                              : 'border-white/10 bg-white/[0.06] hover:border-white/25 hover:bg-white/[0.11]'
                          }`}
                        >
                          <span className="min-w-0">
                            <span className="flex items-center gap-1.5 text-sm font-semibold">
                              <span className="truncate">{city.name}</span>
                              {selected && (
                                <Check className="size-3.5 shrink-0 text-emerald-300" />
                              )}
                            </span>
                            <span className="mt-0.5 block text-[11px] text-white/50">
                              {city.region}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-4 text-center text-[11px] leading-relaxed text-white/35">
                    전국 130여 개 시·군을 검색할 수 있어요
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
