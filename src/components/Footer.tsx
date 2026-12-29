import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { WORKSPACE_SERVICES } from "@/data/spaces";

export function Footer() {
  return (
    <footer className="bg-[#181816] text-[#EFEAE0] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <Link href="/#top" className="inline-flex items-center gap-3">
              <span className="h-10 w-10 rounded-sm bg-white p-1.5 flex items-center justify-center">
                <Image
                  src="/images/brand/mark.png"
                  alt="Glided Desk mark"
                  width={34}
                  height={34}
                  className="object-contain"
                />
              </span>
              <div>
                <p className="text-lg font-semibold tracking-tight text-white">
                  {SITE_CONFIG.name}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              A contemporary coworking and private-office destination in DHA
              Raya, Phase 6, Lahore—crafted for focused work, flexible teams,
              and 24/7 accessibility.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-white/15 text-xs font-medium text-white/85 hover:border-[#D96B27] hover:text-white transition-colors"
              >
                Instagram <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-white/15 text-xs font-medium text-white/85 hover:border-[#D96B27] hover:text-white transition-colors"
              >
                Facebook <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hi Glided Desk, I would like to learn more about your workspaces."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#D96B27]/15 border border-[#D96B27]/40 text-xs font-medium text-[#F5B084] hover:bg-[#D96B27] hover:text-white transition-colors"
              >
                WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/gallery"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/#book-tour"
                  className="text-[#D96B27] hover:text-[#F5B084] font-medium transition-colors"
                >
                  Book a Tour
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
              Workspaces
            </h3>
            <ul className="space-y-2.5 text-sm">
              {WORKSPACE_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/spaces/${service.slug}`}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
              Contact &amp; Location
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#D96B27] shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2},{" "}
                  {SITE_CONFIG.address.city} {SITE_CONFIG.address.postalCode},{" "}
                  {SITE_CONFIG.address.country}
                </span>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#D96B27] shrink-0" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#D96B27] shrink-0" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li className="pt-1 font-mono text-xs text-emerald-400">
                {SITE_CONFIG.hours.detail}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © 2026 {SITE_CONFIG.name}. Powered by{" "}
            <span className="text-white/80 font-medium">
              {SITE_CONFIG.parentCompany}
            </span>
            .
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-white transition-colors underline underline-offset-4 decoration-white/25"
            >
              Privacy Policy
            </Link>
            <a
              href={SITE_CONFIG.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
