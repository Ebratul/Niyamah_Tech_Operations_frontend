export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://niyamah.com';

// What an admin sets under Contact & Links. The details themselves live in the database (the API's seed fills them),
// so these empty values only stand in while a build runs without the API.
export const DEFAULT_CONTACT = {
  email: '',
  phoneLocal: '',
  phoneBdLabel: '',
  phoneItLabel: '',
  whatsappNumber: '',
  facebook: '',
  instagram: '',
  privacy: '/privacy-policy',
  // Registration numbers shown in the footer; empty hides them
  tradeLicense: '',
  // Digital Business ID, set under Contact & Links once issued
  dbid: '',
};

export const DEFAULT_IMAGES = {
  outcomeFounder: '/images/outcomes/founder.webp',
  outcomeHandover: '/images/outcomes/client-handover.webp',
  outcomeTeam: '/images/outcomes/team-at-work.webp',
  serviceContactCard: '/images/services/contact-card.webp',
  // No longer shown: kept because saved image settings still carry it
  servicesClosingPreview: '/images/fan/preview.webp',
  problems: '/images/services/optimization.webp',
};

// Name, logos and colour, set under Brand in the admin panel. The logo for dark backgrounds is the white one.
export const DEFAULT_BRAND = {
  siteName: 'Niyamah Tech Operations',
  primaryColor: '#3cb371',
  logoOnDark: '/images/brand/logo-white.png',
  logoOnLight: '/images/brand/logo-dark.png',
  // The picture shown when a page is shared on Facebook, WhatsApp or LinkedIn
  shareImage: '/images/brand/share.png' as string | null,
  favicon: '/images/brand/favicon.png' as string | null,
  defaultTheme: 'light' as 'dark' | 'light',
};

export type BrandSettings = typeof DEFAULT_BRAND;

export type ContactSettings = typeof DEFAULT_CONTACT;
export type ImageSettings = typeof DEFAULT_IMAGES;

const telephone = (label: string) => label.replace(/[\s-]/g, '');

// The links are built from what the admin types, so a number is only ever entered once
export const buildContact = (settings: ContactSettings) => ({
  ...settings,
  phoneBd: telephone(settings.phoneBdLabel),
  phoneIt: settings.phoneItLabel ? telephone(settings.phoneItLabel) : '',
  whatsapp: `https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`,
});

export type Contact = ReturnType<typeof buildContact>;

// Section links carry the locale path so they also work from project and case study pages
export const sectionHref = (locale: string, id: string) => `/${locale}#${id}`;

export const SECTION_IDS = {
  services: 'services',
  portfolio: 'portfolio',
  pricing: 'pricing',
  contact: 'contact',
};
