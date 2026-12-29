"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F7F4EE]/92 backdrop-blur-md border-b border-[#E3DDD3] py-3 shadow-[0_6px_24px_-16px_rgba(24,24,22,0.12)]"
          : "bg-[#181816]/35 backdrop-blur-sm border-b border-white/10 py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between gap-6">
        <Link
          href="/#top"
          className="flex items-center gap-3 group shrink-0"
          aria-label="Glided Desk home"
        >
          <span className="relative h-9 w-9 rounded-sm bg-white/95 p-1 ring-1 ring-black/10 flex items-center justify-center overflow-hidden">
            <Image
              src="/images/brand/mark.png"
              alt="Glided Desk mark"
              width={32}
              height={32}
              className="object-contain"
            />
          </span>
          <div className="leading-none">
            <span
              className={`block text-[15px] font-semibold tracking-tight transition-colors ${
                scrolled ? "text-[#181816]" : "text-white"
              }`}
            >
              Glided Desk
            </span>
            <span
              className={`block font-mono text-[10px] uppercase tracking-[0.16em] mt-1 transition-colors ${
                scrolled ? "text-[#78746B]" : "text-white/75"
              }`}
            >
              DHA Raya · Open 24/7
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium tracking-tight transition-colors ${
                scrolled
                  ? "text-[#4F4D47] hover:text-[#181816]"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className={`inline-flex items-center gap-1.5 text-xs font-mono tracking-tight transition-colors ${
              scrolled
                ? "text-[#4F4D47] hover:text-[#D96B27]"
                : "text-white/85 hover:text-white"
            }`}
          >
            <Phone className="h-3.5 w-3.5 text-[#D96B27]" />
            {SITE_CONFIG.contact.phoneDisplay}
          </a>
          <Link
            href="/#book-tour"
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] rounded-sm transition-all ${
              scrolled
                ? "bg-[#181816] text-white hover:bg-[#D96B27]"
                : "bg-[#D96B27] text-white hover:bg-[#BF581A]"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Book a Tour
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className={`lg:hidden p-2 rounded-sm transition-colors ${
            scrolled
              ? "text-[#181816] hover:bg-[#EFEAE0]"
              : "text-white hover:bg-white/10"
          }`}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-x-0 top-[65px] bottom-0 bg-[#181816] text-white px-6 py-8 flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-1">
              {NAV_LINKS.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-4 border-b border-white/10 text-xl font-medium tracking-tight hover:text-[#D96B27] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-white/40">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
              <Link
                href="/gallery"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-4 border-b border-white/10 text-xl font-medium tracking-tight hover:text-[#D96B27] transition-colors"
              >
                <span>Gallery</span>
                <ArrowUpRight className="h-4 w-4 text-white/50" />
              </Link>
            </div>

            <div className="pt-8 space-y-3">
              <Link
                href="/#book-tour"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#D96B27] text-white py-3.5 px-5 rounded-sm text-sm font-semibold uppercase tracking-[0.12em]"
              >
                Book a Tour
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hi Glided Desk, I would like to inquire about workspace options."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 border border-white/20 text-white py-3.5 px-5 rounded-sm text-sm font-medium"
              >
                WhatsApp · {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
