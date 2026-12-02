import type { Metadata } from 'next';
import { Barlow_Condensed, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ONE Protein — Pure Protein, Clean Ingredients',
  description:
    'High-protein, low-sugar dessert-inspired protein bars crafted with 20g grass-fed whey protein and clean ingredients.',
  openGraph: {
    title: 'ONE Protein — Pure Protein, Clean Ingredients',
    description:
      'High-protein, low-sugar dessert-inspired protein bars crafted with 20g grass-fed whey protein and clean ingredients.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ONE Protein — Pure Protein, Clean Ingredients',
    description:
      'High-protein, low-sugar dessert-inspired protein bars crafted with 20g grass-fed whey protein and clean ingredients.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${plusJakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/remixicon@4.6.0/fonts/remixicon.css"
        />
      </head>
      <body
        className="font-body bg-[#FFFFFF] text-[#2B170E] antialiased selection:bg-[#FFE600] selection:text-[#2B170E]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
