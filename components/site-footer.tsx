import Link from 'next/link';
import { Bike, MapPin, Phone, Clock } from 'lucide-react';

import { Button } from '@/components/ui/button';

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
              <Bike className="h-5 w-5" />
            </span>
            Motoro Rent
          </div>
          <p className="text-sm text-slate-600">
            Sewa motor cepat, aman, dan nyaman untuk kebutuhan harian hingga bulanan.
          </p>
          <Button asChild>
            <Link href="/contact">Sewa Sekarang</Link>
          </Button>
        </div>
        <div className="space-y-3 text-sm text-slate-600">
          <div className="text-base font-semibold text-slate-900">Kontak</div>
          <div className="flex items-start gap-3">
            <MapPin className="mt-1 h-4 w-4 text-slate-900" />
            <span>Jl. Gatot Subroto No. 21, Denpasar, Bali</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-slate-900" />
            <span>+62 812-3456-7890</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-4 w-4 text-slate-900" />
            <span>08:00 - 22:00 WITA</span>
          </div>
        </div>
        <div className="space-y-3 text-sm text-slate-600">
          <div className="text-base font-semibold text-slate-900">Menu</div>
          <div className="flex flex-col gap-2">
            <Link href="/#daftar-motor" className="transition hover:text-slate-900">
              Daftar Motor
            </Link>
            <Link href="/#harga" className="transition hover:text-slate-900">
              Harga
            </Link>
            <Link href="/#syarat" className="transition hover:text-slate-900">
              Syarat
            </Link>
            <Link href="/contact" className="transition hover:text-slate-900">
              Kontak
            </Link>
          </div>
          <p className="text-xs text-slate-400">
            (c) 2026 Motoro Rent. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}

