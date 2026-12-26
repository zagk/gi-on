/** Rounds a temperature and avoids displaying "-0". */
export function roundTemp(value: number): number {
  const rounded = Math.round(value);
  return rounded === 0 ? 0 : rounded;
}

/** "2026-12-26T17:45" -> "12월 26일 토요일" (timezone-independent). */
export function formatKoDate(isoLocal: string): string {
  const date = new Date(`${isoLocal.slice(0, 10)}T00:00:00Z`);
  return new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'UTC',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  }).format(date);
}

/** Formats an epoch timestamp in the weather location's timezone as "17:45". */
export function formatClock(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('ko-KR', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
}

export function formatHHMM(isoLocal: string): string {
  return isoLocal.slice(11, 16);
}

export function formatRelativeTime(timestamp: number, now: number): string {
  const seconds = Math.max(0, Math.floor((now - timestamp) / 1000));
  if (seconds < 45) return '방금 전';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 1) return '방금 전';
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  return `${Math.floor(hours / 24)}일 전`;
}

export function getDayLabel(dateStr: string, index: number): string {
  if (index === 0) return '오늘';
  if (index === 1) return '내일';
  const date = new Date(`${dateStr}T00:00:00Z`);
  const weekday = ['일', '월', '화', '수', '목', '금', '토'][date.getUTCDay()];
  return `${weekday}요일`;
}

/** "2026-12-26" -> "12/26" */
export function getShortDate(dateStr: string): string {
  const [, month, day] = dateStr.split('-');
  return `${Number(month)}/${Number(day)}`;
}

/** Daytime approximation for Korea (06:00–17:59 KST), used while loading. */
export function isDaytimeInKorea(now: Date = new Date()): boolean {
  const hour = Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Seoul',
      hour: 'numeric',
      hourCycle: 'h23',
    }).format(now),
  );
  return hour >= 6 && hour < 18;
}
