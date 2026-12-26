import { defineConfig } from 'astro/config';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const zoomInit = `sha256-${createHash('sha256').update(readFileSync(new URL('./src/scripts/zoom-init.js', import.meta.url))).digest('base64')}`;

export default defineConfig({
  site: 'https://digarr.app',
  output: 'static',
  trailingSlash: 'always',
  // The security policy only allows files from this site, so nothing may become a data: URL.
  vite: { build: { assetsInlineLimit: 0 } },
  security: {
    csp: {
      directives: ["default-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'", "connect-src 'self' https://cloudflareinsights.com https://*.cloudflareinsights.com"],
      scriptDirective: { resources: ["'self'", 'https://static.cloudflareinsights.com'], hashes: [zoomInit] },
      styleDirective: { resources: ["'self'"] },
    },
  },
});
