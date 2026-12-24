import { DARK_MODE_QUERY, THEME_STORAGE_KEY, type Theme } from '@/config/theme';

let memoryTheme: Theme | null = null;

function resolveTheme(): Theme {
  if (memoryTheme) return memoryTheme;

  let theme: string | null = null;

  try {
    theme = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    // Storage is blocked
  }

  if (theme === 'light' || theme === 'dark') return theme;
  return window.matchMedia(DARK_MODE_QUERY).matches ? 'dark' : 'light';
}

// Without this, every element with a color transition would fade separately.
function withoutTransitions(update: () => void) {
  const style = document.createElement('style');
  style.textContent = '*,*::before,*::after{transition:none!important}';
  document.head.appendChild(style);
  update();

  void window.getComputedStyle(document.body).color;
  setTimeout(() => style.remove(), 1);
}

function applyTheme() {
  const { classList } = document.documentElement;
  const isDark = resolveTheme() === 'dark';
  if (classList.contains('dark') === isDark) return;

  withoutTransitions(() => classList.toggle('dark', isDark));
}

export function toggleTheme() {
  const isDark = document.documentElement.classList.contains('dark');
  const next: Theme = isDark ? 'light' : 'dark';

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
    memoryTheme = null;
  } catch {
    memoryTheme = next;
  }

  applyTheme();
}

export function watchTheme() {
  const media = window.matchMedia(DARK_MODE_QUERY);
  applyTheme();
  media.addEventListener('change', applyTheme);
  window.addEventListener('storage', applyTheme);

  return () => {
    media.removeEventListener('change', applyTheme);
    window.removeEventListener('storage', applyTheme);
  };
}
