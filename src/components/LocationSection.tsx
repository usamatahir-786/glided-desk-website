"use client";

import { Clock, ExternalLink, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/MotionPrimitives";

export function LocationSection() {
  return (
    <section id="location" className="py-20 sm:py-28 bg-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E3DDD3]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D96B27]">
              Location &amp; Hours
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#181816]">
              In the heart of{" "}
              <span className="font-serif italic font-normal text-[#4F4D47]">
                DHA Raya, Phase 6.
              </span>
            </h2>
          </div>

          <a
            href={SITE_CONFIG.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#181816] hover:bg-[#D96B27] text-white px-6 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-colors self-start md:self-auto"
          >
            <Navigation className="h-4 w-4" />
            Get Directions
          </a>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Embedded Google Map */}
          <Reveal className="lg:col-span-7 relative min-h-[360px] sm:min-h-[430px] border border-[#E3DDD3] bg-[#EFEAE0] overflow-hidden">
            <iframe
              title="Glided Desk location on Google Maps — Plaza No. 68, Sector M, DHA Raya, Phase 6, Lahore"
              src={SITE_CONFIG.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
            />
          </Reveal>

          {/* Official Contact & Address Details */}
          <Reveal delay={0.08} className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#E3DDD3] p-7 sm:p-10">
            <div className="space-y-7">
              <div className="flex items-start gap-4 pb-6 border-b border-[#EFEAE0]">
                <span className="h-10 w-10 rounded-sm bg-[#F7F4EE] border border-[#E3DDD3] flex items-center justify-center text-[#D96B27] shrink-0">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78746B]">
                    Official Address
                  </p>
                  <address className="not-italic mt-1.5 text-base font-medium text-[#181816] leading-relaxed">
                    {SITE_CONFIG.address.line1},
                    <br />
                    {SITE_CONFIG.address.line2},
                    <br />
                    {SITE_CONFIG.address.city} {SITE_CONFIG.address.postalCode},{" "}
                    {SITE_CONFIG.address.country}.
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-4 pb-6 border-b border-[#EFEAE0]">
                <span className="h-10 w-10 rounded-sm bg-[#F7F4EE] border border-[#E3DDD3] flex items-center justify-center text-[#D96B27] shrink-0">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78746B]">
                    Operating Hours
                  </p>
                  <p className="mt-1.5 text-base font-medium text-[#181816]">
                    {SITE_CONFIG.hours.detail}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-[#D96B27] shrink-0 mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78746B]">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="mt-1 block text-sm font-medium text-[#181816] hover:text-[#D96B27] transition-colors break-all"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-[#D96B27] shrink-0 mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78746B]">
                      Phone
                    </p>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="mt-1 block text-sm font-medium text-[#181816] hover:text-[#D96B27] transition-colors"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#EFEAE0] flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#181816] hover:bg-[#D96B27] text-white px-5 py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                Get Directions
                <Navigation className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.maps.placeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 border border-[#E3DDD3] hover:border-[#181816] px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] text-[#181816] transition-colors"
              >
                Open Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
