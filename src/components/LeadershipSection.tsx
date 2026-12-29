"use client";

import Image from "next/image";
import { ArrowUpRight, Award } from "lucide-react";
import { LEADERSHIP_TEAM } from "@/data/about";
import { Reveal } from "@/components/MotionPrimitives";

export function LeadershipSection() {
  const [founder, ...directors] = LEADERSHIP_TEAM;

  return (
    <section
      id="leadership"
      className="py-20 sm:py-28 bg-[#EFEAE0] border-y border-[#E3DDD3]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E3DDD3]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D96B27]">
              Leadership Team
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#181816]">
              Stewardship &amp;{" "}
              <span className="font-serif italic font-normal text-[#4F4D47]">
                executive direction.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#4F4D47] max-w-md">
            Experienced leadership guiding operations, strategy, and financial
            stewardship at Glided Desk and KM Ustawana International.
          </p>
        </Reveal>

        {/* Founder & Chairman Feature Card */}
        <Reveal className="mt-12">
          <article className="bg-[#F7F4EE] border border-[#E3DDD3] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            <div className="lg:col-span-5 relative min-h-[340px] sm:min-h-[420px] bg-gradient-to-b from-[#E7E0D4] to-[#D9D0C1] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#E3DDD3]">
              <Image
                src={founder.image}
                alt={`${founder.name} — ${founder.role}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain object-bottom pt-6 px-4"
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {founder.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white border border-[#E3DDD3] font-mono text-[11px] uppercase tracking-[0.14em] text-[#4F4D47]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mt-5 text-3xl sm:text-4xl font-semibold tracking-tight text-[#181816]">
                  {founder.name}
                </h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-[#D96B27]">
                  {founder.role}
                </p>

                <p className="mt-5 text-base leading-relaxed text-[#4F4D47]">
                  {founder.summary}
                </p>

                {founder.highlights && (
                  <ul className="mt-6 pt-6 border-t border-[#E3DDD3] space-y-2.5">
                    {founder.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#181816]"
                      >
                        <Award className="h-4 w-4 text-[#D96B27] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {founder.links && (
                <div className="mt-8 pt-6 border-t border-[#E3DDD3] flex flex-wrap items-center gap-3">
                  {founder.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#E3DDD3] hover:border-[#181816] text-xs font-medium text-[#181816] transition-colors"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#D96B27]" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        </Reveal>

        {/* Directors Row */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {directors.map((director, idx) => (
            <Reveal key={director.name} delay={idx * 0.08}>
              <article className="h-full bg-[#F7F4EE] border border-[#E3DDD3] grid grid-cols-1 sm:grid-cols-12 overflow-hidden">
                <div className="sm:col-span-5 relative min-h-[260px] bg-gradient-to-b from-[#E7E0D4] to-[#D9D0C1] border-b sm:border-b-0 sm:border-r border-[#E3DDD3]">
                  <Image
                    src={director.image}
                    alt={`${director.name} — ${director.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 22vw"
                    className="object-contain object-bottom pt-4 px-2"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D96B27]">
                    {director.role}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#181816]">
                    {director.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4F4D47]">
                    {director.summary}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
