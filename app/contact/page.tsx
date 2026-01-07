'use client';

import { FormEvent } from 'react';
import Link from 'next/link';
import { CalendarDays, MapPin, MessageCircle, Phone } from 'lucide-react';
import { toast } from 'sonner';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function ContactPage() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success('Permintaan terkirim! Tim kami akan menghubungi kamu secepatnya.');
    event.currentTarget.reset();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-8">
        <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
          Kontak
        </Badge>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Hubungi kami</h1>
        <p className="mt-2 text-sm text-slate-600">
          Isi form berikut untuk cek ketersediaan. Kami akan respon via WhatsApp.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle>Form Penyewaan</CardTitle>
            <CardDescription>Data ini hanya untuk keperluan reservasi.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-2">
                <label className="text-sm font-medium text-slate-700" htmlFor="name">
                  Nama lengkap
                </label>
                <Input id="name" name="name" placeholder="Nama kamu" required />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium text-slate-700" htmlFor="phone">
                  No. HP / WhatsApp
                </label>
                <Input id="phone" name="phone" placeholder="08xxxxxxxxxx" required />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium text-slate-700" htmlFor="date">
                  Tanggal sewa
                </label>
                <Input id="date" name="date" type="date" required />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium text-slate-700" htmlFor="duration">
                  Durasi sewa
                </label>
                <Input id="duration" name="duration" placeholder="Contoh: 3 hari" required />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium text-slate-700" htmlFor="model">
                  Model motor
                </label>
                <Input id="model" name="model" placeholder="Contoh: Honda Vario 160" required />
              </div>
              <Button type="submit" className="w-full">
                Kirim Permintaan
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-slate-200 bg-slate-900 text-white">
            <CardHeader>
              <CardTitle>Chat cepat via WhatsApp</CardTitle>
              <CardDescription className="text-slate-300">
                Konsultasikan kebutuhanmu, dapatkan rekomendasi motor terbaik.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <a href="https://wa.me/628123456789">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Chat WhatsApp
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle>Info Cabang</CardTitle>
              <CardDescription>Datang langsung atau hubungi kami.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 text-orange-600" />
                <span>Jl. Gatot Subroto No. 21, Denpasar, Bali</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-orange-600" />
                <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-center gap-3">
                <CalendarDays className="h-4 w-4 text-orange-600" />
                <span>08:00 - 22:00 WITA</span>
              </div>
              <Button asChild variant="outline" className="w-full">
                <Link href="/bikes">Lihat daftar motor</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
