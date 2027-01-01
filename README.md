# digarr-web

The website for [Digarr](https://github.com/iuliandita/digarr), self-hosted music discovery. It is built for [digarr.app](https://digarr.app).

Astro, TypeScript and plain CSS, in the 15 languages of the app. The app and its guides live in their own repository.

## Development

Use Bun 1.4.5 and Node.js 24.

```sh
bun install --frozen-lockfile
bun run dev
bun run check
bun test scripts
bun run build
bun run check:output
bun run preview
```

A normal build is a preview that search engines are told to skip. `SITE_ENV=production bun run build` adds canonical URLs, language alternates and the sitemap.

## Where things are

- `src/i18n/en.ts` holds the English text, with one file per translation next to it. `shared.ts` holds the locales, the pages, every outgoing link and the integrations table. To add a language, add it there and in `src/content.ts`, then add its preview picture.
- `src/pages/[...route].astro` builds every page in every language. To add a page, add its path to `shared.ts`, its component there, and its text to every language.
- The translations are machine-made and have not been checked by native speakers. Corrections are welcome.
- `src/install.sh` is the install command shown on the site. Keep it identical to the quick start in the Digarr README.
- `src/scripts/zoom.ts` drives the homepage zoom. Without JavaScript, with reduced motion, or in a very short window, the page is flat and scrolls normally.
- `src/assets/art/` holds the homepage pictures. They are AI-generated illustrations, not real micrographs.
- `src/assets/screens/` holds app screenshots, cropped from the ones in the Digarr README.
- `public/og/` holds the link preview pictures, one per language.

The site has no version numbers, so it does not need a change for each Digarr release.

## Deployment

Cloudflare Workers Static Assets, configured in `wrangler.jsonc`, with no Worker script. Cloudflare adds Web Analytics to the production site at the edge, so do not add a beacon to the source.

`develop` is the default branch and `main` is the release branch. Changes land through pull requests.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Website bugs belong here, app bugs in the [Digarr repository](https://github.com/iuliandita/digarr/issues).

MIT licensed. Based on [ditero-web](https://github.com/iuliandita/ditero-web). Fonts are Sofia Sans Extra Condensed and Geologica, both under the [SIL Open Font License](public/fonts/licenses/).

Made by [Iulian Dita](https://iuliandita.com). [Other projects](https://iuliandita.com/projects/).
