"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Plus } from "lucide-react";
import { FAQS } from "@/data/about";
import { buildWhatsAppUrl } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <Reveal className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D96B27]">
              Frequently Asked Questions
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#181816]">
              Clear answers,{" "}
              <span className="font-serif italic font-normal text-[#4F4D47]">
                before you visit.
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#4F4D47]">
              Pricing varies by workspace type, duration, and team size. Message
              our team directly on WhatsApp for current availability and a
              custom quotation.
            </p>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hi Glided Desk, I'd like to ask about current availability and a quotation."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#181816] hover:bg-[#D96B27] text-white px-5 py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Request Quote on WhatsApp
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-7 divide-y divide-[#E3DDD3] border-y border-[#E3DDD3]">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="py-5 sm:py-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-start justify-between gap-4 text-left group cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-semibold tracking-tight text-[#181816] group-hover:text-[#D96B27] transition-colors">
                      {faq.question}
                    </span>
                    <span
                      className={`mt-0.5 shrink-0 h-7 w-7 rounded-sm border border-[#E3DDD3] flex items-center justify-center transition-all duration-200 ${
                        isOpen
                          ? "bg-[#181816] text-white border-[#181816] rotate-45"
                          : "bg-white text-[#181816]"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-10 text-sm sm:text-base leading-relaxed text-[#4F4D47]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
