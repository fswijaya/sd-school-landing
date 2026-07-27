"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { testimonials } from "@/data/school";
import AnimateIn from "@/components/ui/AnimateIn";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const visible = [
    testimonials[index],
    testimonials[(index + 1) % total],
    testimonials[(index + 2) % total],
  ];

  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-28">
      <Container>
        <AnimateIn>
          <SectionHeading
            eyebrow="Testimoni"
            title="Apa kata orang tua"
            description="Kepercayaan orang tua adalah bukti kualitas pendidikan kami."
          />
        </AnimateIn>

        <div className="relative mt-12 lg:mt-16">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((item, i) => (
              <AnimateIn key={`${item.name}-${index}-${i}`} delay={i * 0.06}>
                <article
                  className={cn(
                    "flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm",
                    i === 2 && "md:col-span-2 lg:col-span-1"
                  )}
                >
                  <Quote className="h-8 w-8 text-brand-100" aria-hidden />
                  <div className="mt-3 flex gap-0.5" aria-label={`${item.rating} bintang`}>
                    {Array.from({ length: item.rating }).map((_, s) => (
                      <Star
                        key={s}
                        className="h-4 w-4 fill-gold-400 text-gold-400"
                        aria-hidden
                      />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-base leading-relaxed text-slate-600">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500">{item.role}</div>
                    </div>
                  </div>
                </article>
              </AnimateIn>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-brand-200 hover:text-brand-600"
              aria-label="Testimoni sebelumnya"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === index ? "w-6 bg-brand-600" : "w-2 bg-slate-300"
                  )}
                  aria-label={`Ke testimoni ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-brand-200 hover:text-brand-600"
              aria-label="Testimoni berikutnya"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
