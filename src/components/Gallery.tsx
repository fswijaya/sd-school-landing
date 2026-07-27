"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { galleryCategories, galleryItems } from "@/data/school";
import AnimateIn from "@/components/ui/AnimateIn";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export default function Gallery() {
  const [active, setActive] = useState<(typeof galleryCategories)[number]>("Semua");

  const filtered = useMemo(() => {
    if (active === "Semua") return galleryItems;
    return galleryItems.filter((item) => item.category === active);
  }, [active]);

  return (
    <section id="galeri" className="bg-white py-16 sm:py-20 lg:py-28">
      <Container>
        <AnimateIn>
          <SectionHeading
            eyebrow="Galeri"
            title="Momen berharga di sekolah"
            description="Dokumentasi kegiatan, kelas, event, dan prestasi siswa SDN Seruni."
          />
        </AnimateIn>

        <AnimateIn delay={0.08}>
          <div
            className="mt-10 flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Filter galeri"
          >
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition",
                  active === cat
                    ? "bg-brand-600 text-white shadow-md shadow-brand-600/25"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </AnimateIn>

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
          {filtered.map((item, i) => (
            <AnimateIn key={item.id} delay={i * 0.04} className="mb-4 break-inside-avoid lg:mb-5">
              <figure className="group relative overflow-hidden rounded-2xl shadow-md">
                <div
                  className={cn(
                    "relative w-full overflow-hidden",
                    i % 3 === 0 ? "aspect-[4/5]" : i % 3 === 1 ? "aspect-square" : "aspect-[5/4]"
                  )}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                  <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-gold-300">
                      {item.category}
                    </span>
                    <span className="text-base font-bold text-white">
                      {item.title}
                    </span>
                  </figcaption>
                </div>
              </figure>
            </AnimateIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
