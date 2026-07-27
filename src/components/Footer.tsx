"use client";

import { FormEvent } from "react";
import {
  GraduationCap,
  Globe,
  Camera,
  Play,
  MessageCircle,
} from "lucide-react";
import { navLinks, schoolInfo } from "@/data/school";
import Container from "@/components/ui/Container";

export default function Footer() {
  const onNewsletter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
  };

  return (
    <footer className="bg-navy text-slate-300">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#beranda" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                <GraduationCap className="h-5 w-5" aria-hidden />
              </span>
              <span className="text-lg font-extrabold text-white">
                {schoolInfo.name}
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {schoolInfo.description}
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { href: schoolInfo.social.facebook, icon: Globe, label: "Facebook" },
                { href: schoolInfo.social.instagram, icon: Camera, label: "Instagram" },
                { href: schoolInfo.social.youtube, icon: Play, label: "YouTube" },
                { href: schoolInfo.social.whatsapp, icon: MessageCircle, label: "WhatsApp" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-300 transition hover:bg-brand-600 hover:text-white"
                  aria-label={s.label}
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Navigasi
            </h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Program
            </h4>
            <ul className="mt-4 space-y-2.5">
              {[
                "Kurikulum Merdeka",
                "English Class",
                "Digital Learning",
                "Tahfidz",
                "Ekstrakurikuler",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#program"
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Newsletter
            </h4>
            <p className="mt-4 text-sm text-slate-400">
              Dapatkan update PPDB dan kegiatan sekolah.
            </p>
            <form onSubmit={onNewsletter} className="mt-4 flex flex-col gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email newsletter
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="Email Anda"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
              />
              <button
                type="submit"
                className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-500"
              >
                Berlangganan
              </button>
            </form>
            <div className="mt-5 space-y-1 text-sm text-slate-400">
              <p>{schoolInfo.phone}</p>
              <p>{schoolInfo.email}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {schoolInfo.name}. Semua hak dilindungi.
          </p>
          <p className="text-xs text-slate-500">
            Pendidikan berkualitas untuk generasi emas Indonesia
          </p>
        </div>
      </Container>
    </footer>
  );
}
