"use client";

import { whyChooseUs } from "@/data/school";
import AnimateIn from "@/components/ui/AnimateIn";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { getIcon } from "@/components/ui/IconMap";

export default function WhyChooseUs() {
  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-28">
      <Container>
        <AnimateIn>
          <SectionHeading
            eyebrow="Mengapa Kami"
            title="Alasan orang tua mempercayakan anak di sini"
            description="Setiap elemen dirancang untuk pengalaman belajar yang aman, modern, dan penuh makna."
          />
        </AnimateIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => {
            const Icon = getIcon(item.icon);
            return (
              <AnimateIn key={item.title} delay={i * 0.06}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-900/5">
                  <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-600/10 via-transparent to-gold-400/10" />
                  </div>
                  <div className="relative">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </article>
              </AnimateIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
