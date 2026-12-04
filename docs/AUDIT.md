# Audit: cartographier-le-chaos

Owner content, still placeholder:

- Landing copy and book blurbs: `lib/data/landing.ts`.
- About / contact lists: `lib/data/about.ts`, `lib/data/contact.ts` (cabinet + hall of fame all use `public/media/contact/placeholder.webp` and `href: '/'`; portrait is `portrait.svg`; project descriptions and the "who" paragraph are marked `Placeholder:`).
- Per book: `lib/data/books/<slug>/characters.ts`, `quotes.ts`, extras in `content/extras/<slug>/`.
- Chapter and entry text. Sample chapters are now named `chapter-NN.mdx` (Aquamarine 01 to 14, Je suis le chaos 01 to 02), so writing a chapter means overwriting its file; no number collisions. Genre samples stay `content/<category>/<genre>/sample-NN.mdx`, deleted once real entries exist. See [Technical guide: Removing sample content](TECHNICAL.md#removing-sample-content).
- Placeholder plates: two are CC BY 2.0 (world chart, sextant) and need the on-page credit while used (already in place).

### Audited and Organized by Claude Sonnet
