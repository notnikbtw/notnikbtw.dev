export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'theme';
export const DARK_MODE_QUERY = '(prefers-color-scheme: dark)';

// Runs before first paint. Anything other than "light" or "dark" follows the system.
export const THEME_INIT_SCRIPT = `{let t;try{t=localStorage.getItem('${THEME_STORAGE_KEY}')}catch{}document.documentElement.classList.toggle('dark',t==='dark'||(t!=='light'&&matchMedia('${DARK_MODE_QUERY}').matches))}`;
