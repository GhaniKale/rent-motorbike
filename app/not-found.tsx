import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';

import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-orange-600">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h1 className="mt-6 text-3xl font-semibold text-slate-900">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-sm text-slate-600">
        Sepertinya rute ini tidak tersedia. Yuk kembali ke halaman utama.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Kembali ke Beranda</Link>
      </Button>
    </div>
  );
}
