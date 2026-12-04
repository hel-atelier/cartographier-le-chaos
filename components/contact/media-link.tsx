import Link from 'next/link';
import type { ReactNode } from 'react';
import { publicAsset } from '@/lib/media';

export function MediaLink({
  href,
  className,
  label,
  children,
}: {
  href: string;
  className: string;
  label?: string;
  children: ReactNode;
}) {
  return href.startsWith('/') ? (
    <Link href={href} className={className} aria-label={label}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export const Thumb = ({ src, className }: { src?: string; className: string }) =>
  src ? (
    // eslint-disable-next-line @next/next/no-img-element -- swapped by hand in public/
    <img src={publicAsset(src)} alt="" className={className} loading="lazy" />
  ) : null;
