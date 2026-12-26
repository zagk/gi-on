import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorViewProps {
  message?: string;
  retrying: boolean;
  onRetry: () => void;
}

export function ErrorView({ message, retrying, onRetry }: ErrorViewProps) {
  return (
    <div className="glass text-shadow mx-auto my-10 flex max-w-md flex-col items-center rounded-[2rem] px-6 py-10 text-center sm:my-16 sm:px-10">
      <div className="grid size-14 place-items-center rounded-2xl bg-rose-400/15 text-rose-200 ring-1 ring-rose-300/20">
        <AlertTriangle className="size-7" />
      </div>
      <h2 className="mt-5 text-lg font-bold sm:text-xl">날씨를 불러오지 못했어요</h2>
      <p className="mt-2 text-sm leading-relaxed text-white/65">
        {message ?? '네트워크 연결을 확인한 뒤 다시 시도해 주세요.'}
      </p>
      <button
        type="button"
        onClick={onRetry}
        disabled={retrying}
        className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-slate-900 transition hover:bg-white/90 active:scale-95 disabled:cursor-wait disabled:opacity-70"
      >
        <RefreshCw className={`size-4 ${retrying ? 'animate-spin' : ''}`} />
        다시 시도
      </button>
    </div>
  );
}
