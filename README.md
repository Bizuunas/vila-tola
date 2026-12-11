# vila-tola

Bilingual (Lithuanian / English) site for Vila Tola, a holiday house in the Širvintai
district near Vilnius. Astro 7, TypeScript and Tailwind 4.

**Status:** rebuild in progress. The live site at
[vilatola.lt](https://vilatola.lt) is still the earlier static version.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

Node 22.12 or newer.

## How it is put together

**Content is data, not markup.** Every string, image path and price lives in two JSON
files — `src/content/lt/site.json` and `src/content/en/site.json` — loaded through Astro
content collections. `SitePage.astro` is the single template both languages render
through, so a copy change never means touching a template.

**Translations cannot silently drift.** Both JSON files are validated against one Zod
schema in `src/types/site.ts`. Add a field to one language and forget the other, and the
build fails rather than shipping a page with a gap in it. The TypeScript types come from
the same schema via `z.infer`, so content and code cannot disagree.

**Routing** uses Astro's own `i18n` config (`defaultLocale: 'lt'`, locales `lt` and `en`)
rather than hand-rolled logic.

## The pricing calculator

`src/components/PricingCalculator.astro` is written from scratch — no date library:

- A month-by-month calendar with forward and back navigation, built from `Date`.
- Date-range selection, with past dates disabled.
- Weekend and weekday nights counted separately.
- Tiered pricing: one night at the nightly rate, then package prices for two nights and
  for three or more, with a per-night increment beyond that.
- One house or both, which changes every tier.
- A long-stay threshold that switches the total for a "contact us" message.
- `Intl.DateTimeFormat` per locale for month names, weekday names and date ranges, and
  locale-correct currency placement — `400 €` in Lithuanian, `€400` in English.

Rates are not hard-coded in the component; they come from the content JSON
(`pricing.calculator.weekdayRate` / `weekendRate`) so the owner's prices can change
without touching code.

## Layout

```
src/
  content.config.ts          collection definitions
  types/site.ts              Zod schema + inferred types
  content/lt/site.json       Lithuanian content
  content/en/site.json       English content
  components/
    SitePage.astro           the page, rendered for either locale
    PricingCalculator.astro  calendar + pricing logic
    Gallery.astro            28-image gallery
  layouts/BaseLayout.astro   <head>, meta
  pages/index.astro          LT entry
  pages/en/index.astro       EN entry
  styles/global.css
public/                      images, icons, favicons
```

## Still to do

- Deploy it, and point vilatola.lt at this version.
- Schema.org `LodgingBusiness` markup: address, capacity, pricing.
- Convert `public/gallery` to WebP — 28 photos at roughly 700 KB each is the largest
  remaining cost on first load.
- An enquiry form, so bookings can arrive outside working hours.
