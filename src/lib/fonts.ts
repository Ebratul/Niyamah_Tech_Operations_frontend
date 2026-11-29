import { Hind_Siliguri, Outfit, Playfair_Display, Red_Hat_Display } from 'next/font/google';

// Body text: Outfit, a clean geometric sans
const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

// Headings: Red Hat Display, tighter and more confident than the body face
const redHat = Red_Hat_Display({
  subsets: ['latin'],
  variable: '--font-red-hat',
  display: 'swap',
});

// The one emphasised word in a heading (<i> in the text), set in an italic serif
const playfairItalic = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  style: 'italic',
  variable: '--font-playfair',
  display: 'swap',
  preload: false,
});

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind',
  display: 'swap',
});

export const fontClasses = `${outfit.variable} ${redHat.variable} ${playfairItalic.variable} ${hindSiliguri.variable}`;
