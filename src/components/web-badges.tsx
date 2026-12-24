'use client';

import { Fragment } from 'react';
import Image from 'next/image';
import { Link } from '@/components/ui/link';
import { webBadges } from '@/config/badges';

export function WebBadges({ inspectMode }: { inspectMode: boolean }) {
  if (webBadges.length === 0) return null;

  return (
    <div
      role="group"
      aria-label="Web badges"
      className="mx-auto flex max-w-md flex-wrap items-center justify-center gap-2.5"
    >
      {webBadges.map((badge, index) => {
        const image = (
          <Image
            src={badge.src}
            alt={badge.name}
            width={88}
            height={31}
            unoptimized
            className="image-rendering-pixelated"
          />
        );

        if (!inspectMode) {
          return (
            <Link key={badge.name} href={badge.url} className="inline-block">
              {image}
            </Link>
          );
        }

        const previewId = `badge-preview-${index}`;
        const anchor = `--${previewId}`;

        return (
          <Fragment key={badge.name}>
            <button
              type="button"
              popoverTarget={previewId}
              aria-haspopup="dialog"
              aria-label={`Preview ${badge.name}`}
              className="focus-visible:ring-ring inline-block focus-visible:ring-1 focus-visible:outline-none"
              style={{ anchorName: anchor }}
            >
              {image}
            </button>
            <div
              id={previewId}
              popover="auto"
              role="dialog"
              aria-label={`${badge.name} preview`}
              className="badge-preview border-border bg-popover text-popover-foreground w-72.5 max-w-[calc(100vw-24px)] border p-3 shadow-[4px_4px_0_var(--border)]"
              style={{ positionAnchor: anchor }}
            >
              <div className="flex flex-col gap-2.5">
                <Image
                  src={badge.src}
                  alt=""
                  width={264}
                  height={93}
                  unoptimized
                  className="image-rendering-pixelated h-auto w-full"
                />
                <div className="flex flex-col gap-1 font-mono text-xs break-words">
                  <span className="font-semibold">{badge.name}</span>
                  <Link href={badge.src} target="_blank" variant="green">
                    open image
                  </Link>
                  <Link href={badge.url} variant="green">
                    {badge.url}
                  </Link>
                </div>
              </div>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
