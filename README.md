# Pablo Bañó Benito — Portfolio

Static Astro site at https://pablobanobenito.com/. English is served at the root and Spanish under /es/. Routes for both languages are generated in src/pages/[...path].astro.

## Local development

Use Node 22.12+ and npm.

    npm ci
    npm run dev
    npm run build
    node scripts/verify.mjs
    npm run preview

Netlify publishes dist/ after the production branch builds. See netlify.toml.

## Content

- Edit bilingual project frontmatter in src/content/projects/*.mdx. Each entry has a unique priority, a group, localized captions and a story. Use src/content.config.ts for the schema.
- Contact and social links live in src/data/profile.ts. The two public English PDFs are in public/assets/cv/. The game CV is the default and the software CV is used on /software/ and its two project pages. Both are linked from About and Contact. The old software PDF URL redirects via netlify.toml.
- Update Parry Shift’s internal testing status in the project, profile and CV only once the store listing is public.
- Project media is self-hosted under public/assets/projects/. Parry Shift footage and stills come from the studio’s public game page. Include posters and descriptive labels with videos.
- The player uses silent inline previews when visible and respects reduced motion and data saving. Use the speaker control to hear Parry Shift. Use the expand control for seeking and native playback options.

## Checks before publishing

Check / and /es/ at mobile and desktop widths. Verify language switching on a project, filters on the work page, CV links, native video playback, keyboard navigation and the contact links. The verification script checks the built HTML, media and local links without making network requests.

## Engineering examples

- Home.astro selects projects by ID, independently of catalogue order. Use /projects/#software for a filtered, shareable list. Changing language keeps the current filter.
- /software/ and /projects/sections/ use the same small web demonstration. This runs independently of the desktop and Android apps. Pulse is a 24-second original instrumental created for the portfolio. Its three 8-second passages use Web Audio loop points. The waveform in src/data/peaks.json contains 120 normalized RMS samples. Audio loads only after interaction. An MP3 link remains available without JavaScript.
- The chart in Notes.astro uses the two desktop test passes from the December 12, 2026 Parry Shift performance review. Each pair shows frame intervals above 16.67 ms out of 2,400 per build and preset. Keep test conditions with the data.
- The social previews in public/assets/ are snapshots of the home, software and engineering notes pages. Refresh them when the relevant page layouts change.
