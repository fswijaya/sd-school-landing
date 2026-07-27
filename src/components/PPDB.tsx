"use client";

import { Check, ArrowRight, CalendarDays } from "lucide-react";
import { ppdbRequirements, ppdbTimeline } from "@/data/school";
import AnimateIn from "@/components/ui/AnimateIn";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function PPDB() {
  return (
    <section
      id="ppdb"
      className="relative overflow-hidden bg-gradient-to-br from-navy via-brand-900 to-brand-800 py-16 sm:py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-gold-400/15 blur-3xl" />
      </div>

      <Container className="relative">
        <AnimateIn>
          <SectionHeading
            light
            eyebrow="PPDB 2026/2027"
            title="Daftarkan putra-putri Anda sekarang"
            description="Proses pendaftaran transparan, ramah orang tua, dan didampingi tim administrasi sekolah."
          />
        </AnimateIn>

        <div className="mt-8 flex justify-center">
          <AnimateIn delay={0.08}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-brand-100 backdrop-blur">
              <CalendarDays className="h-4 w-4 text-gold-300" aria-hidden />
              Pendaftaran dibuka: Januari – Juni 2026
            </div>
          </AnimateIn>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {ppdbTimeline.map((item, i) => (
            <AnimateIn key={item.step} delay={i * 0.07}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:bg-white/10">
                <span className="text-3xl font-extrabold text-gold-300/90">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-100/80">
                  {item.desc}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>

        <div className="mt-12 grid items-start gap-8 lg:mt-16 lg:grid-cols-2">
          <AnimateIn>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm sm:p-8">
              <h3 className="text-xl font-bold text-white">
                Persyaratan pendaftaran
              </h3>
              <ul className="mt-5 space-y-3">
                {ppdbRequirements.map((req) => (
                  <li key={req} className="flex gap-3 text-sm text-brand-50 sm:text-base">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <div className="rounded-3xl border border-gold-400/20 bg-gradient-to-br from-gold-500/20 to-gold-600/10 p-7 sm:p-8">
              <h3 className="text-xl font-bold text-white">
                Siap bergabung dengan keluarga besar SDN Seruni?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-100 sm:text-base">
                Tim kami siap membantu proses pendaftaran. Hubungi kami atau isi formulir kontak untuk konsultasi PPDB.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="#kontak" variant="accent" size="lg">
                  Daftar Sekarang
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </Button>
                <Button href="#kontak" variant="outline" size="lg">
                  Konsultasi PPDB
                </Button>
              </div>
            </div>
          </AnimateIn>
        </div>
      </Container>
    </section>
  );
}
