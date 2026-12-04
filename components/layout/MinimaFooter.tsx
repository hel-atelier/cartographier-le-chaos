import Link from 'next/link';
import { Mail } from 'lucide-react';
import { FooterStage } from '@/components/layout/Footer-Stage';
import { GlitchStrip } from '@/components/layout/Canvas-Effects';
import { EncodedLink } from '@/components/layout/EncodedLink';
import { SOCIAL_LINKS, type SocialLink } from '@/lib/data/footer';
import { GROUP_ITEMS, GROUP_LABEL, type NavGroup } from '@/lib/data/navigation';
import { SITE_SINCE } from '@/lib/data/landing';
import '@/components/layout/footer.css';

interface FooterProps {
  className?: string;
}

function SocialButton({ label, href, external, icon, encodedHref }: SocialLink) {
  const glyph = icon ? (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="ft-social__icon">
      <path d={icon.path} />
    </svg>
  ) : (
    <Mail aria-hidden size={18} strokeWidth={1.75} className="ft-social__icon" />
  );
  const style =
    icon && parseInt(icon.hex, 16) > 0x333333 ? { ['--brand' as string]: `#${icon.hex}` } : undefined;
  if (encodedHref) {
    return (
      <EncodedLink encoded={encodedHref} className="ft-social glass" style={style}>
        {glyph}
        <span>{label}</span>
      </EncodedLink>
    );
  }
  return (
    <a
      href={href}
      className="ft-social glass"
      style={style}
      {...(external && href !== '#' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {glyph}
      <span>{label}</span>
    </a>
  );
}

function LinkColumn({ group }: { group: NavGroup }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="ft-label">{GROUP_LABEL[group]}</span>
      <ul className="flex flex-col gap-1">
        {GROUP_ITEMS[group].map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="ft-link">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({ className }: FooterProps) {
  return (
    <footer className={`ft relative w-full ${className ?? ''}`}>
      <GlitchStrip className="pointer-events-none absolute inset-x-0 top-0 z-10 h-44 w-full" />
      <FooterStage />

      <div className="ft-wrap relative z-10 grid gap-12 pb-10 pt-6 md:grid-cols-12 md:gap-8">
        <div className="flex flex-col gap-4 md:col-span-4">
          <Link href="/" className="ft-mark" aria-label="Cartographier le chaos, home">
            <span className="font-gothic text-5xl leading-none text-gold">C</span>
            <span className="flex flex-col leading-tight">
              <span className="text-lg font-extrabold tracking-tight">artographier</span>
              <span className="text-lg font-extrabold tracking-tight text-primary">le chaos</span>
            </span>
          </Link>
          <p className="font-gothic text-xl text-gold">Un atlas personnel, tenu à la main.</p>
          <p className="max-w-[36ch] text-sm leading-relaxed text-muted">
            A personal blog. Anything that excites my mind, will eventually find its place in the map.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-3">
          <LinkColumn group="base" />
          <LinkColumn group="index" />
        </nav>

        <div className="flex flex-col gap-3 md:col-span-5">
          <span className="ft-label">Elsewhere · ailleurs</span>
          <ul className="ft-socials">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.label}>
                <SocialButton {...s} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="ft-wrap relative z-10">
        <div className="ft-bar">
          <span>
            © {SITE_SINCE} Cartographier le chaos · All rights reserved.
          </span>
          <a href="#top" className="ft-top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
