import { badgeVariants } from '@/components/ui/badge';
import { Link } from '@/components/ui/link';
import { webringLinks } from '@/config/nix-webring';
import { cn } from '@/lib/utils';

export function NixWebring() {
  const links = webringLinks;

  return (
    <nav
      aria-label="Nix webring"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {links.map(link => (
        <Link
          key={link.href}
          href={link.href}
          target="_self"
          className={cn(
            badgeVariants({
              variant: link.highlight ? 'active' : 'default',
              interactive: true,
            }),
            'px-2.5 py-1'
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
