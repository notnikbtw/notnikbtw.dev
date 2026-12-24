'use client';

import { useSyncExternalStore } from 'react';
import { DEFAULT_FONT, READABLE_FONT, FONT_STORAGE_KEY } from '@/config/fonts';

function subscribe(listener: () => void) {
  window.addEventListener('font-change', listener);
  return () => window.removeEventListener('font-change', listener);
}

function isReadable() {
  return document.documentElement.dataset.font === READABLE_FONT;
}

export function ReadabilityToggle() {
  const readable = useSyncExternalStore(subscribe, isReadable, () => false);

  function toggle(checked: boolean) {
    const font = checked ? READABLE_FONT : DEFAULT_FONT;
    document.documentElement.dataset.font = font;
    try {
      window.localStorage.setItem(FONT_STORAGE_KEY, font);
    } catch {
      // Switching still works when browser storage is blocked.
    }
    window.dispatchEvent(new Event('font-change'));
  }

  return (
    <label className="settings-menu-item font-(family-name:--font-ibm-plex-mono)">
      <input
        type="checkbox"
        role="switch"
        checked={readable}
        onChange={event => toggle(event.target.checked)}
        autoComplete="off"
        className="peer sr-only"
      />
      Readable font
      <span
        aria-hidden="true"
        className="border-border bg-muted peer-checked:border-primary peer-checked:bg-primary peer-checked:*:bg-primary-foreground inline-flex h-5 w-9 shrink-0 items-center border p-0.5 peer-checked:*:translate-x-4"
      >
        <span className="bg-muted-foreground block size-3.5" />
      </span>
    </label>
  );
}
