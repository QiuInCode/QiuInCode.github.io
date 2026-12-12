export type Lang = 'zh' | 'en';
export type LocalizedText = Record<Lang, string>;

export interface ScreenshotItem {
  id: string;
  label: LocalizedText;
  caption: LocalizedText;
  src: string | LocalizedText;
}

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface AgentMetadata {
  schemaType: 'VideoGame' | 'MobileApplication';
  applicationCategory: string;
  genre?: string[];
  operatingSystems: string[];
  bundleIds: string[];
  languages: string[];
  offlineCapable: boolean;
  accountRequired: boolean;
  hasBannerOrInterstitialAds: boolean;
  priceCurrency: string;
  basePrice: string;
  monetization: LocalizedText;
  privacySummary: LocalizedText;
  bestFor: LocalizedText[];
  notFor: LocalizedText[];
  keywords: Record<Lang, string[]>;
  faqs: FaqItem[];
}

interface ProjectBase {
  visibility: 'public';
  id: string;
  slug: string;
  name: LocalizedText;
  category: LocalizedText;
  status: LocalizedText;
  platforms: string[];
  tagline: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
}

export interface WorkProject extends ProjectBase {
  kind: 'app';
  icon: string;
  version: string;
  stats: { value: LocalizedText; label: LocalizedText }[];
  screenshots: ScreenshotItem[];
  agentMeta: AgentMetadata;
  links: {
    appStoreUrl: string;
    googlePlayUrl?: string;
    privacy: LocalizedText;
    support: LocalizedText;
  };
}

export interface OpenSourceProject extends ProjectBase {
  kind: 'open-source';
  repo: string;
  version: string;
}
export type Project = WorkProject | OpenSourceProject;

export interface NoteItem {
  id: string;
  category: 'ai' | 'dev';
  categoryLabel: LocalizedText;
  date: LocalizedText;
  status: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  outline: LocalizedText[];
  url?: string;
}
