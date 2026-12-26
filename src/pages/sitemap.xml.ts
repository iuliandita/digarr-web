import type { APIRoute } from 'astro';
import { locales, origin, pageUrl } from '../content';
export const GET: APIRoute = () => {
  const urls = import.meta.env.SITE_ENV === 'production'
    ? locales.flatMap(locale => ['', 'about'].map(path => `<url><loc>${origin}${pageUrl(locale, path)}</loc></url>`)).join('')
    : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
