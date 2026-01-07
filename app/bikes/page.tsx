'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Bike, Filter } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { bikeCatalog, bikeTypes } from '@/lib/site-data';

export default function BikesPage() {
  const [activeType, setActiveType] = useState('Semua');

  const filteredBikes = useMemo(() => {
    if (activeType === 'Semua') {
      return bikeCatalog;
    }
    return bikeCatalog.filter((bike) => bike.type === activeType);
  }, [activeType]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-orange-600">Daftar Motor</p>
          <h1 className="text-3xl font-semibold text-slate-900">Katalog motor lengkap</h1>
          <p className="mt-2 text-sm text-slate-600">
            Semua unit siap jalan dengan harga transparan. Pilih tipe favorit kamu.
          </p>
        </div>
        <Button asChild>
          <Link href="/contact">Sewa Sekarang</Link>
        </Button>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Filter className="h-4 w-4" />
          Filter tipe
        </div>
        {bikeTypes.map((type) => {
          const isActive = type === activeType;
          return (
            <Button
              key={type}
              variant={isActive ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveType(type)}
            >
              {type}
            </Button>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filteredBikes.map((bike) => (
          <Card key={bike.name} className="border-slate-200">
            <CardHeader className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-600">
                  <Bike className="h-4 w-4 text-orange-600" />
                  {bike.type}
                </div>
                <Badge
                  className={
                    bike.availability === 'Tersedia'
                      ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100'
                      : 'bg-amber-100 text-amber-700 hover:bg-amber-100'
                  }
                >
                  {bike.availability}
                </Badge>
              </div>
              <CardTitle className="text-lg">{bike.name}</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
              <div>
                <div className="text-xs text-slate-400">Harga/Hari</div>
                <div className="font-semibold text-slate-900">{bike.priceDay}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Harga/Minggu</div>
                <div className="font-semibold text-slate-900">{bike.priceWeek}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Deposit</div>
                <div className="font-semibold text-slate-900">{bike.deposit}</div>
              </div>
              <div className="sm:col-span-3">
                <Button asChild className="w-full">
                  <Link href="/contact">Sewa Sekarang</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
