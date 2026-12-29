import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WORKSPACE_SERVICES } from "@/data/spaces";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

export function generateStaticParams() {
  return WORKSPACE_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = WORKSPACE_SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Workspace Not Found" };

  return {
    title: `${service.title} in DHA Raya, Lahore`,
    description: `${service.summary} Available 24/7 at Glided Desk, DHA Raya Phase 6, Lahore.`,
  };
}

export default async function SpaceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = WORKSPACE_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherSpaces = WORKSPACE_SERVICES.filter((s) => s.slug !== slug);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F7F4EE] pt-28 pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            href="/#spaces"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#4F4D47] hover:text-[#181816] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Workspace Solutions
          </Link>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 bg-[#181816] text-white font-mono text-xs tracking-[0.16em]">
                  {service.index}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D96B27]">
                  {service.idealFor}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.025em] text-[#181816]">
                {service.title}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-[#181816]/85">
                {service.tagline}
              </p>
              <p className="text-base leading-relaxed text-[#4F4D47]">
                {service.summary}
              </p>

              <div className="bg-white border border-[#E3DDD3] p-6 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78746B]">
                  Included Highlights
                </p>
                <ul className="space-y-2.5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#181816]"
                    >
                      <Check className="h-4 w-4 text-[#D96B27] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#EFEAE0] border border-[#E3DDD3] p-5 flex flex-wrap gap-6 text-xs text-[#4F4D47]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#D96B27]" />
                  {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#D96B27]" />
                  {SITE_CONFIG.hours.detail}
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    `Hi Glided Desk, I would like to book a tour and get a quote for ${service.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#D96B27] hover:bg-[#BF581A] text-white px-6 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Request Quote on WhatsApp
                </a>
                <Link
                  href="/#book-tour"
                  className="inline-flex items-center gap-2 bg-[#181816] hover:bg-[#33312C] text-white px-6 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  Book a Tour
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {service.gallery.map((photo, idx) => (
                <div
                  key={photo.src}
                  className="relative aspect-[3/2] overflow-hidden border border-[#E3DDD3] bg-[#EFEAE0]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    preload={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Other Workspace Types */}
          <section className="mt-20 pt-14 border-t border-[#E3DDD3]">
            <h2 className="text-2xl font-semibold tracking-tight text-[#181816]">
              Explore other workspace solutions
            </h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {otherSpaces.map((other) => (
                <Link
                  key={other.slug}
                  href={`/spaces/${other.slug}`}
                  className="group bg-white border border-[#E3DDD3] hover:border-[#181816] transition-colors overflow-hidden"
                >
                  <div className="relative aspect-[3/2] bg-[#EFEAE0] overflow-hidden">
                    <Image
                      src={other.image}
                      alt={other.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 24vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D96B27]">
                      {other.index}
                    </p>
                    <p className="mt-1 font-semibold text-[#181816]">
                      {other.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
