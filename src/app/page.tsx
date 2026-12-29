import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BookingProvider } from "@/components/BookingContext";
import { HeroSection } from "@/components/HeroSection";
import { WorkspaceSolutions } from "@/components/WorkspaceSolutions";
import { AmenitiesSection } from "@/components/AmenitiesSection";
import { WorkspaceExplorer } from "@/components/WorkspaceExplorer";
import { AboutSection } from "@/components/AboutSection";
import { LeadershipSection } from "@/components/LeadershipSection";
import { FaqSection } from "@/components/FaqSection";
import { BookingSection } from "@/components/BookingSection";
import { LocationSection } from "@/components/LocationSection";
import { SITE_CONFIG } from "@/data/site";
import { FAQS } from "@/data/about";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: SITE_CONFIG.name,
        description: SITE_CONFIG.description,
        url: SITE_CONFIG.url,
        telephone: SITE_CONFIG.contact.phoneDisplay,
        email: SITE_CONFIG.contact.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${SITE_CONFIG.address.line1}, ${SITE_CONFIG.address.line2}`,
          addressLocality: SITE_CONFIG.address.city,
          postalCode: SITE_CONFIG.address.postalCode,
          addressCountry: "PK",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
        parentOrganization: {
          "@type": "Organization",
          name: SITE_CONFIG.parentCompany,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <BookingProvider>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <WorkspaceSolutions />
        <AmenitiesSection />
        <WorkspaceExplorer />
        <AboutSection />
        <LeadershipSection />
        <FaqSection />
        <BookingSection />
        <LocationSection />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </BookingProvider>
  );
}
