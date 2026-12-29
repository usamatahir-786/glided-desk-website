"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Clock, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-[#181816] text-white"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/spaces/reception.webp"
          alt="Glided Desk reception, lounge chairs, and glass-walled workspaces in DHA Raya, Phase 6, Lahore"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141311]/92 via-[#141311]/72 to-[#141311]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141311] via-transparent to-[#141311]/55"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 pt-36 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/10 backdrop-blur-md border border-white/15 font-mono text-[11px] uppercase tracking-[0.16em] text-white/90">
                <MapPin className="h-3.5 w-3.5 text-[#D96B27]" />
                {SITE_CONFIG.address.short}
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#D96B27]/20 backdrop-blur-md border border-[#D96B27]/45 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FAD1B5]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {SITE_CONFIG.hours.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.03em] leading-[1.03] text-white"
            >
              Find Your Space.{" "}
              <span className="block font-serif italic font-normal text-[#F4C4A1] tracking-[-0.015em] mt-1">
                Focus on What Matters.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-base sm:text-xl text-white/80 leading-relaxed max-w-2xl"
            >
              Flexible coworking spaces, dedicated desks, private offices, and
              meeting rooms designed to help individuals and businesses work
              better.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <Link
                href="#spaces"
                className="inline-flex items-center justify-center gap-2.5 bg-[#D96B27] hover:bg-[#BF581A] text-white px-7 py-4 rounded-sm text-sm font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                Explore Our Spaces
                <ArrowDownRight className="h-4 w-4" />
              </Link>
              <Link
                href="#book-tour"
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white text-white hover:text-[#181816] backdrop-blur-md border border-white/25 px-7 py-4 rounded-sm text-sm font-semibold uppercase tracking-[0.12em] transition-all"
              >
                Book a Tour
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="border-t border-white/20 pt-5 space-y-4 text-sm text-white/80">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                    Address
                  </p>
                  <p className="mt-1 text-white/95 font-medium">
                    {SITE_CONFIG.address.line1}
                  </p>
                  <p className="text-white/70">
                    {SITE_CONFIG.address.line2}, {SITE_CONFIG.address.city}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                    Access
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-white font-medium">
                    <Clock className="h-3.5 w-3.5 text-[#D96B27]" />
                    24/7 Everyday
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/60">
                <span>HOT DESKS · OFFICES · BOARDROOM</span>
                <span>01 / 06</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
