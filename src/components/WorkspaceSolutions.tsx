"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { WORKSPACE_SERVICES, type WorkspaceService } from "@/data/spaces";
import { Reveal } from "@/components/MotionPrimitives";
import {
  useBookingPreference,
  type WorkspaceOption,
} from "@/components/BookingContext";

function ServiceCard({
  service,
  featured = false,
}: {
  service: WorkspaceService;
  featured?: boolean;
}) {
  const { selectAndScrollToBooking } = useBookingPreference();

  return (
    <article
      className={`group border border-[#E3DDD3] bg-white transition-colors duration-300 hover:border-[#181816]/35 ${
        featured
          ? "grid grid-cols-1 lg:grid-cols-12"
          : "flex flex-col justify-between"
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#EFEAE0] ${
          featured ? "lg:col-span-7 aspect-[3/2] lg:aspect-auto lg:min-h-[380px]" : "aspect-[3/2]"
        }`}
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 58vw"
              : "(max-width: 768px) 100vw, 50vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute top-4 left-4 bg-[#181816]/85 backdrop-blur-sm text-white px-3 py-1 font-mono text-[11px] tracking-[0.16em]">
          {service.index}
        </div>
      </div>

      <div
        className={`p-6 sm:p-8 flex flex-col justify-between ${
          featured ? "lg:col-span-5 lg:p-10" : "flex-1"
        }`}
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D96B27]">
            {service.idealFor}
          </p>
          <h3 className="mt-2.5 text-2xl sm:text-3xl font-semibold tracking-tight text-[#181816]">
            {service.title}
          </h3>
          <p className="mt-2 text-sm sm:text-base font-medium text-[#181816]/85">
            {service.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#4F4D47]">
            {service.summary}
          </p>

          <ul className="mt-5 pt-5 border-t border-[#EFEAE0] space-y-2">
            {service.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4F4D47]"
              >
                <Check className="h-4 w-4 text-[#D96B27] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 pt-5 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() =>
              selectAndScrollToBooking(service.title as WorkspaceOption)
            }
            className="inline-flex items-center gap-2 bg-[#181816] hover:bg-[#D96B27] text-white px-4 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
          >
            Book a Tour
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <Link
            href={`/spaces/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#4F4D47] hover:text-[#181816] transition-colors"
          >
            View Space
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function WorkspaceSolutions() {
  const [hotDesks, dedicatedDesks, privateOffices, meetingRooms, sharedSpaces] =
    WORKSPACE_SERVICES;

  return (
    <section id="spaces" className="py-20 sm:py-28 bg-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-[#E3DDD3]">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D96B27]">
              Workspace Solutions
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#181816]">
              Five distinct environments,{" "}
              <span className="font-serif italic font-normal text-[#4F4D47]">
                tailored to how you work.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base text-[#4F4D47] leading-relaxed">
              From flexible single-day desks to private suites and boardrooms,
              every zone is structured for calm focus and seamless client
              hosting.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-8">
          {/* Featured flagship layout for Hot Desks */}
          <Reveal>
            <ServiceCard service={hotDesks} featured />
          </Reveal>

          {/* Asymmetrical pair: Dedicated Desks + Private Offices */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <Reveal delay={0.05} className="lg:col-span-5">
              <ServiceCard service={dedicatedDesks} />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <ServiceCard service={privateOffices} />
            </Reveal>
          </div>

          {/* Asymmetrical pair: Meeting Rooms + Shared Spaces */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <Reveal delay={0.05} className="lg:col-span-7">
              <ServiceCard service={meetingRooms} />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <ServiceCard service={sharedSpaces} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
