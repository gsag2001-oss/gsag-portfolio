# ഓർമ്മമുറ്റം · The Memory Courtyard

The website of **G-SAG**, the Gokhale School Alumni Group of Gokhale Government Higher Secondary School,
Kalladathur, Palakkad. Malayalam and English, built with Angular 22 and prerendered to static files.

The site runs like one school day. Each section is a period announced by the bell:

| Period    | Section     | What is there                                                        |
| --------- | ----------- | -------------------------------------------------------------------- |
| Assembly  | Hero        | Watercolour ↔ photograph “time lens”, the school bell, three figures |
| 1st       | History     | Century timeline and a “find your batch” slider                      |
| 2nd       | Stories     | Search and theme filters kept in the URL; six story pages            |
| 3rd       | Memories    | The memory film, a pinned photo wall and the full album              |
| 4th       | G-SAG       | What the group is for, and the steps to join                         |
| 5th       | People      | Interactive school circle and the attendance register                |
| 6th       | Report card | Strengths linked to the stories that show them                       |
| Long bell | Join        | Validated membership application and a printable form                |

Also: a guided tour with optional narration, a ⌘K command palette, daylight and chalkboard themes, share
buttons, toasts, view transitions, reduced-motion support, SEO metadata, sitemap and a 404 page.

## Run it

Requires Node.js 22.22.3+, 24.15+ or 26+.

```bash
npm ci
```

```bash
npm start
```

Checks: `npm run verify` (lint, format, unit tests, build, end-to-end and axe accessibility tests).

## Edit the content

All copy is in `src/app/content/`. Every string is written with `tx('English', 'മലയാളം')`, so a missing
translation fails the build.

| File           | Holds                                           |
| -------------- | ----------------------------------------------- |
| `stories.ts`   | Story pages                                     |
| `timeline.ts`  | Milestones                                      |
| `community.ts` | School circle, attendance register, join steps  |
| `sections.ts`  | Section headings and tour narration             |
| `photos.ts`    | Photographs (`public/img/<name>-640/1280.webp`) |
| `school.ts`    | School facts and **contact details**            |
| `ui.ts`        | Buttons, labels and messages                    |

Malayalam narration is recorded in `public/audio/ml/`. After editing that text in `sections.ts`, run
`TTS_MODEL_DIR=<voice folder> npm run narration` (see `scripts/generate-narration.mjs`); a unit test fails
until you do. English uses the browser's own voice. The clips come from the open Piper voice
`ml_IN-meera-medium`; check its dataset's licence before relying on it.

`public/logo.svg` is a redraw of the G-SAG emblem from a photo of the banner. Replace it with the original
artwork when you have it, then copy it to `favicon.svg` and run `npm run images` and `npm run form`.

`npm run form` rebuilds the membership form PDF; `npm run images` rebuilds the social card and icons.

## Before going public

- [ ] **Contact:** set `CONTACT.email` and/or `CONTACT.whatsapp` in `school.ts`. Until then “Send on WhatsApp”
      asks the visitor to choose who to send to, and there is no email button. No application reaches anyone
      automatically: there is no backend.
- [ ] **Facts to confirm:** founding year 1914 (worked out from the 2014 Centenary Gate and “112 years”); the
      80th-year cutting dated 1994 (1914 + 80); the Kalolsavam and membership drive dated 2026; the
      watercolour signature read as “Dr. Shaji”; English spellings of names.
- [ ] **Model school declaration:** the poster announces 23 November 2026. Add what happened on the day.
- [ ] **Consent:** photographs show identifiable people, including children. Confirm the committee may publish them.
- [ ] **Film:** confirm Manikandan Panamkavil is happy for it to be hosted, and that its soundtrack may be used.
- [ ] **Form:** check the membership form fields against the group’s paper form.
- [ ] Set `siteUrl` in `src/site.config.json`.

## Deploy

`npm run build` writes a static site to `dist/gsag-portfolio/browser/`; any static host can serve it.
For GitHub Pages, merge to `main`, set **Settings → Pages → Source** to **GitHub Actions** and add the
repository variable `DEPLOY_TO_PAGES=true`.
