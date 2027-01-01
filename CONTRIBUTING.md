# Contributing

Branch from `develop` and open a focused pull request back to it. Use conventional commits.

Run these before you open the pull request, with the Bun and Node.js versions from the [README](README.md):

```sh
bun install --frozen-lockfile
bun run check
bun test scripts
bun run build
bun run check:output
SITE_ENV=production bun run build
SITE_ENV=production bun run check:output
```

`check:output` reads the built pages. It checks the expected routes, languages, canonical and alternate links, indexing rules, sitemap, robots file, links to the app and install guide, and that the source adds no analytics. It does not test a live site.

When you change text, update every language. Translations address the reader informally (du, tu, je), except in Japanese, Korean and Chinese, which stay polite. Claims about Digarr must match its latest release, so check them against the README on its `main` branch.

When you change the interface, try every language at phone and desktop widths, with the keyboard, with reduced motion, and without JavaScript. Say what you did not test.

Report security problems [privately](SECURITY.md).
