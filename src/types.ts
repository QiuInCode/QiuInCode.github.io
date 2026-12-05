export type Lang = 'zh' | 'en';
export type Theme = 'light' | 'dark';

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface ScreenshotItem {
  id: string;
  label: LocalizedText;
  caption: LocalizedText;
  src: string | { zh: string; en: string };
}

export interface StatItem {
  value: LocalizedText;
  label: LocalizedText;
}

export interface WorkProject {
  id: 'flippop' | 'shanheji';
  accentClass: 'accent-flippop' | 'accent-shanheji';
  name: LocalizedText;
  secondaryName: string;
  category: LocalizedText;
  status: LocalizedText;
  version: string;
  platforms: string[];
  icon: string;
  tagline: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  stats: StatItem[];
  screenshots: ScreenshotItem[];
  links: {
    /** 填写正式 App Store 链接后将自动显示“在 App Store 下载”主按钮 */
    appStoreUrl?: string;
    /** 填写正式 Google Play 链接后将自动显示 Google Play 按钮 */
    googlePlayUrl?: string;
    privacy: { zh: string; en: string; external?: boolean };
    support: { zh: string; en: string; external?: boolean };
  };
}

export interface LabProject {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  stage: LocalizedText;
  platforms: string;
  description: LocalizedText;
  tags: LocalizedText[];
  emblem: 'city' | 'bakery' | 'cards';
}

export type NoteCategory = 'all' | 'ai' | 'dev';

export interface NoteItem {
  id: string;
  category: Exclude<NoteCategory, 'all'>;
  categoryLabel: LocalizedText;
  date: LocalizedText;
  status: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  outline: LocalizedText[];
  url?: string;
}

export interface LegalAppEntry {
  id: string;
  name: LocalizedText;
  icon: string;
  operator: string;
  email: string;
  bundleSummary: string;
  links: Array<{
    label: LocalizedText;
    href: string;
    external?: boolean;
  }>;
}

export interface SocialItem {
  id: string;
  name: LocalizedText;
  handle: LocalizedText;
  description: LocalizedText;
  href?: string;
  icon: 'github' | 'mail' | 'youtube' | 'x' | 'xiaohongshu' | 'video';
}

export interface CraftPrinciple {
  title: LocalizedText;
  body: LocalizedText;
}
