'use client';
import { useSyncExternalStore } from 'react';
import { profile } from '@/lib/content';

// Live clock in the owner's time zone. The server renders a placeholder, so there is no
// hydration mismatch; the browser fills it in and ticks every second.
const format = new Intl.DateTimeFormat('en-US', { timeZone: profile.timeZone, hour: 'numeric', minute: '2-digit', hour12: true });
const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
};

export function LocalTime() {
  const time = useSyncExternalStore(subscribe, () => format.format(Date.now()), () => null);
  return <time className="clock">{time ?? '-:-- --'}</time>;
}
