import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Glided Desk handles visitor inquiries, WhatsApp and email communication, and embedded map services.",
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F7F4EE] pt-28 pb-20">
        <article className="mx-auto max-w-3xl px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#4F4D47] hover:text-[#181816] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>

          <header className="mt-8 pb-8 border-b border-[#E3DDD3]">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D96B27]">
              Legal &amp; Transparency
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-[#181816]">
              Privacy Policy
            </h1>
            <p className="mt-3 text-base text-[#4F4D47]">
              What this website handles, why, and how to contact us regarding
              your information.
            </p>
          </header>

          <div className="mt-10 space-y-8 text-[#4F4D47] leading-relaxed">
            <section className="space-y-2.5">
              <h2 className="text-xl font-semibold text-[#181816]">
                1. Browsing this Website
              </h2>
              <p>
                This website is designed to present Glided Desk&apos;s workspace
                offerings without advertising trackers. Standard web server logs
                may be kept by our hosting infrastructure for security and
                reliability.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-xl font-semibold text-[#181816]">
                2. Tour &amp; Contact Inquiries
              </h2>
              <p>
                The tour booking form validates your inputs locally in your
                browser and prepares a pre-filled WhatsApp or email message. Your
                inquiry is sent only when you choose to dispatch it through
                WhatsApp or your email client, where it is governed by that
                provider&apos;s privacy policy.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-xl font-semibold text-[#181816]">
                3. Embedded Google Map
              </h2>
              <p>
                The Location section embeds Google Maps to display Plaza No. 68,
                Sector M, DHA Raya, Phase 6, Lahore. Loading the map frame and
                clicking &ldquo;Get Directions&rdquo; connects directly with
                Google Maps under Google&apos;s privacy policy.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="text-xl font-semibold text-[#181816]">
                4. How We Use Your Details
              </h2>
              <p>
                Details you share with our team via WhatsApp, phone, or email
                are used solely to answer questions, arrange workspace tours,
                and provide requested quotations. We do not sell personal
                contact information.
              </p>
            </section>

            <section className="space-y-2.5 bg-white border border-[#E3DDD3] p-6">
              <h2 className="text-xl font-semibold text-[#181816]">
                5. Accessing or Deleting Your Details
              </h2>
              <p>
                To review, update, or request deletion of inquiry details you
                have shared with {SITE_CONFIG.name}, contact us at{" "}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-[#D96B27] underline underline-offset-4"
                >
                  {SITE_CONFIG.contact.email}
                </a>{" "}
                or call{" "}
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="text-[#181816] font-medium underline underline-offset-4"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
                .
              </p>
              <p className="text-sm text-[#78746B] pt-2">
                {SITE_CONFIG.name} · {SITE_CONFIG.address.full} · Operated under{" "}
                {SITE_CONFIG.parentCompany}.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
