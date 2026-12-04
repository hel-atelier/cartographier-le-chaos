import Image from 'next/image';
import { CompassRose, Ghost, NouveauFrame, VerticalText } from '@/components/landing/parts';
import { DIRECTIONS, type Drawer } from '@/lib/data/landing';

export function CategoryHero({
  drawer,
  stats,
}: {
  drawer: Drawer;
  stats: { label: string; value: string }[];
}) {
  const dir = DIRECTIONS[drawer.direction];
  return (
    <section
      aria-labelledby="cat-title"
      className="lp-section relative overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20"
    >
      <Ghost className="lp-ghost--hero font-gothic">{drawer.fr}</Ghost>
      <VerticalText className="lp-vertical--left hidden md:block">
        {dir.fr} · {dir.en} · {drawer.en}
      </VerticalText>

      <div className="lp-wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
          <span className="cp-direction">
            <span className="font-gothic text-2xl leading-none text-gold">{dir.fr}</span>
            <span className="font-mono text-xs text-muted">{dir.en}</span>
          </span>

          <h1 id="cat-title" className="lp-title lp-enter" style={{ ['--d' as string]: '60ms' }}>
            <span className="lp-title__row">
              <span className="lp-title__initial font-gothic">{drawer.en[0]}</span>
              <span className="lp-title__word">{drawer.en.slice(1)}</span>
            </span>
          </h1>

          <p className="lp-enter font-gothic text-2xl text-gold" style={{ ['--d' as string]: '160ms' }}>
            {drawer.fr}
          </p>

          <p
            className="lp-enter max-w-[48ch] text-[1.05rem] leading-relaxed text-muted"
            style={{ ['--d' as string]: '220ms' }}
          >
            {drawer.blurb}
          </p>

          <dl className="lp-enter lp-readout" style={{ ['--d' as string]: '300ms' }}>
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto mb-10 w-full max-w-[400px] lg:col-span-4 lg:col-start-9 lg:mb-0 lg:max-w-none">
          <div className="lp-cover lp-enter-plate">
            <NouveauFrame className="lp-frame--tight" />
            <div className="cp-plate">
              <Image
                src={drawer.plate.src}
                alt=""
                priority
                sizes="(min-width: 1024px) 30vw, 90vw"
                className="lp-cover__img"
              />
            </div>
            <span className="lp-rivet lp-rivet--tl" />
            <span className="lp-rivet lp-rivet--tr" />
            <span className="lp-rivet lp-rivet--bl" />
            <span className="lp-rivet lp-rivet--br" />
          </div>
          <CompassRose pointTo={drawer.direction} className="cp-rose" />
        </div>
      </div>
    </section>
  );
}
