'use client';

import { Check, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePalette } from '@/components/providers/use-palette';
import { PALETTES } from '@/config/palettes';
import { ReadabilityToggle } from '@/components/readability-toggle';

const MENU_ID = 'appearance-settings';

export function PaletteSelect() {
  const { palette, setPalette } = usePalette();

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        popoverTarget={MENU_ID}
        aria-haspopup="dialog"
        aria-label="Appearance settings"
        title="Appearance settings"
        className="text-muted-foreground hover:text-foreground hover:bg-muted/50 has-[+:popover-open]:bg-muted has-[+:popover-open]:text-foreground [anchor-name:--appearance-settings]"
      >
        <Palette className="size-4" aria-hidden="true" />
      </Button>

      <div
        id={MENU_ID}
        popover="auto"
        role="dialog"
        aria-label="Appearance settings"
        className="settings-menu bg-popover text-popover-foreground ring-foreground/10 w-56 font-mono text-xs shadow-md ring-1"
      >
        <p
          aria-hidden="true"
          className="text-muted-foreground p-2 text-[11px] tracking-wider uppercase"
        >
          Appearance
        </p>
        <fieldset>
          <legend className="sr-only">Color theme</legend>
          {PALETTES.map(option => (
            <label key={option.id} className="settings-menu-item">
              <input
                type="radio"
                name="palette"
                value={option.id}
                checked={palette === option.id}
                onChange={() => setPalette(option.id)}
                autoComplete="off"
                className="peer sr-only"
              />
              {option.label}
              <Check
                className="invisible size-4 peer-checked:visible"
                aria-hidden="true"
              />
            </label>
          ))}
        </fieldset>
        <hr className="border-border" />
        <ReadabilityToggle />
      </div>
    </>
  );
}
