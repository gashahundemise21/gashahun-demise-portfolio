// Day / night theme. The visitor's choice is stored in localStorage; without one, the site
// follows the operating system. `themeScript` runs in <head> before first paint, so the page
// never flashes the wrong theme. It also adds the `js` class that scroll-reveal styles key on.
export type Theme = 'light' | 'dark';
export const THEME_KEY = 'theme';

export const themeScript = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';d.dataset.theme=t;d.style.colorScheme=t;d.classList.add('js')})()`;

export function applyTheme(theme: Theme, remember: boolean) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  if (remember) {
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* private mode: the choice lasts for this page only */ }
  }
}

export function storedTheme(): Theme | null {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'light' || t === 'dark' ? t : null;
  } catch {
    return null;
  }
}
