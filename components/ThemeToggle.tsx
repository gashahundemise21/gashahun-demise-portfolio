'use client';
import { useEffect, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { applyTheme, storedTheme, type Theme } from '@/lib/theme';

// Day / Night switch. The current theme lives on <html data-theme>, set before paint by the
// script in the root layout; this control reads it from there and writes the visitor's choice.
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};
const current = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark') as Theme;

const options = [
  ['light', 'Day', Sun],
  ['dark', 'Night', Moon],
] as const;

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, current, () => null);

  // Until the visitor picks one, keep following the operating system if it changes.
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: light)');
    const follow = () => { if (!storedTheme()) applyTheme(media.matches ? 'light' : 'dark', false); };
    media.addEventListener('change', follow);
    return () => media.removeEventListener('change', follow);
  }, []);

  return (
    <div className="theme-toggle" role="group" aria-label="Colour theme">
      {options.map(([value, label, Icon]) => (
        <button key={value} type="button" aria-pressed={theme === value} onClick={() => applyTheme(value, true)}>
          <Icon size={14} aria-hidden="true" />
          <span className="theme-label">{label}</span>
        </button>
      ))}
    </div>
  );
}
