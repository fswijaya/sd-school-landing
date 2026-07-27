"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import {
  heroFloatCards,
  heroStats,
  schoolInfo,
} from "@/data/school";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { getIcon } from "@/components/ui/IconMap";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-white pt-28 sm:pt-32 lg:pt-36"
    >
      <div className="pointer-events-none absolute inset-0 gradient-mesh" />
      <div className="pointer-events-none absolute inset-0 hero-grid opacity-60" />

      <div className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-brand-400/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-48 h-80 w-80 rounded-full bg-gold-300/25 blur-3xl" />
      <div className="pointer-events-none absolute right-1/3 top-10 h-56 w-56 rounded-full bg-coral-400/15 blur-3xl" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50/80 px-3.5 py-1.5 text-sm font-semibold text-brand-700"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
              Akreditasi {schoolInfo.accreditation} · Sejak {schoolInfo.founded}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]"
            >
              Menumbuhkan{" "}
              <span className="bg-gradient-to-r from-brand-500 via-brand-600 to-coral-500 bg-clip-text text-transparent">
                Cita-Cita
              </span>{" "}
              Generasi Emas
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 max-w-xl text-lg leading-relaxed text-slate-500 sm:text-xl"
            >
              {schoolInfo.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap gap-3 sm:gap-4"
            >
              <Button href="#ppdb" size="lg">
                Daftar PPDB
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Button>
              <Button href="#tentang" variant="secondary" size="lg">
                <Play className="h-4 w-4 fill-current" aria-hidden />
                Lihat Profil
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm backdrop-blur-sm"
                >
                  <div className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto w-full max-w-lg lg:max-w-none"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-slate-900/15 sm:aspect-[5/6] lg:aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80"
                alt="Suasana belajar di SD Negeri Seruni"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
            </div>

            {heroFloatCards.map((card, i) => {
              const Icon = getIcon(card.icon);
              const positions = [
                "left-0 top-8 sm:-left-6 sm:top-12",
                "right-0 top-20 sm:-right-4 sm:top-24",
                "left-2 bottom-28 sm:-left-8 sm:bottom-32",
                "right-2 bottom-10 sm:-right-6 sm:bottom-16",
              ];
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + i * 0.1, duration: 0.45 }}
                  className={`absolute ${positions[i]} hidden rounded-2xl border border-white/80 bg-white/95 p-3 shadow-xl shadow-slate-900/10 backdrop-blur-md sm:flex sm:items-center sm:gap-3`}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-slate-900">
                      {card.label}
                    </span>
                    <span className="block text-xs text-slate-500">
                      {card.sub}
                    </span>
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>

      <div className="relative mt-16 sm:mt-20 lg:mt-24">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full text-surface"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M0 80V40C240 0 480 0 720 30C960 60 1200 60 1440 20V80H0Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
