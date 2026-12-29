"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ALL_GALLERY_ITEMS } from "@/data/spaces";

const CATEGORIES = [
  "All",
  "Reception",
  "Desks",
  "Private Offices",
  "Suites",
  "Boardroom",
  "Shared",
] as const;

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxItem, setLightboxItem] = useState<{
    src: string;
    alt: string;
    category: string;
  } | null>(null);

  const filtered =
    selectedCategory === "All"
      ? ALL_GALLERY_ITEMS
      : ALL_GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F7F4EE] pt-28 pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            href="/#explore"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#4F4D47] hover:text-[#181816] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Workspace Explorer
          </Link>

          <div className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E3DDD3]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D96B27]">
                Photography
              </p>
              <h1 className="mt-2 text-4xl sm:text-5xl font-semibold tracking-[-0.025em] text-[#181816]">
                Inside Glided Desk
              </h1>
            </div>
            <p className="text-sm text-[#4F4D47] max-w-md">
              Real spaces across our DHA Raya, Phase 6 floor—from open desks and
              private suites to our glass-enclosed boardroom and coffee lounge.
            </p>
          </div>

          {/* Filter pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#181816] text-white"
                      : "bg-white border border-[#E3DDD3] text-[#4F4D47] hover:border-[#181816]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Photo grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group text-left bg-white border border-[#E3DDD3] hover:border-[#181816] transition-colors overflow-hidden cursor-pointer"
              >
                <div className="relative aspect-[3/2] bg-[#EFEAE0] overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#181816] truncate">
                    {item.alt}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D96B27] shrink-0">
                    {item.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>

      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-[#181816]/90 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#181816] border border-white/15 p-3 sm:p-4"
            >
              <div className="flex items-center justify-between pb-3 text-white">
                <p className="text-xs sm:text-sm text-white/85">
                  {lightboxItem.alt}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close image preview"
                  className="p-1.5 text-white/75 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="relative aspect-[3/2] w-full bg-black overflow-hidden">
                <Image
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
