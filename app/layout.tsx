import './globals.css';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';

import SiteFooter from '@/components/site-footer';
import SiteNavbar from '@/components/site-navbar';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Motoro Rent - Sewa Motor Cepat & Nyaman',
  description:
    'Sewa motor harian, mingguan, dan bulanan dengan unit terawat dan proses cepat.',
  metadataBase: new URL('https://motororent.example'),
  openGraph: {
    title: 'Motoro Rent - Sewa Motor Cepat & Nyaman',
    description:
      'Sewa motor harian, mingguan, dan bulanan dengan unit terawat dan proses cepat.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1600&q=80',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1600&q=80',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${plusJakarta.className} min-h-screen bg-slate-50 text-slate-900`}>
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <SiteNavbar />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          <Toaster richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
