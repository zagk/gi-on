export function LoadingView() {
  return (
    <div
      className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12"
      aria-busy="true"
      aria-label="날씨를 불러오는 중"
    >
      <div className="glass animate-pulse rounded-[2rem] p-5 sm:p-8 lg:col-span-8 lg:p-9">
        <div className="flex items-center justify-between gap-3">
          <div className="h-6 w-36 rounded-full bg-white/10" />
          <div className="h-7 w-28 rounded-full bg-white/10" />
        </div>
        <div className="mt-3 h-4 w-44 rounded-full bg-white/10" />
        <div className="mt-8 flex items-center justify-between gap-4">
          <div>
            <div className="h-28 w-40 rounded-3xl bg-white/10 sm:h-36 sm:w-56" />
            <div className="mt-5 h-7 w-36 rounded-full bg-white/10" />
          </div>
          <div className="size-24 shrink-0 rounded-full bg-white/10 sm:size-36 lg:size-44" />
        </div>
        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="h-[72px] rounded-2xl bg-white/[0.07]" />
          ))}
        </div>
      </div>

      <div className="glass animate-pulse rounded-[2rem] p-5 sm:p-6 lg:col-span-4 lg:p-7">
        <div className="h-6 w-28 rounded-full bg-white/10" />
        <div className="mt-6 space-y-4">
          {[0, 1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <div className="h-4 w-10 rounded-full bg-white/10" />
              <div className="size-6 rounded-full bg-white/10" />
              <div className="h-4 flex-1 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>

      <div className="glass animate-pulse rounded-[2rem] p-5 sm:p-6 lg:col-span-12 lg:p-7">
        <div className="h-6 w-32 rounded-full bg-white/10" />
        <div className="mt-2 h-4 w-48 rounded-full bg-white/10" />
        <div className="mt-6 flex gap-6 overflow-hidden">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
            <div key={item} className="flex w-12 shrink-0 flex-col items-center gap-3">
              <div className="h-4 w-9 rounded-full bg-white/10" />
              <div className="size-7 rounded-full bg-white/10" />
              <div className="h-5 w-8 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
