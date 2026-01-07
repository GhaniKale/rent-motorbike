import Image from 'next/image';
import Link from 'next/link';
import {
  Bike,
  CalendarDays,
  CheckCircle2,
  Headphones,
  MapPin,
  ShieldCheck,
  Star,
  Tag,
} from 'lucide-react';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { benefits, bikeCatalog, faqs, pricingPlans, requirements } from '@/lib/site-data';

const benefitIcons = {
  safety: ShieldCheck,
  delivery: MapPin,
  support: Headphones,
  ready: Bike,
};

export default function Home() {
  const popularBikes = bikeCatalog.filter((bike) => bike.popular);

  return (
    <div>
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_#fff2cc,_#ffffff_45%,_#f1f5f9_100%)]">
        <div className="absolute inset-0">
          <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-orange-200/40 blur-3xl" />
          <div className="absolute -right-10 top-24 h-64 w-64 rounded-full bg-sky-200/50 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
              <Tag className="mr-2 h-4 w-4" />
              Promo liburan: diskon sampai 20%
            </Badge>
            <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
              Sewa motor harian, mingguan, bulanan
            </h1>
            <p className="text-base text-slate-600 sm:text-lg">
              Layanan area Denpasar, Badung, dan sekitarnya. Proses cepat, unit terawat,
              dan harga transparan untuk perjalanan tanpa ribet.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/bikes">Lihat Harga</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="https://wa.me/628123456789">Chat WhatsApp</a>
              </Button>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                <CalendarDays className="h-4 w-4 text-orange-600" />
                Booking instan
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                <CheckCircle2 className="h-4 w-4 text-orange-600" />
                Unit ready
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                <Star className="h-4 w-4 text-orange-600" />
                Rating 4.9/5
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -bottom-6 -left-6 hidden h-24 w-24 rounded-3xl border border-orange-200 bg-orange-50 sm:block" />
            <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1600&q=80"
                alt="Motorbike rental"
                width={900}
                height={700}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <Card className="absolute -bottom-10 right-4 hidden w-64 border-0 bg-white/95 shadow-lg sm:block">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Mulai dari</CardTitle>
                <CardDescription className="text-2xl font-semibold text-slate-900">
                  Rp85.000/hari
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-slate-500">
                Helm & jas hujan gratis
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-orange-600">Benefit</p>
            <h2 className="text-2xl font-semibold text-slate-900">
              Kenapa pilih Motoro Rent?
            </h2>
          </div>
          <Badge variant="secondary" className="hidden sm:inline-flex">
            Unit selalu dicek harian
          </Badge>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefitIcons[benefit.icon as keyof typeof benefitIcons];
            return (
              <Card key={benefit.title} className="border-slate-200 shadow-sm">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                  <CardDescription>{benefit.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      <section id="daftar-motor" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-orange-600">Popular</p>
              <h2 className="text-2xl font-semibold text-slate-900">
                Motor favorit pelanggan
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/bikes">Lihat semua motor</Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {popularBikes.map((bike) => (
              <Card key={bike.name} className="border-slate-200">
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{bike.type}</Badge>
                    <Badge className="bg-slate-900 text-white hover:bg-slate-900">
                      {bike.priceDay}/hari
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{bike.name}</CardTitle>
                  <CardDescription>Deposit mulai {bike.deposit}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href="/contact">Sewa Sekarang</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="harga" className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold text-orange-600">Harga</p>
            <h2 className="text-2xl font-semibold text-slate-900">
              Paket hemat untuk setiap kebutuhan
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card key={plan.title} className="border-slate-200">
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{plan.title}</CardTitle>
                    <Badge variant="secondary">{plan.badge}</Badge>
                  </div>
                  <div className="text-3xl font-semibold text-slate-900">{plan.price}</div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-slate-600">
                  {plan.perks.map((perk) => (
                    <div key={perk} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-orange-600" />
                      {perk}
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="syarat" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <p className="text-sm font-semibold text-orange-600">Syarat</p>
            <h2 className="text-2xl font-semibold text-slate-900">Syarat mudah & cepat</h2>
            <p className="text-slate-600">
              Semua proses dilakukan secara transparan. Tim kami akan memandu agar
              penyewaan berjalan lancar.
            </p>
            <div className="grid gap-3">
              {requirements.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-orange-600" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <Card className="border-slate-200 bg-slate-900 text-white">
            <CardHeader>
              <CardTitle className="text-2xl">Butuh bantuan cepat?</CardTitle>
              <CardDescription className="text-slate-300">
                Tim kami siap bantu pilih motor sesuai kebutuhan kamu.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Headphones className="h-4 w-4 text-orange-400" />
                Admin standby 24/7
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-orange-400" />
                Pengantaran area kota
              </div>
              <Button asChild className="w-full">
                <a href="https://wa.me/628123456789">Chat WhatsApp</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold text-orange-600">FAQ</p>
            <h2 className="text-2xl font-semibold text-slate-900">
              Pertanyaan yang sering ditanyakan
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
