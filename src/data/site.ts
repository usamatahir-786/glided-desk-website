export const SITE_CONFIG = {
  name: "Glided Desk",
  tagline: "Co-working Spaces & Private Offices",
  description:
    "Flexible coworking spaces, dedicated desks, private offices, and meeting rooms in DHA Raya, Phase 6, Lahore. Open 24/7.",
  parentCompany: "KM Ustawana International",
  url: "https://glideddesk.zyrogx.cloud",
  address: {
    line1: "Plaza No. 68, Sector M",
    line2: "DHA Raya, Phase 6",
    city: "Lahore",
    postalCode: "54792",
    country: "Pakistan",
    short: "DHA Raya, Phase 6, Lahore",
    full: "Plaza No. 68, Sector M, DHA Raya, Phase 6, Lahore 54792, Pakistan",
  },
  hours: {
    badge: "Open 24/7",
    detail: "Open 24/7, every day",
  },
  contact: {
    email: "info@glideddesk.com",
    phoneDisplay: "+92 325 0001276",
    phoneHref: "tel:+923250001276",
    whatsappNumber: "923250001276",
  },
  social: {
    instagram: "https://www.instagram.com/glideddesk",
    facebook: "https://www.facebook.com/share/1CdgwgxTmD/",
    whatsapp: "https://wa.me/923250001276",
  },
  maps: {
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Glided%20Desk%2C%20DHA%20Raya%2C%20Lahore&destination_place_id=ChIJqYoq8q4JGTkRYLvl2VDro04",
    placeUrl: "https://www.google.com/maps?cid=5666631488647838560",
    embedUrl:
      "https://maps.google.com/maps?q=Glided%20Desk%2C%20Plaza%2068%2C%20Sector%20M%2C%20DHA%20Raya%2C%20Phase%206%2C%20Lahore&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
} as const;

export const NAV_LINKS = [
  { label: "Spaces", href: "/#spaces" },
  { label: "Amenities", href: "/#amenities" },
  { label: "Explore", href: "/#explore" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Location", href: "/#location" },
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildTourWhatsAppUrl(fields: {
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  workspace?: string;
  notes?: string;
}): string {
  const lines = [
    "Hi Glided Desk,",
    "I would like to book a tour / request a quotation.",
    "",
  ];
  if (fields.workspace) lines.push(`Workspace Preference: ${fields.workspace}`);
  if (fields.fullName) lines.push(`Name: ${fields.fullName}`);
  if (fields.company) lines.push(`Company: ${fields.company}`);
  if (fields.email) lines.push(`Email: ${fields.email}`);
  if (fields.phone) lines.push(`Phone: ${fields.phone}`);
  if (fields.notes) lines.push(`Additional Requirements: ${fields.notes}`);
  return buildWhatsAppUrl(lines.join("\n"));
}
