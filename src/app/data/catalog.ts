export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  type: "portrait" | "detail";
  colSpan: number;
  rowSpan: number;
  category: string;
  collection: string;
  weave: string;
  color: string;
};

export type Collection = {
  id: string;
  title: string;
  season: string;
  description: string;
  image: string;
  pieceCount: string;
  tone: string;
};

export type HeritageMilestone = {
  year: string;
  title: string;
  description: string;
};

export type CartItem = {
  id: number;
  title: string;
  price: number;
  image: string;
  weave: string;
  color: string;
  quantity: number;
};

export const products: Product[] = [
  {
    title: "The Kanchipuram Gold",
    price: 1250,
    priceLabel: "$1,250",
    image: "https://images.unsplash.com/photo-1630526720753-aa4e71acf67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzYXJlZSUyMHdlZGRpbmclMjBwb3J0cmFpdCUyMGx1eHVyeXxlbnwxfHx8fDE3Nzg3NjM4ODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Authentic Saree Collections",
    type: "portrait",
    colSpan: 2,
    rowSpan: 2,
    collection: "Heritage Edit",
    weave: "Kanchipuram",
    color: "Antique Gold",
  },
  {
    title: "Zari Detail",
    price: 480,
    priceLabel: "$480",
    image: "https://images.unsplash.com/photo-1618437542145-38e9015cf8f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwZmFicmljJTIwZ29sZCUyMHRleHR1cmUlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc3ODc2Mzg5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Running Material",
    type: "detail",
    colSpan: 1,
    rowSpan: 1,
    collection: "Studio Details",
    weave: "Zari",
    color: "Gold",
  },
  {
    title: "Silk Texture",
    price: 520,
    priceLabel: "$520",
    image: "https://images.unsplash.com/photo-1616756141603-6d37d5cde2a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzYXJlZSUyMHNpbGslMjBkZXRhaWwlMjBmYWJyaWN8ZW58MXx8fHwxNzc4NzYzODg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Unstitched",
    type: "detail",
    colSpan: 1,
    rowSpan: 1,
    collection: "Texture Studies",
    weave: "Mulberry Silk",
    color: "Ivory",
  },
  {
    title: "The Midnight Drape",
    price: 980,
    priceLabel: "$980",
    image: "https://images.unsplash.com/photo-1749317776479-152916e4c158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXJlZSUyMGRyYXBlJTIwYmVhdXRpZnVsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc4NzYzODk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Ready to Wear Sets",
    type: "portrait",
    colSpan: 1,
    rowSpan: 2,
    collection: "Evening Atelier",
    weave: "Banarasi",
    color: "Midnight Indigo",
  },
  {
    title: "Crimson Heritage",
    price: 1450,
    priceLabel: "$1,450",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBlbGVnYW50JTIwdHJhZGl0aW9uYWwlMjBjbG90aGluZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3ODc2Mzg5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Authentic Saree Collections",
    type: "portrait",
    colSpan: 1,
    rowSpan: 2,
    collection: "Bridal Heirlooms",
    weave: "Kanchipuram",
    color: "Crimson",
  },
  {
    title: "Bridal Adornments",
    price: 390,
    priceLabel: "$390",
    image: "https://images.unsplash.com/flagged/photo-1570055349452-29232699cc63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzYXJlZSUyMGpld2VscnklMjBjbG9zZSUyMHVwJTIwZGV0YWlsfGVufDF8fHx8MTc3ODc2NDA5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Kids Wear",
    type: "detail",
    colSpan: 1,
    rowSpan: 1,
    collection: "Adornment Series",
    weave: "Silk Organza",
    color: "Pearl",
  },
  {
    title: "Woven Motifs",
    price: 420,
    priceLabel: "$420",
    image: "https://images.unsplash.com/photo-1762764214015-d5c22646465b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0cmFkaXRpb25hbCUyMHRleHRpbGUlMjBwYXR0ZXJufGVufDF8fHx8MTc3ODc2NDA5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Chettinad Baskets",
    type: "detail",
    colSpan: 1,
    rowSpan: 1,
    collection: "Motif Archive",
    weave: "Jamdani",
    color: "Saffron",
  },
  {
    title: "Temple Loom",
    price: 1180,
    priceLabel: "$1,180",
    image: "https://images.unsplash.com/photo-1712256793320-40a872c1d1c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzYXJlZSUyMGN1bHR1cmFsJTIwd2VhdiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3ODc2NDA5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Jaipur Bags",
    type: "portrait",
    colSpan: 1,
    rowSpan: 2,
    collection: "Temple Looms",
    weave: "Kora Silk",
    color: "Warm Sand",
  },
  {
    title: "Monsoon Dusk",
    price: 860,
    priceLabel: "$860",
    image: "https://images.unsplash.com/photo-1615318625889-5c0d99e7a6b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWR5JTIwc2FyZWUlMjBwb3J0cmFpdCUyMGluZGlhbiUyMGV2ZW5pbmd8ZW58MXx8fHwxNzc4NzYzODk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Ready to Wear Sets",
    type: "portrait",
    colSpan: 1,
    rowSpan: 2,
    collection: "Evening Atelier",
    weave: "Chanderi",
    color: "Slate Blue",
  },
];

export const collections: Collection[] = [
  {
    id: "heritage-edit",
    title: "Heritage Edit",
    season: "Spring / Summer 2026",
    description: "Signature silks curated from the ateliers of Kanchipuram and Varanasi, refined for modern ceremonial dressing.",
    image: "https://images.unsplash.com/photo-1630526720753-aa4e71acf67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzYXJlZSUyMHdlZGRpbmclMjBwb3J0cmFpdCUyMGx1eHVyeXxlbnwxfHx8fDE3Nzg3NjM4ODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    pieceCount: "18 pieces",
    tone: "Gold and onyx",
  },
  {
    id: "bridal-heirlooms",
    title: "Bridal Heirlooms",
    season: "Atelier Capsule",
    description: "Handwoven saris with heirloom-grade zari and sculptural pallus, created for once-in-a-lifetime ceremonies.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBlbGVnYW50JTIwdHJhZGl0aW9uYWwlMjBjbG90aGluZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3ODc2Mzg5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    pieceCount: "12 pieces",
    tone: "Crimson and antique gold",
  },
  {
    id: "evening-atelier",
    title: "Evening Atelier",
    season: "After Dark",
    description: "Dramatic drapes with luminous borders, designed for moonlit receptions and gallery nights.",
    image: "https://images.unsplash.com/photo-1749317776479-152916e4c158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXJlZSUyMGRyYXBlJTIwYmVhdXRpZnVsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc4NzYzODk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    pieceCount: "14 pieces",
    tone: "Midnight and steel",
  },
  {
    id: "texture-studies",
    title: "Texture Studies",
    season: "Studio Series",
    description: "A study of surfaces and light, exploring the interplay between silk organza, jamdani, and kora.",
    image: "https://images.unsplash.com/photo-1616756141603-6d37d5cde2a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzYXJlZSUyMHNpbGslMjBkZXRhaWwlMjBmYWJyaWN8ZW58MXx8fHwxNzc4NzYzODg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    pieceCount: "9 pieces",
    tone: "Ivory and soft gold",
  },
];

export const heritageMilestones: HeritageMilestone[] = [
  {
    year: "1680",
    title: "Temple Loom Origins",
    description: "Kanchipuram weavers refined the temple loom technique, producing high-twist silk with architectural borders.",
  },
  {
    year: "1785",
    title: "Zari Guilds Established",
    description: "Gold and silver zari guilds formalized dyeing rituals and set the standard for ceremonial textiles.",
  },
  {
    year: "1912",
    title: "Revival of Jamdani",
    description: "Master artisans revived the jamdani motif language, blending botanical forms with geometric symmetry.",
  },
  {
    year: "2026",
    title: "Modern Atelier",
    description: "VAYAM commissions contemporary silhouettes while honoring the loom, the artisan, and the lineage.",
  },
];

export const heritagePillars = [
  {
    title: "Handloom Integrity",
    description: "Every sari is woven on traditional pit looms using multi-day processes for durability and depth.",
  },
  {
    title: "Artisan Partnership",
    description: "We collaborate directly with family-run weaving houses, preserving skill and ensuring fair wages.",
  },
  {
    title: "Ritual Craft",
    description: "Designs are guided by cultural symbolism and ceremonial intention, not trend cycles.",
  },
];

export const shopFilters = {
  categories: [
    "Running Material",
    "Authentic Saree Collections",
    "Ready to Wear Sets",
    "Chettinad Baskets",
    "Jaipur Bags",
    "Kids Wear",
    "Unstitched",
  ],
  weaves: [
    "Kanchipuram",
    "Banarasi",
    "Jamdani",
    "Chanderi",
    "Silk Organza",
    "Mulberry Silk",
    "Kora Silk",
    "Zari",
  ],
  colors: [
    "Antique Gold",
    "Gold",
    "Crimson",
    "Midnight Indigo",
    "Ivory",
    "Saffron",
    "Pearl",
    "Warm Sand",
    "Slate Blue",
  ],
};

export const cartSeedItems: CartItem[] = [
  {
    id: 1,
    title: "The Kanchipuram Gold",
    price: 1250,
    image: "https://images.unsplash.com/photo-1630526720753-aa4e71acf67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzYXJlZSUyMHdlZGRpbmclMjBwb3J0cmFpdCUyMGx1eHVyeXxlbnwxfHx8fDE3Nzg3NjM4ODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    weave: "Kanchipuram",
    color: "Antique Gold",
    quantity: 1,
  },
  {
    id: 4,
    title: "The Midnight Drape",
    price: 980,
    image: "https://images.unsplash.com/photo-1749317776479-152916e4c158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXJlZSUyMGRyYXBlJTIwYmVhdXRpZnVsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc4NzYzODk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    weave: "Banarasi",
    color: "Midnight Indigo",
    quantity: 1,
  },
];

export const profileOverview = {
  name: "Anaya Sharma",
  tier: "Atelier Member",
  memberSince: "2022",
  points: 1840,
  email: "anaya@vayam.com",
};

export const profileAppointments = [
  {
    id: "virtual-styling",
    label: "Virtual Styling",
    date: "June 04, 2026",
    time: "4:00 PM",
    action: "Reschedule",
  },
  {
    id: "atelier-fitting",
    label: "Atelier Fitting",
    date: "June 18, 2026",
    time: "11:30 AM",
    action: "View Details",
  },
];

export const profileOrders = [
  {
    id: "VY-1048",
    status: "In transit",
    date: "May 02, 2026",
    total: 1450,
  },
  {
    id: "VY-1032",
    status: "Delivered",
    date: "March 21, 2026",
    total: 980,
  },
];

export const featuredProducts = products.slice(0, 7);

export const savedItems = products.slice(2, 6);
