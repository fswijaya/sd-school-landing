"use client";

import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { aboutChecklist, schoolInfo } from "@/data/school";
import AnimateIn from "@/components/ui/AnimateIn";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section id="tentang" className="bg-white py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimateIn direction="right">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-slate-900/10">
                <Image
                  src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=80"
                  alt="Gedung dan halaman SD Negeri Seruni"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -right-2 rounded-2xl border border-slate-100 bg-white p-5 shadow-xl sm:-right-6 sm:p-6">
                <div className="text-3xl font-extrabold text-brand-600 sm:text-4xl">
                  {new Date().getFullYear() - schoolInfo.founded}+
                </div>
                <div className="mt-1 text-sm font-medium text-slate-500">
                  Tahun mengabdi
                </div>
              </div>
              <div className="absolute -left-2 top-6 rounded-2xl border border-gold-100 bg-gold-50 px-4 py-2 text-sm font-bold text-gold-700 shadow-md sm:-left-4">
                Akreditasi {schoolInfo.accreditation}
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.1}>
            <SectionHeading
              align="left"
              eyebrow="Tentang Sekolah"
              title="Membangun fondasi masa depan anak Anda"
              description={`${schoolInfo.name} didirikan tahun ${schoolInfo.founded} dengan komitmen menyediakan pendidikan dasar berkualitas, aman, dan berkarakter bagi masyarakat.`}
            />

            <ul className="mt-8 space-y-3.5">
              {aboutChecklist.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                    aria-hidden
                  />
                  <span className="text-base leading-relaxed text-slate-600">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button href="#ppdb">
                Bergabung Bersama Kami
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </div>
          </AnimateIn>
        </div>
      </Container>
    </section>
  );
}
