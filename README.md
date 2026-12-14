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
- Contact and social links live in src/data/profile.ts. The public English PDF is in public/assets/cv/.
- Update Parry Shift’s internal testing status in the project, profile and CV only once the store listing is public.
- Project media is self-hosted under public/assets/projects/. Parry Shift footage and stills come from the studio’s public game page. Include posters and descriptive labels with videos.
- The player uses silent inline previews when visible and respects reduced motion and data saving. Use the speaker control to hear Parry Shift. Use the expand control for seeking and native playback options.

## Checks before publishing

Check / and /es/ at mobile and desktop widths. Verify language switching on a project, filters on the work page, CV links, native video playback, keyboard navigation and the contact links. The verification script checks the built HTML, media and local links without making network requests.
