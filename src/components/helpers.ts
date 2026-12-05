import type { Lang, LocalizedText, ScreenshotItem } from '../types';

export function t(text: LocalizedText, lang: Lang): string {
  return text[lang];
}

export function esc(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function resolveShotSrc(shot: ScreenshotItem, lang: Lang): string {
  return typeof shot.src === 'string' ? shot.src : shot.src[lang];
}

export function multiline(text: string): string {
  return esc(text).replaceAll('\n', '<br />');
}
