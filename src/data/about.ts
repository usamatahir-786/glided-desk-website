export interface AmenityItem {
  id: string;
  title: string;
  description: string;
  icon:
    | "wifi"
    | "coffee"
    | "armchair"
    | "presentation"
    | "sofa"
    | "car"
    | "headset";
}

export const AMENITIES: AmenityItem[] = [
  {
    id: "internet",
    title: "High-Speed Internet",
    description:
      "Fast, reliable Wi-Fi engineered for seamless video meetings, cloud workflows, and uninterrupted focus.",
    icon: "wifi",
  },
  {
    id: "coffee",
    title: "Coffee & Snacks",
    description:
      "Fresh coffee, tea, and everyday refreshments on hand to keep your energy steady through every workday.",
    icon: "coffee",
  },
  {
    id: "ergonomic",
    title: "Ergonomic Workstations",
    description:
      "Supportive mesh seating and spacious timber-top desks built for posture comfort across long sessions.",
    icon: "armchair",
  },
  {
    id: "meeting-rooms",
    title: "Professional Meeting Rooms",
    description:
      "Glass-walled rooms equipped with screens, whiteboards, and adaptable seating for pitches and team syncs.",
    icon: "presentation",
  },
  {
    id: "relaxation",
    title: "Relaxation Areas",
    description:
      "Comfortable lounge seating and break corners where you can step back, reset, or connect informally.",
    icon: "sofa",
  },
  {
    id: "parking",
    title: "Parking Facilities",
    description:
      "Convenient parking access in DHA Raya so arriving at and leaving your workspace stays effortless.",
    icon: "car",
  },
  {
    id: "support",
    title: "On-site Support",
    description:
      "Responsive hospitality and floor assistance whenever you need room setup, guest hosting, or help.",
    icon: "headset",
  },
];

export interface LeaderProfile {
  name: string;
  role: string;
  image: string;
  tags?: string[];
  summary: string;
  highlights?: string[];
  links?: { label: string; href: string }[];
}

export const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    name: "Adeel Amin Gondal",
    role: "Founder & Chairman",
    image: "/images/team/adeel-amin-gondal.webp",
    tags: ["Serial Entrepreneur", "Startup Mentor"],
    summary:
      "20+ years of leadership in finance and operations, guiding the vision and strategic direction of Glided Desk.",
    highlights: [
      "Chairman, KM Ustawana International",
      "President, Young CEOs Mind Federal Executive Board",
      "Global Excellence Award, Türkiye 2026",
    ],
    links: [
      { label: "Website", href: "https://adeelgondal.com/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/adeel-gondal-ag" },
      { label: "YouTube", href: "https://www.youtube.com/@adeel_gondal_ag" },
      { label: "Instagram", href: "https://www.instagram.com/adeelgondal_ag/" },
    ],
  },
  {
    name: "Abdul Basit Shakir",
    role: "Managing Director",
    image: "/images/team/abdul-basit-shakir.webp",
    summary:
      "Responsible for business operations, management, and organisational growth.",
  },
  {
    name: "Malik Muzammil Saeed",
    role: "Finance Director",
    image: "/images/team/malik-muzammil-saeed.webp",
    summary:
      "Responsible for financial planning, management, and financial strategies.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "What facilities are included?",
    answer:
      "Glided Desk includes high-speed internet, coffee and snacks, ergonomic workstations, professional meeting rooms, comfortable relaxation areas, parking facilities, and on-site support.",
  },
  {
    question: "Can I book a private office for my team?",
    answer:
      "Yes. Private offices and company suites are available for both individuals and teams. Share your team size and preferred setup with us, and we will show you the spaces that fit best.",
  },
  {
    question: "Can I use a desk for just one day?",
    answer:
      "Yes. Day access to a hot desk is available—please message our team on WhatsApp in advance so we can confirm availability for your preferred date.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Pricing depends on the workspace type, duration, and team size. Contact our team directly through WhatsApp for a current, tailored quotation.",
  },
  {
    question: "Where is Glided Desk located?",
    answer:
      "Glided Desk is located at Plaza No. 68, Sector M, DHA Raya, Phase 6, Lahore 54792, Pakistan.",
  },
  {
    question: "What are the operating hours?",
    answer:
      "Glided Desk is open 24/7, every day of the week, supporting early risers, late-night builders, and international remote schedules.",
  },
];
