"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { bigStats } from "@/data/school";
import { useCountUp } from "@/hooks/useCountUp";
import AnimateIn from "@/components/ui/AnimateIn";
import Container from "@/components/ui/Container";

function StatItem({
  value,
  suffix,
  label,
  active,
}: {
  value: number;
  suffix: string;
  label: string;
  active: boolean;
}) {
  const count = useCountUp(value, active);
  return (
    <div className="text-center">
      <div className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {count}
        {suffix}
      </div>
      <div className="mt-2 text-sm font-medium text-brand-100 sm:text-base">
        {label}
      </div>
    </div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -left-10 top-0 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-gold-300/20 blur-3xl" />
      </div>
      <Container className="relative">
        <AnimateIn>
          <div
            ref={ref}
            className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6"
          >
            {bigStats.map((stat) => (
              <StatItem
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                active={inView}
              />
            ))}
          </div>
        </AnimateIn>
      </Container>
    </section>
  );
}
