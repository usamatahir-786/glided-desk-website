export interface WorkspaceService {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  idealFor: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
}

export const WORKSPACE_SERVICES: WorkspaceService[] = [
  {
    slug: "hot-desks",
    index: "01",
    title: "Hot Desks",
    tagline: "Drop in, plug in, and get straight to meaningful work.",
    summary:
      "Flexible workspace for freelancers, remote professionals, and individuals.",
    idealFor: "Freelancers, consultants & solo professionals",
    highlights: [
      "Open-floor ergonomic seating",
      "High-speed Wi-Fi & power at every seat",
      "Access to coffee & lounge areas",
      "24/7 availability in DHA Raya",
    ],
    image: "/images/spaces/open-desks.webp",
    imageAlt:
      "Open coworking hot desks with ergonomic mesh chairs and natural light at Glided Desk",
    gallery: [
      {
        src: "/images/spaces/open-desks.webp",
        alt: "Open desks workspace at Glided Desk",
      },
      {
        src: "/images/spaces/shared-corner.webp",
        alt: "Shared open seating and round collaborative table",
      },
      {
        src: "/images/spaces/team-room.webp",
        alt: "Window-lit open desk seating area",
      },
    ],
  },
  {
    slug: "dedicated-desks",
    index: "02",
    title: "Dedicated Desks",
    tagline: "Your consistent workstation, ready whenever you arrive.",
    summary:
      "Reserved workstations offering consistency and a personal workspace.",
    idealFor: "Daily remote workers & independent specialists",
    highlights: [
      "Personal reserved desk setup",
      "Storage pedestal & ergonomic chair",
      "Quiet focus-oriented zones",
      "24/7 uninterrupted building access",
    ],
    image: "/images/spaces/team-room.webp",
    imageAlt:
      "Dedicated window-side desks with ergonomic seating at Glided Desk",
    gallery: [
      {
        src: "/images/spaces/team-room.webp",
        alt: "Window-side dedicated desk row",
      },
      {
        src: "/images/spaces/blue-room-desks.webp",
        alt: "Dedicated desks in the blue studio room",
      },
      {
        src: "/images/spaces/grey-room-desks.webp",
        alt: "Dedicated desks in the charcoal accent room",
      },
    ],
  },
  {
    slug: "private-offices",
    index: "03",
    title: "Private Offices",
    tagline: "Enclosed focus and executive presence for individuals and teams.",
    summary:
      "Private professional environments for individuals and teams.",
    idealFor: "Founders, leadership & growing teams",
    highlights: [
      "Lockable glass-partitioned suites",
      "Configurations for individuals & teams",
      "Executive & company suite options",
      "Access to boardrooms & amenities",
    ],
    image: "/images/spaces/executive-office.webp",
    imageAlt:
      "Sunlight-filled private executive office with glass partition at Glided Desk",
    gallery: [
      {
        src: "/images/spaces/executive-office.webp",
        alt: "Executive private office with large windows",
      },
      {
        src: "/images/spaces/team-office.webp",
        alt: "Private team office with twin desk rows",
      },
      {
        src: "/images/spaces/blue-room.webp",
        alt: "Enclosed team office suite",
      },
    ],
  },
  {
    slug: "meeting-rooms",
    index: "04",
    title: "Meeting Rooms",
    tagline: "Equipped rooms designed for decisions, pitches, and workshops.",
    summary:
      "Professional spaces for presentations, interviews, workshops, and team meetings.",
    idealFor: "Client pitches, interviews & strategy sessions",
    highlights: [
      "Large presentation display & connectivity",
      "Whiteboards & brainstorming supplies",
      "Sound-friendly glass enclosure",
      "Coffee, water & on-site support",
    ],
    image: "/images/spaces/boardroom.webp",
    imageAlt:
      "Glided Desk boardroom with brick accent wall, display screen, and ergonomic seating",
    gallery: [
      {
        src: "/images/spaces/boardroom.webp",
        alt: "Boardroom table and seating",
      },
      {
        src: "/images/spaces/boardroom-screen.webp",
        alt: "Boardroom presentation screen and brick feature wall",
      },
      {
        src: "/images/spaces/boardroom-glass.webp",
        alt: "Glass-walled boardroom exterior view",
      },
    ],
  },
  {
    slug: "shared-spaces",
    index: "05",
    title: "Shared Spaces",
    tagline: "Balanced lounges and collaborative zones built for rhythm.",
    summary:
      "Comfortable environments for focused work, networking, and collaboration.",
    idealFor: "Networking, casual syncs & creative breaks",
    highlights: [
      "Round discussion tables & armchairs",
      "Warm hospitality near reception",
      "Tea, coffee & refreshment kitchen",
      "Designed for effortless connection",
    ],
    image: "/images/spaces/shared-view.webp",
    imageAlt:
      "Shared collaborative lounge and glass-enclosed boardroom view at Glided Desk",
    gallery: [
      {
        src: "/images/spaces/shared-view.webp",
        alt: "Shared lounge overlooking the glass boardroom",
      },
      {
        src: "/images/spaces/shared-table.webp",
        alt: "Collaborative table in the shared area",
      },
      {
        src: "/images/spaces/kitchen.webp",
        alt: "Refreshment and coffee lounge area",
      },
    ],
  },
];

export interface FloorZone {
  id: string;
  label: string;
  category: string;
  description: string;
  highlights: string[];
  images: { src: string; alt: string; caption: string }[];
  // Coordinates on the illustrative 800x460 architectural SVG canvas
  rect: { x: number; y: number; w: number; h: number };
}

export const FLOOR_ZONES: FloorZone[] = [
  {
    id: "reception",
    label: "Reception",
    category: "Arrival & Hospitality",
    description:
      "A warm wood-and-charcoal welcome desk with lounge armchairs, frosted glass sightlines, and on-site assistance for members and guests.",
    highlights: ["Guest check-in", "Lounge armchairs", "On-site team support"],
    images: [
      {
        src: "/images/spaces/reception.webp",
        alt: "Glided Desk reception counter and orange lounge chairs",
        caption: "Illuminated reception desk and guest lounge",
      },
      {
        src: "/images/spaces/reception-armchairs.webp",
        alt: "Reception lounge seating area",
        caption: "Visitor armchairs by the glass corridor",
      },
    ],
    rect: { x: 24, y: 24, w: 196, h: 168 },
  },
  {
    id: "open-desks",
    label: "Open desks",
    category: "Hot & Dedicated Seating",
    description:
      "Bright open workstations with generous desk spacing, ergonomic mesh chairs, and natural daylight along the perimeter.",
    highlights: ["Ergonomic seating", "High-speed Wi-Fi", "24/7 desk access"],
    images: [
      {
        src: "/images/spaces/open-desks.webp",
        alt: "Open desks coworking zone",
        caption: "Main open desks floor",
      },
      {
        src: "/images/spaces/shared-corner.webp",
        alt: "Open desks and collaborative corner",
        caption: "Open seating with breakout table",
      },
    ],
    rect: { x: 236, y: 24, w: 284, h: 168 },
  },
  {
    id: "boardroom",
    label: "Boardroom",
    category: "Meetings & Presentations",
    description:
      "Sound-friendly glass-enclosed boardroom featuring a brick accent wall, presentation screen, whiteboard supplies, and tailored seating.",
    highlights: ["Presentation display", "Whiteboards", "Coffee & water service"],
    images: [
      {
        src: "/images/spaces/boardroom.webp",
        alt: "Glided Desk boardroom interior",
        caption: "Boardroom table and ergonomic chairs",
      },
      {
        src: "/images/spaces/boardroom-across.webp",
        alt: "Wide view across the Glided Desk boardroom",
        caption: "Full-width boardroom perspective",
      },
      {
        src: "/images/spaces/boardroom-screen.webp",
        alt: "Boardroom screen and brick wall",
        caption: "Plug-and-play screen setup",
      },
    ],
    rect: { x: 536, y: 24, w: 240, h: 196 },
  },
  {
    id: "shared-spaces",
    label: "Shared spaces",
    category: "Lounge & Refreshments",
    description:
      "Inviting shared tables and a dedicated refreshment kitchen where members recharge over coffee, connect informally, or collaborate.",
    highlights: ["Coffee & tea station", "Round breakout tables", "Relaxed acoustics"],
    images: [
      {
        src: "/images/spaces/shared-view.webp",
        alt: "Shared lounge overlooking the boardroom",
        caption: "Central shared lounge & round table",
      },
      {
        src: "/images/spaces/kitchen.webp",
        alt: "Kitchen and refreshment lounge",
        caption: "Coffee & refreshment lounge",
      },
    ],
    rect: { x: 24, y: 208, w: 260, h: 228 },
  },
  {
    id: "private-offices",
    label: "Private offices",
    category: "Dedicated Enclosed Rooms",
    description:
      "Quiet, lockable private rooms designed for focused individual work or small teams wanting privacy without sacrificing workspace amenities.",
    highlights: ["Acoustic privacy", "Storage cabinets", "Dedicated climate control"],
    images: [
      {
        src: "/images/spaces/team-office.webp",
        alt: "Enclosed private office with dual desks",
        caption: "Private team office suite",
      },
      {
        src: "/images/spaces/grey-room-desks.webp",
        alt: "Charcoal accent private office",
        caption: "Private room with side workstations",
      },
    ],
    rect: { x: 300, y: 208, w: 150, h: 228 },
  },
  {
    id: "company-suites",
    label: "Company suites",
    category: "Multi-Seat Team Suites",
    description:
      "Scalable multi-desk suites tailored for startups and established teams needing a cohesive branded base inside DHA Raya.",
    highlights: ["Multi-seat layouts", "Natural window light", "Team collaboration space"],
    images: [
      {
        src: "/images/spaces/team-room.webp",
        alt: "Large window-lit company suite",
        caption: "Window-lined company suite",
      },
      {
        src: "/images/spaces/blue-room.webp",
        alt: "Enclosed company team suite",
        caption: "Dedicated team suite",
      },
      {
        src: "/images/spaces/team-room-table.webp",
        alt: "Collaborative team room table",
        caption: "Integrated team table & workstations",
      },
    ],
    rect: { x: 466, y: 236, w: 158, h: 200 },
  },
  {
    id: "executive-office",
    label: "Executive office",
    category: "Leadership Suite",
    description:
      "Corner window-lined executive suite pairing privacy, natural daylight, and refined seating for leadership and client consultations.",
    highlights: ["Panoramic daylight", "Executive desk & guest chairs", "Glass privacy door"],
    images: [
      {
        src: "/images/spaces/executive-office.webp",
        alt: "Executive office with expansive window view",
        caption: "Executive suite with floor-to-ceiling light",
      },
      {
        src: "/images/spaces/reception-chair.webp",
        alt: "Executive lounge detailing",
        caption: "Refined seating & finishes",
      },
    ],
    rect: { x: 640, y: 236, w: 136, h: 200 },
  },
];

export const ALL_GALLERY_ITEMS = [
  { src: "/images/spaces/reception.webp", alt: "Glided Desk illuminated reception counter and lounge", category: "Reception" },
  { src: "/images/spaces/reception-armchairs.webp", alt: "Warm mustard armchairs at reception", category: "Reception" },
  { src: "/images/spaces/open-desks.webp", alt: "Open coworking desks floor", category: "Desks" },
  { src: "/images/spaces/shared-corner.webp", alt: "Shared corner with collaborative seating", category: "Shared" },
  { src: "/images/spaces/team-room.webp", alt: "Window-side company suite and desks", category: "Suites" },
  { src: "/images/spaces/executive-office.webp", alt: "Executive private office with panoramic window", category: "Private Offices" },
  { src: "/images/spaces/boardroom.webp", alt: "Glided Desk boardroom with brick accent wall", category: "Boardroom" },
  { src: "/images/spaces/boardroom-screen.webp", alt: "Boardroom screen and presentation setup", category: "Boardroom" },
  { src: "/images/spaces/boardroom-glass.webp", alt: "Glass-enclosed boardroom corridor view", category: "Boardroom" },
  { src: "/images/spaces/team-office.webp", alt: "Enclosed private team office", category: "Private Offices" },
  { src: "/images/spaces/blue-room.webp", alt: "Blue accent team suite", category: "Suites" },
  { src: "/images/spaces/grey-room-desks.webp", alt: "Charcoal wall private workspace", category: "Private Offices" },
  { src: "/images/spaces/shared-view.webp", alt: "Shared lounge and boardroom sightline", category: "Shared" },
  { src: "/images/spaces/shared-table.webp", alt: "Shared collaborative workspace table", category: "Shared" },
  { src: "/images/spaces/kitchen.webp", alt: "Kitchen and coffee refreshment room", category: "Shared" },
];
