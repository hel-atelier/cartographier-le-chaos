import { GlitchStrip, WordRings } from '@/components/layout/Canvas-Effects';
import { Ghost, NouveauFrame, Tape, VerticalText } from '@/components/landing/parts';
import { NotFoundActions, RequestedPath } from '@/components/NotFoundActions';
import { NOT_FOUND_RINGS, NOT_FOUND_RING_OPTIONS } from '@/lib/rings/presets';
import '@/components/landing/landing.css';

export function NotFoundView() {
  return (
    <div className="lp relative grid min-h-dvh grid-cols-1 place-items-center overflow-hidden px-5 py-28">
      <GlitchStrip className="pointer-events-none absolute inset-x-0 top-0 z-10 h-44 w-full" />
      <WordRings
        className="absolute inset-0 h-full w-full"
        rings={NOT_FOUND_RINGS}
        options={NOT_FOUND_RING_OPTIONS}
      />
      <Ghost className="lp-ghost--hero font-gothic">Introuvable</Ghost>
      <VerticalText className="lp-vertical--left hidden md:block">
        Erreur de catalogue · catalogue error · 404
      </VerticalText>
      <VerticalText className="lp-vertical--right hidden md:block">
        Aucune entrée · no such entry
      </VerticalText>

      <section
        aria-labelledby="nf-title"
        className="nf-card glass relative z-10 w-full min-w-0 max-w-[34rem]"
      >
        <NouveauFrame className="lp-frame--tight" />
        <Tape className="nf-tape" />
        <span className="nf-stamp" aria-hidden="true">
          Introuvable
        </span>

        <div className="flex flex-col items-center gap-6 px-6 py-12 text-center sm:px-10">
          <h1 id="nf-title" className="flex flex-col items-center gap-3">
            <span className="nf-code" aria-label="404">
              <span className="font-gothic text-gold">4</span>
              <span className="nf-code__module font-pixel">0</span>
              <span>4</span>
            </span>
            <span className="font-gothic text-[clamp(1.9rem,5vw,2.6rem)] leading-none">
              Égaré dans les archives
            </span>
            <span className="text-lg font-semibold tracking-tight text-muted">Lost in the archives</span>
          </h1>

          <p className="max-w-[40ch] leading-relaxed text-muted">
            This page is not marked in the map. It may have moved to another location, or it was never surveyed.
          </p>

          <RequestedPath />
          <NotFoundActions />
        </div>
      </section>
    </div>
  );
}
