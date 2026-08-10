export type Difficulty = "Easy" | "Moderate" | "Challenging" | "Strenuous";

export type Trek = {
  id: string;
  slug: string;
  name: string;
  region: string;
  country: string;
  durationDays: number;
  distanceKm: number;
  elevationM: number;
  difficulty: Difficulty;
  pricePerPerson: number;
  currency: string;
  maxGroupSize: number;
  image: string;
  gallery: string[];
  summary: string;
  description: string;
  highlights: string[];
  includes: string[];
  nextDepartures: string[];
};

export const treks: Trek[] = [
  {
    id: "1",
    slug: "annapurna-base-camp",
    name: "Annapurna Base Camp",
    region: "Annapurna",
    country: "Nepal",
    durationDays: 11,
    distanceKm: 110,
    elevationM: 4130,
    difficulty: "Moderate",
    pricePerPerson: 1290,
    currency: "USD",
    maxGroupSize: 12,
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    ],
    summary:
      "Walk through rhododendron forests into a glacial amphitheatre ringed by 7,000m peaks.",
    description:
      "The Annapurna Base Camp trek is a classic Himalayan journey that climbs from subtropical valleys into high alpine terrain. Expect tea-house nights, prayer-flag ridgelines, and sunrise light on Annapurna I, Machhapuchhre, and Hiunchuli. Guided groups move at a steady pace with acclimatization built in.",
    highlights: [
      "Sunrise from Annapurna Sanctuary",
      "Gurung villages and local tea houses",
      "Rhododendron forests in spring",
      "Views of Machhapuchhre (Fishtail)",
    ],
    includes: [
      "Licensed guide and porter support",
      "Tea-house lodging and breakfasts",
      "TIMS and Annapurna Conservation permits",
      "Airport transfers in Pokhara",
    ],
    nextDepartures: ["2026-09-12", "2026-10-03", "2026-10-24", "2026-11-14"],
  },
  {
    id: "2",
    slug: "everest-view-trail",
    name: "Everest View Trail",
    region: "Khumbu",
    country: "Nepal",
    durationDays: 8,
    distanceKm: 72,
    elevationM: 3880,
    difficulty: "Moderate",
    pricePerPerson: 1490,
    currency: "USD",
    maxGroupSize: 10,
    image:
      "https://images.unsplash.com/photo-1585409677983-0f6c41ca7471?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1200&q=80",
    ],
    summary:
      "A shorter Khumbu circuit with Everest panoramas, Sherpa culture, and high monastery stops.",
    description:
      "Fly into Lukla and ascend through Namche Bazaar toward the Everest View Hotel ridgeline and Tengboche Monastery. Ideal if you want Himalayan immersion without a full Base Camp itinerary. Pace is deliberate, with rest days for altitude.",
    highlights: [
      "Namche Bazaar market morning",
      "Everest, Lhotse, and Ama Dablam views",
      "Tengboche Monastery visit",
      "Sherpa hospitality and cuisine",
    ],
    includes: [
      "Flights Kathmandu–Lukla round trip",
      "Guide, porter, and lodge stays",
      "Sagarmatha National Park permits",
      "Welcome briefing in Kathmandu",
    ],
    nextDepartures: ["2026-09-18", "2026-10-09", "2026-11-06"],
  },
  {
    id: "3",
    slug: "torres-del-paine-w",
    name: "Torres del Paine W Circuit",
    region: "Patagonia",
    country: "Chile",
    durationDays: 5,
    distanceKm: 80,
    elevationM: 850,
    difficulty: "Challenging",
    pricePerPerson: 1890,
    currency: "USD",
    maxGroupSize: 8,
    image:
      "https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
    ],
    summary:
      "Wind-sculpted granite towers, turquoise lakes, and the iconic W route through Patagonia.",
    description:
      "Trek the W Circuit in Torres del Paine National Park with refugio lodging and weather-ready logistics. Days cover French Valley, Grey Glacier overlooks, and the dawn hike to the Base of the Towers. Expect shifting Patagonian weather and big, open skies.",
    highlights: [
      "Sunrise at Base of the Towers",
      "Grey Glacier icefields",
      "French Valley amphitheatre",
      "Refugio dinners after long days",
    ],
    includes: [
      "Park entry and reserved refugios",
      "Local bilingual guide",
      "Transfers from Puerto Natales",
      "Trail lunches on hiking days",
    ],
    nextDepartures: ["2026-11-02", "2026-11-20", "2026-12-08", "2027-01-12"],
  },
  {
    id: "4",
    slug: "dolomites-alta-via",
    name: "Dolomites Alta Via 1",
    region: "Dolomites",
    country: "Italy",
    durationDays: 10,
    distanceKm: 120,
    elevationM: 2750,
    difficulty: "Challenging",
    pricePerPerson: 2150,
    currency: "USD",
    maxGroupSize: 10,
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    ],
    summary:
      "Hut-to-hut along Italy’s legendary Alta Via 1 through pale limestone spires.",
    description:
      "Traverse the northern Dolomites on Alta Via 1 with mountain-hut stays, cable-car assists where useful, and long ridge days above alpine meadows. Cuisine is half the joy—expect polenta, speck, and strong espresso at 2,000m.",
    highlights: [
      "Lagazuoi and Falzarego Pass vistas",
      "Rifugio evenings with local wine",
      "Cinque Torri rock towers",
      "Wildflower meadows in July",
    ],
    includes: [
      "Half-board rifugio reservations",
      "Certified mountain guide",
      "Luggage transfers between stages",
      "Trail maps and briefing notes",
    ],
    nextDepartures: ["2026-07-05", "2026-07-19", "2026-08-02", "2026-08-23"],
  },
  {
    id: "5",
    slug: "inca-trail-to-machu-picchu",
    name: "Inca Trail to Machu Picchu",
    region: "Andes",
    country: "Peru",
    durationDays: 4,
    distanceKm: 42,
    elevationM: 4215,
    difficulty: "Challenging",
    pricePerPerson: 980,
    currency: "USD",
    maxGroupSize: 12,
    image:
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1531219572328-a0171b4448a3?auto=format&fit=crop&w=1200&q=80",
    ],
    summary:
      "Follow ancient stone paths over Dead Woman’s Pass and arrive at Machu Picchu at dawn.",
    description:
      "A permit-controlled classic through cloud forest and Inca ruins. Porters and cooks support camp life while you focus on the climb to Warmiwañusca and the descent through Wiñay Wayna toward the Sun Gate.",
    highlights: [
      "Sun Gate dawn arrival",
      "Dead Woman’s Pass crossing",
      "Wiñay Wayna terraces",
      "Guided Machu Picchu tour",
    ],
    includes: [
      "Inca Trail and Machu Picchu permits",
      "Camping gear, cook team, porters",
      "Train return to Cusco corridor",
      "Pre-trek briefing in Cusco",
    ],
    nextDepartures: ["2026-09-08", "2026-09-22", "2026-10-13", "2026-11-03"],
  },
  {
    id: "6",
    slug: "scottish-highlands-west-highland",
    name: "West Highland Way",
    region: "Highlands",
    country: "Scotland",
    durationDays: 7,
    distanceKm: 154,
    elevationM: 957,
    difficulty: "Moderate",
    pricePerPerson: 1120,
    currency: "USD",
    maxGroupSize: 14,
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    ],
    summary:
      "Loch shores, moorland, and Glencoe drama on Scotland’s most storied long-distance path.",
    description:
      "Walk from Milngavie to Fort William with inn stays, bag transfers, and flexible daily distances. The route threads Loch Lomond, Rannoch Moor, and the approach to Ben Nevis—perfect for walkers who want wild scenery without technical alpine terrain.",
    highlights: [
      "Loch Lomond shoreline paths",
      "Crossing Rannoch Moor",
      "Glencoe mountain drama",
      "Finish beneath Ben Nevis",
    ],
    includes: [
      "Inn and B&B lodging with breakfast",
      "Daily luggage transfers",
      "Detailed route notes and GPS tracks",
      "Emergency support line",
    ],
    nextDepartures: ["2026-05-10", "2026-06-07", "2026-08-16", "2026-09-13"],
  },
];

export function getTrekBySlug(slug: string): Trek | undefined {
  return treks.find((trek) => trek.slug === slug);
}

export function formatPrice(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00`));
}
