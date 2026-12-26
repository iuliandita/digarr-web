export const locales = ['en', 'de'] as const;
export type Locale = (typeof locales)[number];

export const localeInfo: Record<Locale, { name: string; og: string }> = {
  en: { name: 'English', og: 'en_US' },
  de: { name: 'Deutsch', og: 'de_DE' },
};

export const pageUrl = (locale: Locale, path = '') => `${locale === 'en' ? '/' : `/${locale}/`}${path ? `${path}/` : ''}`;

export const origin = 'https://digarr.app';

const repo = 'https://github.com/iuliandita/digarr';
const file = `${repo}/blob/main`;
export const links = {
  project: repo,
  docker: `${file}/deploy/docker/README.md`,
  update: `${file}/deploy/docker/README.md#back-up-and-update`,
  remote: `${file}/docs/AUTHENTICATION.md#public-origin-and-reverse-proxies`,
  desktop: `${file}/docs/guides/docker-desktop.md`,
  unraid: `${file}/docs/guides/unraid.md`,
  synology: `${file}/docs/guides/synology.md`,
  kubernetes: `${repo}/tree/main/deploy/helm/digarr`,
  docs: `${repo}#documentation`,
  license: `${file}/LICENSE`,
  discussions: `${repo}/discussions`,
  issues: `${repo}/issues`,
  security: `${repo}/security/advisories/new`,
  siteSource: 'https://github.com/iuliandita/digarr-web',
  creator: 'https://iuliandita.com',
  otherProjects: 'https://iuliandita.com/projects/',
  cloudflarePrivacy: 'https://www.cloudflare.com/privacypolicy/',
} as const;
