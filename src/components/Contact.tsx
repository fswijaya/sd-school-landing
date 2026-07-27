"use client";

import { FormEvent, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Globe,
  Camera,
  Play,
  MessageCircle,
  Send,
} from "lucide-react";
import { schoolInfo } from "@/data/school";
import AnimateIn from "@/components/ui/AnimateIn";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="kontak" className="bg-surface py-16 sm:py-20 lg:py-28">
      <Container>
        <AnimateIn>
          <SectionHeading
            eyebrow="Kontak"
            title="Hubungi kami"
            description="Punya pertanyaan seputar PPDB atau program sekolah? Kami siap membantu."
          />
        </AnimateIn>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-2">
          <AnimateIn>
            <div className="space-y-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-sm">
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center">
                  <MapPin className="mb-3 h-10 w-10 text-brand-600" aria-hidden />
                  <p className="text-sm font-semibold text-slate-700">
                    Peta Lokasi Sekolah
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-slate-500">
                    {schoolInfo.address}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    icon: MapPin,
                    title: "Alamat",
                    body: schoolInfo.address,
                  },
                  {
                    icon: Phone,
                    title: "Telepon",
                    body: `${schoolInfo.phone}\nWhatsApp: ${schoolInfo.whatsapp}`,
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    body: schoolInfo.email,
                  },
                  {
                    icon: Clock,
                    title: "Jam operasional",
                    body: `${schoolInfo.hours.weekday}\n${schoolInfo.hours.saturday}`,
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                        <item.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-500 sm:text-sm">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-500">
                  Ikuti kami
                </span>
                {[
                  { href: schoolInfo.social.facebook, icon: Globe, label: "Facebook" },
                  { href: schoolInfo.social.instagram, icon: Camera, label: "Instagram" },
                  { href: schoolInfo.social.youtube, icon: Play, label: "YouTube" },
                  { href: schoolInfo.social.whatsapp, icon: MessageCircle, label: "WhatsApp" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-brand-200 hover:text-brand-600"
                    aria-label={s.label}
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8"
            >
              <h3 className="text-xl font-bold text-slate-900">
                Kirim pesan
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Tim kami akan merespons dalam 1×24 jam kerja.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Nama lengkap
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Nama Anda"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Telepon / WhatsApp
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="08xxxxxxxxxx"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="nama@email.com"
                  className={inputClass}
                />
              </div>

              <div className="mt-4">
                <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Subjek
                </label>
                <select id="subject" name="subject" className={inputClass} defaultValue="ppdb">
                  <option value="ppdb">Informasi PPDB</option>
                  <option value="program">Program sekolah</option>
                  <option value="kunjungan">Kunjungan sekolah</option>
                  <option value="lainnya">Lainnya</option>
                </select>
              </div>

              <div className="mt-4">
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Pesan
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tulis pesan Anda..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {sent && (
                <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700" role="status">
                  Terima kasih! Pesan Anda telah terkirim.
                </p>
              )}

              <Button type="submit" className="mt-6 w-full" size="lg">
                Kirim Pesan
                <Send className="h-4 w-4" aria-hidden />
              </Button>
            </form>
          </AnimateIn>
        </div>
      </Container>
    </section>
  );
}
