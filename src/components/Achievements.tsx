"use client";

import { Trophy } from "lucide-react";
import { achievements } from "@/data/school";
import AnimateIn from "@/components/ui/AnimateIn";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Achievements() {
  return (
    <section id="prestasi" className="bg-surface py-16 sm:py-20 lg:py-28">
      <Container>
        <AnimateIn>
          <SectionHeading
            eyebrow="Prestasi"
            title="Jejak keunggulan yang membanggakan"
            description="Rangkaian prestasi akademik, seni, dan pengakuan institusi dari tahun ke tahun."
          />
        </AnimateIn>

        <div className="relative mx-auto mt-12 max-w-3xl lg:mt-16">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-brand-600 via-brand-300 to-transparent sm:left-1/2 sm:-translate-x-px" />

          <ol className="space-y-8">
            {achievements.map((item, i) => (
              <AnimateIn key={item.title} delay={i * 0.08}>
                <li className="relative grid gap-4 sm:grid-cols-2 sm:gap-10">
                  <div
                    className={
                      i % 2 === 0
                        ? "sm:text-right sm:pr-10"
                        : "sm:col-start-2 sm:pl-10"
                    }
                  >
                    <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md">
                      <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
                        <Trophy className="h-3.5 w-3.5" aria-hidden />
                        {item.year}
                      </div>
                      <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-500">
                        {item.description}
                      </p>
                    </article>
                  </div>
                  <span className="absolute left-4 top-6 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-brand-600 shadow sm:left-1/2" />
                </li>
              </AnimateIn>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
