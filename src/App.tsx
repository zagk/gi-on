import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Hourly } from './components/Hourly';
import { Weekly } from './components/Weekly';
import { WeatherEffects } from './components/WeatherEffects';
import { LocationSheet } from './components/LocationSheet';
import { Toast } from './components/Toast';
import { LoadingView } from './components/LoadingView';
import { ErrorView } from './components/ErrorView';
import { useLocation } from './hooks/useLocation';
import { useNow } from './hooks/useNow';
import { useWeather } from './hooks/useWeather';
import { isDaytimeInKorea } from './lib/format';
import { getTheme, getWeatherInfo } from './lib/weather';

export default function App() {
  const { location, locating, notice, dismissNotice, detectMyLocation, selectCity } =
    useLocation();
  const [sheetOpen, setSheetOpen] = useState(false);
  const now = useNow(30000);

  const { data, isPending, isError, error, isFetching, refetch, dataUpdatedAt } =
    useWeather(location);

  const openSheet = useCallback(() => setSheetOpen(true), []);
  const closeSheet = useCallback(() => setSheetOpen(false), []);

  const kind = data ? getWeatherInfo(data.weather.current.weather_code).kind : 'partly';
  const isDay = data ? data.weather.current.is_day === 1 : isDaytimeInKorea(new Date(now));
  const theme = getTheme(kind, isDay);

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme.metaColor);
  }, [theme.metaColor]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(dismissNotice, 4500);
    return () => window.clearTimeout(timer);
  }, [notice, dismissNotice]);

  return (
    <div
      className="relative min-h-dvh overflow-x-hidden font-sans text-white antialiased selection:bg-white/25"
      style={{ background: theme.background }}
    >
      <WeatherEffects kind={kind} isDay={isDay} theme={theme} />

      <div className="relative z-10 flex min-h-dvh flex-col">
        <Header
          location={location}
          locating={locating}
          isFetching={isFetching}
          onOpenLocation={openSheet}
          onUseMyLocation={() => {
            void detectMyLocation();
          }}
          onRefresh={() => {
            void refetch();
          }}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-8 pt-4 sm:px-6 sm:pt-6">
          {isPending ? (
            <LoadingView />
          ) : isError || !data ? (
            <ErrorView
              message={error instanceof Error ? error.message : undefined}
              retrying={isFetching}
              onRetry={() => {
                void refetch();
              }}
            />
          ) : (
            <div key={`${location.lat.toFixed(4)}-${location.lon.toFixed(4)}`}>
              <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-8">
                  <Hero bundle={data} location={location} updatedAt={dataUpdatedAt} now={now} />
                </div>
                <div className="min-w-0 lg:col-span-4">
                  <Weekly daily={data.weather.daily} />
                </div>
                <div className="min-w-0 lg:col-span-12">
                  <Hourly weather={data.weather} />
                </div>
              </div>
            </div>
          )}
        </main>

        <footer className="mx-auto w-full max-w-6xl px-4 pb-7 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-1.5 border-t border-white/10 pt-5 text-center text-[11px] text-white/45 sm:flex-row sm:text-left">
            <p>날씨 데이터 Open-Meteo · 위치 BigDataCloud</p>
            <p>10분마다 자동으로 업데이트돼요</p>
          </div>
        </footer>
      </div>

      <LocationSheet
        open={sheetOpen}
        current={location}
        locating={locating}
        onClose={closeSheet}
        onSelect={selectCity}
        onUseMyLocation={detectMyLocation}
      />
      <Toast message={notice} />
    </div>
  );
}
