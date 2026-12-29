"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Info, Layers } from "lucide-react";
import { FLOOR_ZONES } from "@/data/spaces";
import { Reveal } from "@/components/MotionPrimitives";

export function WorkspaceExplorer() {
  const [activeId, setActiveId] = useState<string>(FLOOR_ZONES[0].id);
  const [photoIndex, setPhotoIndex] = useState<number>(0);

  const activeZone =
    FLOOR_ZONES.find((z) => z.id === activeId) ?? FLOOR_ZONES[0];
  const activePhoto =
    activeZone.images[photoIndex] ?? activeZone.images[0];

  const handleSelectZone = (id: string) => {
    setActiveId(id);
    setPhotoIndex(0);
  };

  return (
    <section
      id="explore"
      className="py-20 sm:py-28 bg-[#181816] text-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D96B27]">
              Explore Our Workspace
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08]">
              Inside the floor,{" "}
              <span className="font-serif italic font-normal text-[#F4C4A1]">
                zone by zone.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-white/5 border border-white/15 text-xs text-white/75">
              <Info className="h-3.5 w-3.5 text-[#D96B27] shrink-0" />
              Conceptual floor illustration only — not an architectural plan
            </span>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-white text-[#181816] hover:bg-[#D96B27] hover:text-white text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              Full Gallery
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        {/* Zone selector tabs */}
        <div
          role="tablist"
          aria-label="Workspace zones"
          className="mt-8 flex flex-wrap gap-2"
        >
          {FLOOR_ZONES.map((zone) => {
            const isActive = zone.id === activeZone.id;
            return (
              <button
                key={zone.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => handleSelectZone(zone.id)}
                className={`px-4 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#D96B27] text-white"
                    : "bg-white/5 text-white/75 hover:bg-white/10 hover:text-white border border-white/10"
                }`}
              >
                {zone.label}
              </button>
            );
          })}
        </div>

        {/* Interactive architectural floor illustration + live zone gallery */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Illustrative Floor Plan Diagram */}
          <div className="lg:col-span-6 bg-[#22211E] border border-white/10 p-5 sm:p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-white/75">
                <Layers className="h-4 w-4 text-[#D96B27]" />
                Interactive Zone Illustration
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                Select a room
              </span>
            </div>

            <div className="my-5">
              <svg
                viewBox="0 0 800 460"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Illustrative conceptual floor layout of Glided Desk zones. Not an architectural plan."
              >
                {/* Outer perimeter illustration */}
                <rect
                  x="8"
                  y="8"
                  width="784"
                  height="444"
                  fill="#181816"
                  stroke="#3B3934"
                  strokeWidth="2"
                  rx="4"
                />

                {/* Subtle architectural grid lines */}
                <path
                  d="M228 24 V436 M528 24 V436 M24 200 H776"
                  stroke="#2C2A26"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {FLOOR_ZONES.map((zone) => {
                  const isActive = zone.id === activeZone.id;
                  const { x, y, w, h } = zone.rect;
                  return (
                    <g
                      key={zone.id}
                      onClick={() => handleSelectZone(zone.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleSelectZone(zone.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Inspect ${zone.label}`}
                      className="cursor-pointer focus:outline-none"
                    >
                      <rect
                        x={x}
                        y={y}
                        width={w}
                        height={h}
                        rx="3"
                        fill={isActive ? "#D96B27" : "#282622"}
                        fillOpacity={isActive ? 0.22 : 1}
                        stroke={isActive ? "#D96B27" : "#4A4740"}
                        strokeWidth={isActive ? 2.5 : 1.25}
                        className="transition-all duration-200 hover:stroke-[#F4C4A1]"
                      />
                      <text
                        x={x + 14}
                        y={y + 28}
                        fill={isActive ? "#FAD1B5" : "#8E897F"}
                        fontSize="11"
                        fontFamily="monospace"
                        letterSpacing="1.5"
                      >
                        {zone.category.toUpperCase().slice(0, 18)}
                      </text>
                      <text
                        x={x + 14}
                        y={y + h / 2 + 6}
                        fill={isActive ? "#FFFFFF" : "#E5E0D7"}
                        fontSize="18"
                        fontWeight="600"
                      >
                        {zone.label}
                      </text>
                      {isActive && (
                        <circle
                          cx={x + w - 18}
                          cy={y + 22}
                          r="5"
                          fill="#D96B27"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <p className="text-[11px] font-mono text-white/50 pt-3 border-t border-white/10">
              Illustration only: Spatial arrangement is simplified to help you
              preview room categories and is not a scaled architectural drawing.
            </p>
          </div>

          {/* Selected Zone Gallery & Specs */}
          <div className="lg:col-span-6 bg-[#22211E] border border-white/10 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="relative aspect-[3/2] overflow-hidden bg-[#181816] border border-white/10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.src}
                    initial={{ opacity: 0.35 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 bg-[#181816]/85 backdrop-blur-sm px-3.5 py-2 border border-white/10">
                  <span className="text-xs text-white/90 truncate">
                    {activePhoto.caption}
                  </span>
                  <span className="font-mono text-[11px] text-white/60 shrink-0">
                    {photoIndex + 1} / {activeZone.images.length}
                  </span>
                </div>
              </div>

              {/* Thumbnail strip for current zone */}
              {activeZone.images.length > 1 && (
                <div className="mt-3 flex gap-2.5">
                  {activeZone.images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setPhotoIndex(idx)}
                      aria-label={`View photo ${idx + 1} of ${activeZone.label}`}
                      className={`relative h-14 w-22 overflow-hidden border transition-all cursor-pointer ${
                        idx === photoIndex
                          ? "border-[#D96B27] opacity-100"
                          : "border-white/15 opacity-55 hover:opacity-90"
                      }`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="90px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D96B27]">
                  {activeZone.category}
                </p>
                <h3 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {activeZone.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {activeZone.description}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-3">
              {activeZone.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 text-xs text-white/85"
                >
                  <Check className="h-3.5 w-3.5 text-[#D96B27]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
