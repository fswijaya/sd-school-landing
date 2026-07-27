"use client";

import { trustPartners } from "@/data/school";
import Container from "@/components/ui/Container";
import AnimateIn from "@/components/ui/AnimateIn";

export default function Trust() {
  return (
    <section className="bg-surface py-12 sm:py-16" aria-label="Mitra & pengakuan">
      <Container>
        <AnimateIn>
          <p className="mb-8 text-center text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
            Dipercaya & didukung oleh
          </p>
        </AnimateIn>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {trustPartners.map((partner, i) => (
            <AnimateIn key={partner.name} delay={i * 0.05}>
              <div className="flex h-20 flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-3 text-center shadow-sm transition hover:border-brand-200 hover:shadow-md">
                <span className="text-xs font-extrabold tracking-wide text-slate-400">
                  {partner.abbr}
                </span>
                <span className="mt-1 text-[11px] font-medium leading-tight text-slate-500 sm:text-xs">
                  {partner.name}
                </span>
              </div>
            </AnimateIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
