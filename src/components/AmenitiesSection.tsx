"use client";

import Image from "next/image";
import {
  Armchair,
  Car,
  Coffee,
  Headset,
  Presentation,
  Sofa,
  Wifi,
} from "lucide-react";
import { AMENITIES, type AmenityItem } from "@/data/about";
import { Reveal } from "@/components/MotionPrimitives";

const ICON_MAP: Record<AmenityItem["icon"], typeof Wifi> = {
  wifi: Wifi,
  coffee: Coffee,
  armchair: Armchair,
  presentation: Presentation,
  sofa: Sofa,
  car: Car,
  headset: Headset,
};

export function AmenitiesSection() {
  return (
    <section
      id="amenities"
      className="py-20 sm:py-28 bg-[#EFEAE0] border-y border-[#E3DDD3]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky editorial column + workspace photography */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D96B27]">
                Why Choose Glided Desk?
              </p>
              <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#181816]">
                Every workday essential,{" "}
                <span className="font-serif italic font-normal text-[#4F4D47]">
                  thoughtfully handled.
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4F4D47]">
                Walk in with your laptop and focus on your work. Connectivity,
                ergonomics, refreshments, meeting hospitality, and parking are
                built into every day at DHA Raya.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden border border-[#E3DDD3] bg-white">
                <Image
                  src="/images/spaces/kitchen-tall.webp"
                  alt="Refreshment and coffee lounge at Glided Desk"
                  fill
                  sizes="(max-width: 1024px) 45vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden border border-[#E3DDD3] bg-white mt-6">
                <Image
                  src="/images/spaces/reception-desk.webp"
                  alt="Glided Desk illuminated reception and on-site support desk"
                  fill
                  sizes="(max-width: 1024px) 45vw, 20vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* 7 core amenities editorial grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {AMENITIES.map((amenity, idx) => {
              const Icon = ICON_MAP[amenity.icon];
              const isFullSpan = idx === AMENITIES.length - 1;
              return (
                <Reveal
                  key={amenity.id}
                  delay={idx * 0.04}
                  className={isFullSpan ? "sm:col-span-2" : ""}
                >
                  <div className="h-full bg-[#F7F4EE] border border-[#E3DDD3] p-6 sm:p-7 transition-all duration-300 hover:bg-white hover:border-[#181816]/30 group">
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-white border border-[#E3DDD3] text-[#D96B27] group-hover:bg-[#181816] group-hover:text-white group-hover:border-[#181816] transition-colors">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[11px] text-[#78746B]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#181816]">
                      {amenity.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4F4D47]">
                      {amenity.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
