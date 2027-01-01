import type { APIRoute } from 'astro';
import { locales, origin, pageUrl, paths } from '../content';
export const GET: APIRoute = () => {
  const urls = import.meta.env.SITE_ENV === 'production'
    ? paths.flatMap(path => {
      const alternates = [...locales.map(l => [l, l] as const), ['x-default', 'en'] as const]
        .map(([lang, l]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${origin}${pageUrl(l, path)}"/>`).join('');
      return locales.map(locale => `<url><loc>${origin}${pageUrl(locale, path)}</loc>${alternates}</url>`);
    }).join('')
    : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
