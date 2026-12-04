import Image from 'next/image';
import type { Entry } from '#site/content';
import { ContourField } from '@/components/layout/ContourField';
import {
  BrassDial,
  ButtonLink,
  Ghost,
  NouveauFrame,
  Stamp,
  Tape,
  VerticalText,
} from '@/components/landing/parts';
import { DRAWERS, SITE_SINCE } from '@/lib/data/landing';
import { PLATES } from '@/lib/media';
import { longDate } from '@/lib/format';

interface HeroProps {
  latest: Entry | undefined;
  readHref: string | undefined;
  total: number;
  counts: number[];
}

export function Hero({ latest, readHref, total, counts }: HeroProps) {
  const busiest = counts.indexOf(Math.max(...counts));

  return (
    <section
      aria-labelledby="hero-title"
      className="lp-section relative overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      <Ghost className="lp-ghost--hero font-gothic">Chaos</Ghost>
      <VerticalText className="lp-vertical--left hidden md:block">
        Cartographier · le · chaos · vol. I · {SITE_SINCE}
      </VerticalText>

      <div className="lp-wrap relative">
        <NouveauFrame className="hidden lg:block" />

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-14">
          {/* Title column */}
          <div className="flex min-w-0 flex-col gap-7 lg:col-span-6">
            <h1 id="hero-title" className="lp-title">
              <span className="lp-title__row lp-enter" style={{ ['--d' as string]: '80ms' }}>
                <span className="lp-title__initial font-gothic">C</span>
                <span className="lp-title__word">artographier</span>
              </span>
              <span className="lp-title__row lp-enter" style={{ ['--d' as string]: '180ms' }}>
                <span className="lp-title__module font-pixel">le</span>
                <span className="lp-title__word lp-title__word--accent">chaos</span>
              </span>
            </h1>

            <p className="lp-enter font-gothic text-2xl text-gold" style={{ ['--d' as string]: '280ms' }}>
              Un atlas personnel, tenu à la main.
            </p>

            <p
              className="lp-enter max-w-[46ch] text-[1.05rem] leading-relaxed text-muted"
              style={{ ['--d' as string]: '340ms' }}
            >
              A personal archive of thoughts that had nowhere else to go.<br />
              An attempt to map the unmapped depths of human creativity.<br/>
              One word at a time.
            </p>

            <div className="lp-enter flex flex-wrap gap-3" style={{ ['--d' as string]: '420ms' }}>
              {readHref ? <ButtonLink href={readHref}>Read Aquamarine</ButtonLink> : null}
              <ButtonLink href="#index" variant="tonal">
                Explore the Map
              </ButtonLink>
            </div>

            <dl className="lp-enter lp-readout" style={{ ['--d' as string]: '500ms' }}>
              <div>
                <dt>Coordinates</dt>
                <dd>{String(total).padStart(2, '0')}</dd>
              </div>
              <div>
                <dt>Sectors</dt>
                <dd>{String(DRAWERS.length).padStart(2, '0')}</dd>
              </div>
              {latest ? (
                <div>
                  <dt>Last Charted</dt>
                  <dd>{longDate.format(new Date(latest.date))}</dd>
                </div>
              ) : null}
            </dl>
          </div>

          {/* Plate column */}
          <div className="relative min-w-0 lg:col-span-6">
            <div className="lp-plate glass lp-enter-plate">
              <div className="lp-plate__window">
                <Image
                  src={PLATES.starChart.src}
                  alt={PLATES.starChart.alt}
                  priority
                  sizes="(min-width: 1024px) 56vw, 92vw"
                  className="lp-plate__img"
                />
                <div className="lp-plate__grid" aria-hidden="true" />
                <ContourField className="lp-plate__contours" />
                <span className="lp-plate__hud lp-plate__hud--tl glass">
                  <span className="lp-blink" aria-hidden="true">
                    ▮
                  </span>{' '}
                  charting
                </span>
                {latest ? (
                  <span className="lp-plate__hud lp-plate__hud--br glass">{readHref}</span>
                ) : null}
              </div>
            </div>

            <Tape className="lp-tape--plate-a" />
            <Tape className="lp-tape--plate-b" />
            <Stamp src={PLATES.muchaZodiac.src} value="1896" className="lp-stamp--hero" />
            <BrassDial labels={DRAWERS.map((d) => d.en[0])} pointTo={busiest} className="lp-dial--hero" />
            <div className="lp-ticket" aria-hidden="true">
              <span className="font-pixel">Admit one</span>
              <span className="font-gothic text-xl">AQUAMARINE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
