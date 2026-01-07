import Link from 'next/link';
import { Bike, Phone } from 'lucide-react';

import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Daftar Motor', href: '/#daftar-motor' },
  { label: 'Harga', href: '/#harga' },
  { label: 'Syarat', href: '/#syarat' },
  { label: 'Kontak', href: '/contact' },
];

export default function SiteNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-900">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
            <Bike className="h-5 w-5" />
          </span>
          Motoro Rent
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-slate-900">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/contact">Sewa Sekarang</Link>
          </Button>
          <Button variant="outline" size="icon" asChild>
            <a href="https://wa.me/628123456789" aria-label="Chat WhatsApp">
              <Phone className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
      <div className="border-t border-slate-200/60 md:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-3 px-4 py-3 text-sm text-slate-600">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-slate-900">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
