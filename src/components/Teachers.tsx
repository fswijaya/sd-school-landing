"use client";

import Image from "next/image";
import { Link2, Mail } from "lucide-react";
import { teachers } from "@/data/school";
import AnimateIn from "@/components/ui/AnimateIn";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Teachers() {
  return (
    <section id="guru" className="bg-white py-16 sm:py-20 lg:py-28">
      <Container>
        <AnimateIn>
          <SectionHeading
            eyebrow="Tim Pendidik"
            title="Guru profesional yang peduli"
            description="Didampingi pendidik berpengalaman yang berkomitmen pada tumbuh kembang setiap anak."
          />
        </AnimateIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {teachers.map((teacher, i) => (
            <AnimateIn key={teacher.name} delay={i * 0.06}>
              <article className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex translate-y-full gap-2 bg-gradient-to-t from-slate-900/80 to-transparent p-4 pt-12 transition duration-300 group-hover:translate-y-0">
                    <a
                      href={`mailto:info@sdnseruni.sch.id`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 transition hover:bg-white"
                      aria-label={`Email ${teacher.name}`}
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                    <a
                      href="#"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 transition hover:bg-white"
                      aria-label={`Profil ${teacher.name}`}
                    >
                      <Link2 className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <div className="p-5 text-center">
                  <h3 className="text-base font-bold text-slate-900">
                    {teacher.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">{teacher.role}</p>
                </div>
              </article>
            </AnimateIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
