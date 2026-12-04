import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Mail } from 'lucide-react';
import { SOCIAL_LINKS, type SocialLink } from '@/lib/data/footer';
import {
  ACHIEVEMENTS,
  CABINET,
  CONTACT_HERO,
  GAUGE,
  OFF_PAGE,
  SWITCHBOARD,
  TELEGRAPH,
  WHO,
  WORKSHOP,
  type CabinetItem,
} from '@/lib/data/contact';
import { publicAsset } from '@/lib/media';
import { MediaLink, Thumb } from '@/components/contact/media-link';
import { READER_FONT } from '@/lib/fonts-reader';
import { Ghost, PixelRule, SectionHead, VerticalText } from '@/components/landing/parts';
import { cogPath } from '@/components/book/themes';
import {
  Achievements,
  Cartridges,
  ChannelLink,
  EndSentinel,
  Gauge,
  KonamiWatch,
  Logbook,
  Telegraph,
} from '@/components/contact/machines';
import '@/components/landing/landing.css';
import '@/components/contact/contact.css';

const byLabel = new Map(SOCIAL_LINKS.map((s) => [s.label, s]));

function Brand({ link, className = '' }: { link: SocialLink; className?: string }) {
  if (!link.icon) return <Mail className={className} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d={link.icon.path} fill="currentColor" />
    </svg>
  );
}

function Rivets({ n, r }: { n: number; r: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        return (
          <span
            key={i}
            className="ct-rivet"
            style={{ left: `${50 + Math.cos(a) * r}%`, top: `${50 + Math.sin(a) * r}%` } as CSSProperties}
            aria-hidden="true"
          />
        );
      })}
    </>
  );
}

function Cog({ className, teeth }: { className: string; teeth: number }) {
  return (
    <svg viewBox="0 0 200 200" className={`ct-cog ${className}`} aria-hidden="true">
      <path d={cogPath(teeth, 96, 80)} />
      <circle cx="100" cy="100" r="22" className="ct-cog__hole" />
    </svg>
  );
}

function SubHead({ fr, en, id }: { fr: string; en: string; id: string }) {
  return (
    <h3 id={id} className="ct-subhead">
      <span className="font-gothic">{fr}</span>
      <span>{en}</span>
    </h3>
  );
}

const Img = ({ item, className }: { item: CabinetItem; className: string }) => (
  <Thumb src={item.image} className={className} />
);

const Titled = ({ item }: { item: CabinetItem }) =>
  item.href ? (
    <MediaLink href={item.href} className="ct-stretch">
      {item.title}
    </MediaLink>
  ) : (
    item.title
  );

export function ContactPage() {
  const primary = byLabel.get(SWITCHBOARD.primary.label);

  return (
    <Achievements list={ACHIEVEMENTS}>
      <div className={`lp ct ${READER_FONT}`}>
        <KonamiWatch />

        {/* ---------- Hero ---------- */}
        <section
          aria-labelledby="ct-title"
          className="lp-section relative overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20"
        >
          <Ghost className="lp-ghost--hero font-gothic">{CONTACT_HERO.fr}</Ghost>
          <VerticalText className="lp-vertical--left hidden md:block">
            {CONTACT_HERO.fr} · {CONTACT_HERO.en} · Salle des machines
          </VerticalText>

          <div className="lp-wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="flex min-w-0 flex-col gap-6 lg:col-span-6">
              <span className="font-gothic text-2xl leading-none text-gold">{CONTACT_HERO.fr}</span>
              <h1 id="ct-title" className="lp-title lp-enter" style={{ ['--d' as string]: '60ms' }}>
                <span className="lp-title__row">
                  <span className="lp-title__initial font-gothic">{CONTACT_HERO.en[0]}</span>
                  <span className="lp-title__word">{CONTACT_HERO.en.slice(1)}</span>
                </span>
              </h1>
              <p
                className="lp-enter max-w-[46ch] text-[1.15rem] leading-relaxed text-muted"
                style={{ ['--d' as string]: '180ms' }}
              >
                {CONTACT_HERO.lede}
              </p>
              {primary ? (
                <div className="lp-enter flex flex-wrap gap-3" style={{ ['--d' as string]: '260ms' }}>
                  <ChannelLink href={primary.href} external className="lp-btn lp-btn--filled">
                    <Brand link={primary} className="size-4" />
                    Message me on {primary.label}
                  </ChannelLink>
                  <a href="#ct-switchboard" className="lp-btn lp-btn--tonal">
                    Every other line
                  </a>
                </div>
              ) : null}
            </div>

            <div className="lp-enter-plate flex justify-center lg:col-span-6">
              <div className="ct-machine">
                <Cog className="ct-cog--a" teeth={14} />
                <Cog className="ct-cog--b" teeth={10} />
                <Cog className="ct-cog--c" teeth={18} />
                <figure className="ct-porthole">
                  <Rivets n={12} r={46.5} />
                  <div className="ct-porthole__glass">
                    {/* eslint-disable-next-line @next/next/no-img-element -- placeholder swapped in public/ */}
                    <img
                      src={publicAsset(CONTACT_HERO.portrait.src)}
                      alt={CONTACT_HERO.portrait.alt}
                      className="ct-porthole__img"
                    />
                  </div>
                </figure>
                <div className="ct-machine__gauge">
                  <Gauge label={GAUGE.label} vented={GAUGE.vented} />
                </div>
                <dl className="ct-machine__readout">
                  {CONTACT_HERO.readout.map((r) => (
                    <div key={r.label}>
                      <dt>{r.label}</dt>
                      <dd>{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Who / off the page ---------- */}
        {[WHO, OFF_PAGE].map((s, i) => (
          <section
            key={s.fr}
            aria-labelledby={`ct-prose-${i}`}
            className="lp-section relative py-14 lg:py-16"
          >
            <div className="lp-wrap grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <SectionHead id={`ct-prose-${i}`} fr={s.fr} en={s.en} />
              </div>
              <div className="ct-prose lg:col-span-7 lg:col-start-6">
                {s.body.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            </div>
          </section>
        ))}

        <PixelRule />

        {/* ---------- Switchboard ---------- */}
        <section
          id="ct-switchboard"
          aria-labelledby="ct-switch-title"
          className="lp-section relative scroll-mt-24 py-24 lg:py-28"
        >
          <Ghost className="lp-ghost--right font-gothic">Beyond The Atlas</Ghost>
          <div className="lp-wrap flex flex-col gap-12">
            <header className="flex max-w-[52ch] flex-col gap-4">
              <SectionHead id="ct-switch-title" fr={SWITCHBOARD.fr} en={SWITCHBOARD.en} />
              <p className="text-[1.05rem] leading-relaxed text-muted">{SWITCHBOARD.intro}</p>
            </header>

            {primary ? (
              <ChannelLink href={primary.href} external className="ct-primary">
                <span className="ct-primary__icon">
                  <Brand link={primary} className="size-8" />
                </span>
                <span className="ct-primary__text">
                  <span className="ct-primary__kicker">{SWITCHBOARD.primary.title}</span>
                  <span className="ct-primary__name">{primary.label}</span>
                  <span className="ct-primary__use">{SWITCHBOARD.primary.use}</span>
                </span>
                <span className="ct-primary__go" aria-hidden="true">
                  →
                </span>
                <span className="ct-bolt ct-bolt--tl" aria-hidden="true" />
                <span className="ct-bolt ct-bolt--tr" aria-hidden="true" />
                <span className="ct-bolt ct-bolt--bl" aria-hidden="true" />
                <span className="ct-bolt ct-bolt--br" aria-hidden="true" />
              </ChannelLink>
            ) : null}

            <ul className="ct-lines">
              {SWITCHBOARD.channels.map((c) => {
                const link = byLabel.get(c.label);
                if (!link) return null;
                const live = link.href !== '#' || link.encodedHref !== undefined;
                return (
                  <li key={c.label}>
                    {live ? (
                      <ChannelLink
                        href={link.href}
                        encodedHref={link.encodedHref}
                        external={link.external}
                        className="ct-line"
                      >
                        <span className="ct-line__jack" aria-hidden="true" />
                        <Brand link={link} className="ct-line__icon" />
                        <span className="ct-line__name">{link.label}</span>
                        <span className="ct-line__use">{c.use}</span>
                      </ChannelLink>
                    ) : (
                      <div className="ct-line ct-line--dead">
                        <span className="ct-line__jack" aria-hidden="true" />
                        <Brand link={link} className="ct-line__icon" />
                        <span className="ct-line__name">{link.label}</span>
                        <span className="ct-line__use">{c.use}</span>
                        <span className="ct-line__soon">Line not connected yet</span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ---------- Telegraph ---------- */}
        <section aria-labelledby="ct-telegraph" className="lp-section relative py-16 lg:py-20">
          <Ghost className="lp-ghost--right font-gothic">SOS</Ghost>
          <div className="lp-wrap grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHead id="ct-telegraph" fr={TELEGRAPH.fr} en={TELEGRAPH.en} />
            </div>
            <div className="lg:col-span-8">
              <Telegraph replies={TELEGRAPH.replies} card={TELEGRAPH.card} hint={TELEGRAPH.hint} />
            </div>
          </div>
        </section>

        {/* ---------- Workshop ---------- */}
        <section aria-labelledby="ct-workshop" className="lp-section relative overflow-hidden py-24 lg:py-28">
          <Ghost className="lp-ghost--left font-gothic">Atelier</Ghost>
          <div className="lp-wrap flex flex-col gap-12">
            <SectionHead id="ct-workshop" fr={WORKSHOP.fr} en={WORKSHOP.en} />
            <ul className="ct-blueprints">
              {WORKSHOP.projects.map((p, i) => {
                const inner = (
                  <>
                    <span className="ct-bp__no">Plan {String(i + 1).padStart(2, '0')}</span>
                    <span className="ct-bp__status">{p.status}</span>
                    <span className="ct-bp__name">{p.name}</span>
                    <span className="ct-bp__kind">{p.kind}</span>
                    <span className="ct-bp__desc">{p.description}</span>
                    <span className="ct-bp__tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </span>
                    <span className="ct-bolt ct-bolt--tl" aria-hidden="true" />
                    <span className="ct-bolt ct-bolt--tr" aria-hidden="true" />
                    <span className="ct-bolt ct-bolt--bl" aria-hidden="true" />
                    <span className="ct-bolt ct-bolt--br" aria-hidden="true" />
                  </>
                );
                return (
                  <li key={p.name}>
                    {p.href ? (
                      p.href.startsWith('/') ? (
                        <Link href={p.href} className="ct-bp ct-bp--link">
                          {inner}
                        </Link>
                      ) : (
                        <a
                          href={p.href}
                          className="ct-bp ct-bp--link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {inner}
                        </a>
                      )
                    ) : (
                      <div className="ct-bp">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <PixelRule />

        {/* ---------- Cabinet of curiosities ---------- */}
        <section aria-labelledby="ct-cabinet" className="lp-section relative overflow-hidden py-24 lg:py-32">
          <Ghost className="lp-ghost--right font-gothic">MEDIA</Ghost>
          <div className="lp-wrap flex flex-col gap-20">
            <header className="flex max-w-[52ch] flex-col gap-4">
              <SectionHead id="ct-cabinet" fr={CABINET.fr} en={CABINET.en} />
              <p className="text-[1.05rem] leading-relaxed text-muted">{CABINET.intro}</p>
            </header>

            {/* Screen: film strip */}
            <div className="flex flex-col gap-8">
              <SubHead id="ct-screen" fr={CABINET.screen.fr} en={CABINET.screen.en} />
              <ul className="ct-film" aria-labelledby="ct-screen">
                {CABINET.screen.items.map((m: CabinetItem) => (
                  <li key={m.title} className="ct-frame">
                    <Img item={m} className="ct-frame__img" />
                    <span className="ct-frame__title">
                      <Titled item={m} />
                    </span>
                    {m.meta ? <span className="ct-frame__meta">{m.meta}</span> : null}
                    {m.status ? <span className="ct-frame__status">{m.status}</span> : null}
                    {m.note ? <span className="ct-frame__note">{m.note}</span> : null}
                  </li>
                ))}
              </ul>
            </div>

            {/* Animanga: manga panels */}
            <div className="flex flex-col gap-8">
              <SubHead id="ct-anime" fr={CABINET.animanga.fr} en={CABINET.animanga.en} />
              <ul className="ct-panels" aria-labelledby="ct-anime">
                {CABINET.animanga.items.map((m: CabinetItem, i) => (
                  <li key={m.title} className={`ct-panel ct-panel--${i % 3}`}>
                    <Img item={m} className="ct-panel__img" />
                    <span className="ct-panel__title">
                      <Titled item={m} />
                    </span>
                    {m.meta ? <span className="ct-panel__meta">{m.meta}</span> : null}
                    {m.note ? <span className="ct-panel__bubble">{m.note}</span> : null}
                  </li>
                ))}
              </ul>
            </div>

            {/* Games: cartridges */}
            <div className="flex flex-col gap-8">
              <SubHead id="ct-games" fr={CABINET.games.fr} en={CABINET.games.en} />
              <Cartridges loved={CABINET.games.loved} next={CABINET.games.next} />
            </div>

            {/* Music: vinyl */}
            <div className="flex flex-col gap-8">
              <SubHead id="ct-music" fr={CABINET.music.fr} en={CABINET.music.en} />
              <ul className="ct-crate" aria-labelledby="ct-music">
                {CABINET.music.items.map((m: CabinetItem, i) => (
                  <li key={m.title} className="ct-record" style={{ ['--i' as string]: i } as CSSProperties}>
                    <span className="ct-record__disc" aria-hidden="true" />
                    <span className="ct-record__sleeve">
                      <Img item={m} className="ct-record__img" />
                      <span className="ct-record__title">
                        <Titled item={m} />
                      </span>
                    </span>
                    {m.note ? <span className="ct-record__note">{m.note}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <PixelRule />

        {/*
        <section aria-labelledby="ct-hall" className="lp-section relative overflow-hidden py-24 lg:py-32">
          <Ghost className="lp-ghost--right font-gothic">Musée</Ghost>
          <div className="lp-wrap flex flex-col gap-14">
            <header className="flex max-w-[52ch] flex-col gap-4">
              <SectionHead id="ct-hall" fr={HALL_OF_FAME.fr} en={HALL_OF_FAME.en} />
              <p className="text-[1.05rem] leading-relaxed text-muted">{HALL_OF_FAME.intro}</p>
            </header>
            <ol className="ct-hall" aria-labelledby="ct-hall">
              {HALL_OF_FAME.exhibits.map((e, i) => (
                <li key={e.title} className="ct-exhibit">
                  <span className="ct-exhibit__light" aria-hidden="true" />
                  <span className="ct-exhibit__frame">
                    <span className="ct-exhibit__mat">
                      <Thumb src={e.image} className="ct-exhibit__img" />
                    </span>
                  </span>
                  <span className="ct-exhibit__plaque">
                    <span className="ct-exhibit__no">No. {String(i + 1).padStart(2, '0')}</span>
                    <span className="ct-exhibit__title">
                      {e.href ? (
                        <MediaLink href={e.href} className="ct-stretch">
                          {e.title}
                        </MediaLink>
                      ) : (
                        e.title
                      )}
                    </span>
                    <span className="ct-exhibit__meta">
                      {e.medium}
                      {e.meta ? ` · ${e.meta}` : ''}
                    </span>
                    {e.note ? <span className="ct-exhibit__note">{e.note}</span> : null}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>
          */}

        {/* ---------- End ---------- */}
        <section className="lp-section relative pb-24">
          <div className="lp-wrap flex flex-col items-center gap-10 border-t border-line pt-12">
            <Logbook list={ACHIEVEMENTS} />
            <div className="flex flex-wrap justify-center gap-3">
              {primary ? (
                <ChannelLink href={primary.href} external className="lp-btn lp-btn--filled">
                  Say hello on {primary.label}
                </ChannelLink>
              ) : null}
              <Link href="/about" className="lp-btn lp-btn--tonal">
                Read the about page
              </Link>
            </div>
            <EndSentinel />
          </div>
        </section>
      </div>
    </Achievements>
  );
}
