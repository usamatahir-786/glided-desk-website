"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7 relative aspect-[2/3] overflow-hidden border border-[#E3DDD3] bg-[#EFEAE0]">
              <Image
                src="/images/spaces/reception-hall.webp"
                alt="Glided Desk main corridor and glass-fronted offices"
                fill
                sizes="(max-width: 1024px) 58vw, 28vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-5 space-y-4">
              <div className="relative aspect-[3/2] overflow-hidden border border-[#E3DDD3] bg-[#EFEAE0]">
                <Image
                  src="/images/spaces/shared-table.webp"
                  alt="Shared work table at Glided Desk"
                  fill
                  sizes="(max-width: 1024px) 38vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div className="bg-[#181816] text-white p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D96B27]">
                  Availability
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">
                  Open 24/7
                </p>
                <p className="mt-1 text-xs text-white/70 leading-relaxed">
                  Every day at {SITE_CONFIG.address.line2},{" "}
                  {SITE_CONFIG.address.city}.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D96B27]">
              About Glided Desk
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#181816]">
              Designed for focus,{" "}
              <span className="font-serif italic font-normal text-[#4F4D47]">
                built around flexibility.
              </span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#4F4D47]">
              Glided Desk brings together comfort, flexibility, and a
              professional working environment. Whether you&apos;re an
              independent professional, a growing startup, or an established
              business, our goal is to provide a space where you can focus on
              what matters most.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#E3DDD3]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78746B]">
                  Location
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#181816]">
                  {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78746B]">
                  Parent Organisation
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#181816]">
                  {SITE_CONFIG.parentCompany}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="#book-tour"
                className="inline-flex items-center gap-2 bg-[#181816] hover:bg-[#D96B27] text-white px-6 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                Schedule a Visit
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
