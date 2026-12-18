export function articleImageUrl(permalink: string): string {
  return `${permalink}/opengraph-image`;
}

export function toOgLocale(inLanguage: string | undefined, fallback = 'en_US'): string {
  if (!inLanguage || inLanguage === 'en') return fallback;
  if (inLanguage === 'it') return 'it_IT';
  return inLanguage.replace('-', '_');
}
