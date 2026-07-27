"use client";

import { ArrowUpRight } from "lucide-react";
import { programs } from "@/data/school";
import AnimateIn from "@/components/ui/AnimateIn";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { getIcon } from "@/components/ui/IconMap";

export default function Programs() {
  return (
    <section id="program" className="bg-white py-16 sm:py-20 lg:py-28">
      <Container>
        <AnimateIn>
          <SectionHeading
            eyebrow="Program Unggulan"
            title="Pembelajaran yang membentuk generasi unggul"
            description="Program terintegrasi yang menggabungkan akademik, karakter, bahasa, dan teknologi."
          />
        </AnimateIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {programs.map((program, i) => {
            const Icon = getIcon(program.icon);
            return (
              <AnimateIn key={program.title} delay={i * 0.06}>
                <a
                  href={program.href}
                  className="group flex h-full flex-col rounded-3xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/80 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-700 text-white shadow-lg shadow-brand-600/25">
                    <Icon className="h-7 w-7" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {program.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500 sm:text-base">
                    {program.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition group-hover:gap-2.5">
                    Pelajari lebih lanjut
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </a>
              </AnimateIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
