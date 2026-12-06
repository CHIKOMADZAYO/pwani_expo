export type DestinationName = 'Diani' | 'Watamu' | 'Kilifi' | 'Mombasa' | 'Lamu';
export type BoatCategory = 'Dhow' | 'Motorboat' | 'Glass-Bottom' | 'Fishing';
export type ExperienceCategory = 'Sunset Cruise' | 'Snorkelling' | 'Private Trip' | 'Fishing';
export type DurationCategory = 'half' | 'full';

export interface BoatReview {
  id: string;
  author: string;
  rating: string;
  comment: string;
}

export interface DepartureSlot {
  value: string;
  label: string;
}

export interface BoatListing {
  id: string;
  title: string;
  cardTitle: string;
  badgeLabel: string;
  destination: DestinationName;
  locationDisplay: string;
  durationDisplay: string;
  durationDetail: string;
  durationCategory: DurationCategory;
  boatType: BoatCategory;
  boatSpecType: string;
  experienceType: ExperienceCategory;
  experienceCardLabel: string;
  price: number;
  maxCapacity: number;
  rating: number;
  reviewCount: number;
  departurePier: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  image: string;
  gallery: {
    url: string;
    alt: string;
  }[];
  description: string;
  includedServices: string[];
  excludedItems: string[];
  safetyNote: string;
  operator: {
    name: string;
    rating: number;
    boatsCount: number;
  };
  departureSlots: DepartureSlot[];
  reviews: BoatReview[];
}

export interface CoastalGuide {
  id: string;
  name: string;
  destination: DestinationName;
  specialty: string;
  languages: string;
  ratePerDay: number;
  rating: number;
  tripsCompleted: number;
  image: string;
}

const IMG_SUNSET_DHOW = '/src/assets/images/boat_sunset_dhow_1796504774109.jpg';
const IMG_PRIVATE_CHARTER = '/src/assets/images/boat_private_charter_1796504774378.jpg';
const IMG_WASINI_SNORKEL = '/src/assets/images/boat_wasini_snorkel_1796504774747.jpg';
const IMG_DEEP_SEA_FISHING = '/src/assets/images/boat_deep_sea_fishing_1796504775337.jpg';
const IMG_MOMBASA_GLASS = '/src/assets/images/boat_mombasa_glass_1796504775665.jpg';
const IMG_LAMU_DHOW = '/src/assets/images/boat_lamu_dhow_1796504775601.jpg';

export const HERO_BACKDROP_IMAGE = IMG_SUNSET_DHOW;

export const INITIAL_BOATS: BoatListing[] = [
  {
    id: 'bahari-breeze-dhow',
    title: 'Bahari Breeze Dhow Sunset Cruise',
    cardTitle: 'Bahari Dhow Sunset Cruise',
    badgeLabel: 'Traditional Dhow',
    destination: 'Diani',
    locationDisplay: 'Diani Beach',
    durationDisplay: '3.5 hrs',
    durationDetail: '3.5 hours',
    durationCategory: 'half',
    boatType: 'Dhow',
    boatSpecType: 'Swahili Dhow',
    experienceType: 'Sunset Cruise',
    experienceCardLabel: 'Sunset Cruise',
    price: 4500,
    maxCapacity: 16,
    rating: 4.9,
    reviewCount: 128,
    departurePier: 'Diani South Pier',
    coordinates: { lat: -4.3297, lng: 39.5662 },
    image: IMG_SUNSET_DHOW,
    gallery: [
      { url: IMG_SUNSET_DHOW, alt: 'Dhow under sail at sunset' },
      { url: IMG_WASINI_SNORKEL, alt: 'Turquoise reef anchorage' },
    ],
    description:
      'Sail along the calm inner reef of Diani Beach aboard a handcrafted teak Swahili dhow. Captain Bakari and crew navigate the late-afternoon trade winds past coral sandbars, with fresh coconut water, Swahili samosas, and uninterrupted sunset views over the Indian Ocean.',
    includedServices: [
      'Licensed captain & 3-person crew',
      'Life jackets for adults & children',
      'Fresh tropical fruit & Swahili bites',
      'Chilled drinking water & madafu',
    ],
    excludedItems: [
      'Hotel transfers (available on request)',
      'Marine park conservation fees',
    ],
    safetyNote: 'VHF marine radio & first-aid kit onboard',
    operator: {
      name: 'Diani Heritage Dhows',
      rating: 4.9,
      boatsCount: 3,
    },
    departureSlots: [
      { value: '16:00', label: '16:00 — Sunset Sail (3.5 hrs)' },
      { value: '09:30', label: '09:30 — Morning Reef Sail (3.5 hrs)' },
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Wanjiku M.',
        rating: '5.0 ★',
        comment: 'Calm sailing, attentive crew, and unforgettable sunset views off Diani.',
      },
      {
        id: 'rev-2',
        author: 'Marcus T.',
        rating: '4.9 ★',
        comment: 'Everything matched the listing—punctual boarding and fresh Swahili snacks.',
      },
    ],
  },
  {
    id: 'watamu-private-charter',
    title: 'Watamu Blue Lagoon Private Charter',
    cardTitle: 'Watamu Private Charter',
    badgeLabel: 'Private Motorboat',
    destination: 'Watamu',
    locationDisplay: 'Watamu',
    durationDisplay: '4 hrs',
    durationDetail: '4 hours',
    durationCategory: 'half',
    boatType: 'Motorboat',
    boatSpecType: 'Twin-Engine Cruiser',
    experienceType: 'Private Trip',
    experienceCardLabel: 'Private Trip',
    price: 18500,
    maxCapacity: 8,
    rating: 4.9,
    reviewCount: 94,
    departurePier: 'Turtle Bay Jetty',
    coordinates: { lat: -3.3812, lng: 39.9924 },
    image: IMG_PRIVATE_CHARTER,
    gallery: [
      { url: IMG_PRIVATE_CHARTER, alt: 'Watamu Blue Lagoon Private Charter anchored in turquoise water' },
      { url: IMG_WASINI_SNORKEL, alt: 'Coral sandbar snorkel stop near Watamu' },
    ],
    description:
      'Cruise privately across Watamu Marine National Park and anchor off shimmering white sandbars at low tide. Includes shaded sundeck seating, custom reef snorkel stops, and chilled refreshments curated for families or small groups.',
    includedServices: [
      'Private skipper & marine naturalist guide',
      'Sanitized snorkel masks, fins & life vests',
      'Fresh pineapple, mango & chilled drinks',
      'Shaded canopy & dry storage locker',
    ],
    excludedItems: [
      'KWS Marine Park entry tickets',
      'Beachfront restaurant lunch',
    ],
    safetyNote: 'Twin outboards, GPS chartplotter & safety flares onboard',
    operator: {
      name: 'Watamu Blue Lagoon Charters',
      rating: 4.9,
      boatsCount: 4,
    },
    departureSlots: [
      { value: '09:00', label: '09:00 — Morning Lagoon Charter (4 hrs)' },
      { value: '14:00', label: '14:00 — Afternoon Sandbar Cruise (4 hrs)' },
    ],
    reviews: [
      {
        id: 'rev-3',
        author: 'Amina K.',
        rating: '5.0 ★',
        comment: 'Spotless boat and Captain Juma knew the quietest sandbar spots away from crowds.',
      },
      {
        id: 'rev-4',
        author: 'David R.',
        rating: '4.8 ★',
        comment: 'Saw green sea turtles within ten minutes of anchoring. Worth every shilling.',
      },
    ],
  },
  {
    id: 'wasini-kisite-reef',
    title: 'Wasini & Kisite Reef Snorkelling Boat',
    cardTitle: 'Wasini & Kisite Reef Boat',
    badgeLabel: 'Excursion Dhow',
    destination: 'Diani',
    locationDisplay: 'Diani / Wasini',
    durationDisplay: 'Full day',
    durationDetail: '7 hours',
    durationCategory: 'full',
    boatType: 'Dhow',
    boatSpecType: 'Excursion Dhow',
    experienceType: 'Snorkelling',
    experienceCardLabel: 'Snorkelling',
    price: 6800,
    maxCapacity: 20,
    rating: 4.8,
    reviewCount: 215,
    departurePier: 'Shimoni Jetty',
    coordinates: { lat: -4.6475, lng: 39.3811 },
    image: IMG_WASINI_SNORKEL,
    gallery: [
      { url: IMG_WASINI_SNORKEL, alt: 'Wasini Island Snorkelling Dhow over coral reef' },
      { url: IMG_SUNSET_DHOW, alt: 'Traditional wooden dhow sailing back from Kisite' },
    ],
    description:
      'Spend a full day exploring the protected coral gardens of Kisite-Mpunguti Marine Park. Spot pods of spinner dolphins along the channel, snorkel vibrant shallow reefs with a certified guide, and enjoy a coastal Swahili seafood lunch on Wasini Island.',
    includedServices: [
      'Experienced captain & certified snorkel guide',
      'Full snorkel gear & flotation rings',
      'Swahili coconut crab & fish lunch on Wasini',
      'Bottled water & spiced coastal tea',
    ],
    excludedItems: [
      'Kisite Marine Park conservation fee',
      'Optional Diani hotel shuttle',
    ],
    safetyNote: 'Coastguard certified hull, VHF radio & oxygen kit onboard',
    operator: {
      name: 'Shimoni Coral Sailings',
      rating: 4.8,
      boatsCount: 5,
    },
    departureSlots: [
      { value: '08:30', label: '08:30 — Full-Day Kisite Expedition (7 hrs)' },
    ],
    reviews: [
      {
        id: 'rev-5',
        author: 'Nadia O.',
        rating: '4.9 ★',
        comment: 'Dolphins swam right alongside our dhow and the coral visibility was crystal clear.',
      },
      {
        id: 'rev-6',
        author: 'Peter L.',
        rating: '4.8 ★',
        comment: 'Very organized day trip from Shimoni with generous food on Wasini Island.',
      },
    ],
  },
  {
    id: 'kilifi-deep-sea-fishing',
    title: 'Kilifi Deep Sea Fishing Charter',
    cardTitle: 'Kilifi Deep Sea Fishing Charter',
    badgeLabel: 'Sport Fishing',
    destination: 'Kilifi',
    locationDisplay: 'Kilifi',
    durationDisplay: '6 hrs',
    durationDetail: '6 hours',
    durationCategory: 'full',
    boatType: 'Fishing',
    boatSpecType: '34ft Sport Fisher',
    experienceType: 'Fishing',
    experienceCardLabel: 'Fishing',
    price: 24000,
    maxCapacity: 6,
    rating: 4.8,
    reviewCount: 67,
    departurePier: 'Kilifi Boatyard Marina',
    coordinates: { lat: -3.6352, lng: 39.8495 },
    image: IMG_DEEP_SEA_FISHING,
    gallery: [
      { url: IMG_DEEP_SEA_FISHING, alt: 'Kilifi Deep Sea Sport Fisher with outriggers' },
      { url: IMG_PRIVATE_CHARTER, alt: 'Offshore coastal vessel deck setup' },
    ],
    description:
      'Head beyond the Kilifi Creek shelf into deep Indian Ocean pelagic waters aboard a fully rigged 34ft twin-diesel sport fisher. Equipped with Penn & Shimano trolling tackle, fighting chair, and live bait wells for sailfish, wahoo, dorado, and yellowfin tuna.',
    includedServices: [
      'Tournament captain & experienced deckhand',
      'All heavy & light trolling rods, lures & bait',
      'Ice boxes, mineral water & packed breakfast',
      'Tag-and-release billfish support',
    ],
    excludedItems: [
      'Kenya Maritime sport fishing permit',
      'Gratuity for deck crew',
    ],
    safetyNote: 'EPIRB beacon, radar, life raft & VHF marine radio',
    operator: {
      name: 'Kilifi Creek Sportfishing',
      rating: 4.8,
      boatsCount: 2,
    },
    departureSlots: [
      { value: '06:30', label: '06:30 — Early Pelagic Trolling (6 hrs)' },
      { value: '12:30', label: '12:30 — Afternoon Offshore Run (6 hrs)' },
    ],
    reviews: [
      {
        id: 'rev-7',
        author: 'Soren B.',
        rating: '4.9 ★',
        comment: 'Landed two dorado and tagged a sailfish within two hours outside Kilifi Creek.',
      },
      {
        id: 'rev-8',
        author: 'Kariuki N.',
        rating: '4.7 ★',
        comment: 'Professional gear, clean cabin, and a skipper who knows every current line.',
      },
    ],
  },
  {
    id: 'mombasa-glass-bottom',
    title: 'Mombasa Marine Park Glass-Bottom Boat',
    cardTitle: 'Mombasa Glass-Bottom Boat',
    badgeLabel: 'Glass-Bottom',
    destination: 'Mombasa',
    locationDisplay: 'Mombasa',
    durationDisplay: '2.5 hrs',
    durationDetail: '2.5 hours',
    durationCategory: 'half',
    boatType: 'Glass-Bottom',
    boatSpecType: 'Glass-Hull Cruiser',
    experienceType: 'Snorkelling',
    experienceCardLabel: 'Coral Viewing',
    price: 3800,
    maxCapacity: 12,
    rating: 4.7,
    reviewCount: 82,
    departurePier: 'Jomo Kenyatta Public Beach',
    coordinates: { lat: -4.0174, lng: 39.7289 },
    image: IMG_MOMBASA_GLASS,
    gallery: [
      { url: IMG_MOMBASA_GLASS, alt: 'Mombasa Marine Park Glass-Bottom Boat over coral reef' },
      { url: IMG_WASINI_SNORKEL, alt: 'Clear reef fish viewing area' },
    ],
    description:
      'Ideal for families, kids, and non-swimmers wanting a close-up look at Mombasa Marine National Park. View vibrant brain corals, starfish, and butterflyfish directly through the reinforced hull window, with an optional guided shallow swim stop.',
    includedServices: [
      'Licensed marine guide & boat captain',
      'Shaded bench seating & glass viewing deck',
      'Optional masks & life jackets for swimmers',
      'Chilled bottled water onboard',
    ],
    excludedItems: [
      'Mombasa Marine Park gate fee',
      'Beach parking or transfers',
    ],
    safetyNote: 'Life jackets for all ages & first-aid kit onboard',
    operator: {
      name: 'Nyali Reef Explorers',
      rating: 4.7,
      boatsCount: 4,
    },
    departureSlots: [
      { value: '10:00', label: '10:00 — Low-Tide Reef Viewing (2.5 hrs)' },
      { value: '13:30', label: '13:30 — Afternoon Coral Cruise (2.5 hrs)' },
    ],
    reviews: [
      {
        id: 'rev-9',
        author: 'Beatrice W.',
        rating: '4.8 ★',
        comment: 'Our children loved watching parrotfish right under the boat without getting wet.',
      },
      {
        id: 'rev-10',
        author: 'Liam H.',
        rating: '4.6 ★',
        comment: 'Easy boarding from Nyali and very friendly guide explaining the coral species.',
      },
    ],
  },
  {
    id: 'lamu-shela-dhow',
    title: 'Shela Channel Traditional Dhow Sail',
    cardTitle: 'Shela Channel Traditional Dhow Sail',
    badgeLabel: 'Traditional Dhow',
    destination: 'Lamu',
    locationDisplay: 'Lamu',
    durationDisplay: '3 hrs',
    durationDetail: '3 hours',
    durationCategory: 'half',
    boatType: 'Dhow',
    boatSpecType: 'Handcrafted Jahazi Dhow',
    experienceType: 'Sunset Cruise',
    experienceCardLabel: 'Sunset Cruise',
    price: 5200,
    maxCapacity: 10,
    rating: 5.0,
    reviewCount: 54,
    departurePier: 'Shela Village Waterfront',
    coordinates: { lat: -2.2952, lng: 40.9136 },
    image: IMG_LAMU_DHOW,
    gallery: [
      { url: IMG_LAMU_DHOW, alt: 'Lamu Shela Channel Dhow Sail past stone town' },
      { url: IMG_SUNSET_DHOW, alt: 'Lateen sail silhouetted at golden hour' },
    ],
    description:
      'Glide silently under pure wind power through the historic Shela Channel between Lamu Island and Manda Island. Relax on hand-woven coastal cushions with cardamom Swahili kahawa, fresh mango slices, and sunset views over the sand dunes.',
    includedServices: [
      'Master Swahili dhow captain & 2 crew',
      'Cushioned deck lounging & shade awning',
      'Spiced Swahili coffee, snacks & fresh fruit',
      'Life vests & dry bag for cameras',
    ],
    excludedItems: [
      'Lamu Old Town walking tour add-on',
      'Private mangrove dinner arrangement',
    ],
    safetyNote: 'Traditional seasoned mangrove timber hull & safety gear',
    operator: {
      name: 'Lamu Jahazi Guild',
      rating: 5.0,
      boatsCount: 3,
    },
    departureSlots: [
      { value: '16:15', label: '16:15 — Shela Golden Hour Sail (3 hrs)' },
      { value: '10:00', label: '10:00 — Manda Channel Breeze (3 hrs)' },
    ],
    reviews: [
      {
        id: 'rev-11',
        author: 'Fatima Z.',
        rating: '5.0 ★',
        comment: 'Pure serenity—no engine noise at all, just wind in the lateen sail and Lamu dunes.',
      },
      {
        id: 'rev-12',
        author: 'Thomas K.',
        rating: '5.0 ★',
        comment: 'The best three hours of our coastal trip. Captain Omar was a wonderful host.',
      },
    ],
  },
];

export const EXTRA_BOATS: BoatListing[] = [
  {
    id: 'kisite-dolphin-speed',
    title: 'Kisite Dolphin & Sandbank Speedboat',
    cardTitle: 'Kisite Dolphin & Sandbank Boat',
    badgeLabel: 'Private Motorboat',
    destination: 'Diani',
    locationDisplay: 'Diani Beach',
    durationDisplay: 'Full day',
    durationDetail: '6.5 hours',
    durationCategory: 'full',
    boatType: 'Motorboat',
    boatSpecType: '28ft Reef Cruiser',
    experienceType: 'Snorkelling',
    experienceCardLabel: 'Snorkelling',
    price: 8500,
    maxCapacity: 14,
    rating: 4.9,
    reviewCount: 73,
    departurePier: 'Galu Beach Boat Ramp',
    coordinates: { lat: -4.3546, lng: 39.5553 },
    image: IMG_PRIVATE_CHARTER,
    gallery: [
      { url: IMG_PRIVATE_CHARTER, alt: 'Reef cruiser anchored off sandbank' },
      { url: IMG_WASINI_SNORKEL, alt: 'Shallow coral garden snorkelling spot' },
    ],
    description:
      'Fast direct transfer from Galu Beach straight to Kisite Marine Park sandbanks, giving you extra snorkelling time at the outer reef drop-off before midday crowds arrive.',
    includedServices: [
      'Licensed captain & reef spotter',
      'Snorkel gear, fins & wet bags',
      'Grilled reef fish lunch & tropical fruits',
      'Cooler box with water and sodas',
    ],
    excludedItems: [
      'Marine park entry fees',
      'Diani resort pickup',
    ],
    safetyNote: 'Dual engines, GPS & first-aid kit onboard',
    operator: {
      name: 'Galu Ocean Adventures',
      rating: 4.9,
      boatsCount: 2,
    },
    departureSlots: [
      { value: '08:00', label: '08:00 — Full-Day Reef Run (6.5 hrs)' },
    ],
    reviews: [
      {
        id: 'rev-13',
        author: 'Claire D.',
        rating: '4.9 ★',
        comment: 'Quick ride out to Kisite and plenty of time swimming around the sandbank.',
      },
      {
        id: 'rev-14',
        author: 'James O.',
        rating: '4.9 ★',
        comment: 'Clean boat, great lunch, and very attentive crew.',
      },
    ],
  },
  {
    id: 'watamu-mida-creek-dhow',
    title: 'Mida Creek Mangrove Sunset Dhow',
    cardTitle: 'Mida Creek Sunset Dhow',
    badgeLabel: 'Traditional Dhow',
    destination: 'Watamu',
    locationDisplay: 'Watamu',
    durationDisplay: '3 hrs',
    durationDetail: '3 hours',
    durationCategory: 'half',
    boatType: 'Dhow',
    boatSpecType: 'Creek Sailing Dhow',
    experienceType: 'Sunset Cruise',
    experienceCardLabel: 'Sunset Cruise',
    price: 4200,
    maxCapacity: 12,
    rating: 4.8,
    reviewCount: 41,
    departurePier: 'Mida Creek Jetty',
    coordinates: { lat: -3.3469, lng: 39.9722 },
    image: IMG_LAMU_DHOW,
    gallery: [
      { url: IMG_LAMU_DHOW, alt: 'Traditional dhow cruising calm creek channel' },
      { url: IMG_SUNSET_DHOW, alt: 'Sunset glow over tidal creek waters' },
    ],
    description:
      'Drift gently along the sheltered mangrove channels of Mida Creek as crab plovers and kingfishers return for dusk. Ideal calm-water sunset sail for couples and photographers.',
    includedServices: [
      'Local creek captain & nature guide',
      'Swahili bites & spiced hibiscus juice',
      'Binoculars for coastal birdwatching',
      'Life jackets for all passengers',
    ],
    excludedItems: [
      'Creek boardwalk entrance fee',
      'Evening restaurant drop-off',
    ],
    safetyNote: 'Calm sheltered creek waters & safety vests onboard',
    operator: {
      name: 'Mida Community Dhows',
      rating: 4.8,
      boatsCount: 3,
    },
    departureSlots: [
      { value: '16:30', label: '16:30 — Mangrove Sunset Sail (3 hrs)' },
    ],
    reviews: [
      {
        id: 'rev-15',
        author: 'Hannah S.',
        rating: '4.8 ★',
        comment: 'Mirror-calm water in the mangroves and incredible sunset colors.',
      },
      {
        id: 'rev-16',
        author: 'Musa A.',
        rating: '4.8 ★',
        comment: 'Peaceful trip and knowledgeable bird guide.',
      },
    ],
  },
  {
    id: 'malindi-offshore-charter',
    title: 'Malindi North Reef Billfish Charter',
    cardTitle: 'Malindi Offshore Billfish Charter',
    badgeLabel: 'Sport Fishing',
    destination: 'Kilifi',
    locationDisplay: 'Kilifi / North Coast',
    durationDisplay: 'Full day',
    durationDetail: '8 hours',
    durationCategory: 'full',
    boatType: 'Fishing',
    boatSpecType: '38ft Offshore Fisher',
    experienceType: 'Fishing',
    experienceCardLabel: 'Fishing',
    price: 27500,
    maxCapacity: 6,
    rating: 4.9,
    reviewCount: 38,
    departurePier: 'Kilifi North Pier',
    coordinates: { lat: -3.6285, lng: 39.8588 },
    image: IMG_DEEP_SEA_FISHING,
    gallery: [
      { url: IMG_DEEP_SEA_FISHING, alt: 'Offshore fishing charter running north coast currents' },
      { url: IMG_MOMBASA_GLASS, alt: 'Coastal reef return passage' },
    ],
    description:
      'Full-day offshore expedition targeting North Coast marlin, sailfish, and giant trevally across the famous Watamu–Malindi banks.',
    includedServices: [
      'Experienced offshore skipper & 2 mates',
      'Shimano Tiagra tackle & live bait rig',
      'Hot lunch, snacks & cold beverages',
      'Catch-and-release conservation certification',
    ],
    excludedItems: [
      'Offshore fishing license',
      'Crew tips',
    ],
    safetyNote: 'Life raft, satellite tracker & dual VHF radios',
    operator: {
      name: 'North Coast Anglers',
      rating: 4.9,
      boatsCount: 2,
    },
    departureSlots: [
      { value: '06:00', label: '06:00 — Full-Day Offshore Run (8 hrs)' },
    ],
    reviews: [
      {
        id: 'rev-17',
        author: 'George P.',
        rating: '5.0 ★',
        comment: 'Top-notch crew and well-maintained diesels. Hooked a striped marlin before noon.',
      },
      {
        id: 'rev-18',
        author: 'Eric M.',
        rating: '4.8 ★',
        comment: 'Seamless charter from start to finish.',
      },
    ],
  },
];

export const COASTAL_GUIDES: CoastalGuide[] = [
  {
    id: 'guide-1',
    name: 'Salim Bakari',
    destination: 'Diani',
    specialty: 'Kisite Marine Ecology & Reef Snorkelling',
    languages: 'English, Swahili, German',
    ratePerDay: 4500,
    rating: 4.9,
    tripsCompleted: 310,
    image: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32' fill='none'%3E%3Ccircle cx='16' cy='16' r='16' fill='%231D4ED8'/%3E%3Ccircle cx='16' cy='10' r='5' fill='%23FDE047'/%3E%3Cpath d='M10 16 Q16 24 22 16' stroke='%231D4ED8' stroke-width='3' stroke-linecap='round'/%3E%3Ccircle cx='16' cy='22' r='2' fill='%23FFFFFF'/%3E%3C/svg%3E`,
  },
  {
    id: 'guide-2',
    name: 'Fatuma Ali',
    destination: 'Mombasa',
    specialty: 'Fort Jesus, Old Town Heritage & Marine Park',
    languages: 'English, Swahili, Arabic',
    ratePerDay: 4000,
    rating: 4.9,
    tripsCompleted: 265,
    image: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32' fill='none'%3E%3Ccircle cx='16' cy='16' r='16' fill='%2322C55E'/%3E%3Cellipse cx='16' cy='10' rx='5' ry='4.5' fill='%23FCD34D'/%3E%3Cpath d='M11 16 Q16 25 21 16' stroke='%2322C55E' stroke-width='3' stroke-linecap='round'/%3E%3Cpath d='M12 10 Q16 8 20 10' stroke='%2322C55E' stroke-width='2' fill='none'/%3E%3C/svg%3E`,
  },
  {
    id: 'guide-3',
    name: 'Grace Mwende',
    destination: 'Watamu',
    specialty: 'Mida Creek Birdlife & Sea Turtle Conservation',
    languages: 'English, Swahili, French',
    ratePerDay: 4200,
    rating: 4.8,
    tripsCompleted: 184,
    image: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32' fill='none'%3E%3Ccircle cx='16' cy='16' r='16' fill='%23EAB308'/%3E%3Ccircle cx='16' cy='10' r='4.5' fill='%23FFFFFF'/%3E%3Cpath d='M11 16 Q16 24 21 16' stroke='%23EAB308' stroke-width='3' stroke-linecap='round'/%3E%3Cpath d='M13 9 Q16 11 19 9' stroke='%23EAB308' stroke-width='2' fill='none'/%3E%3C/svg%3E`,
  },
  {
    id: 'guide-4',
    name: 'Hassan Omar',
    destination: 'Lamu',
    specialty: 'Lamu UNESCO Stone Town & Takwa Ruins by Dhow',
    languages: 'English, Swahili, Italian',
    ratePerDay: 5000,
    rating: 5.0,
    tripsCompleted: 412,
    image: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32' fill='none'%3E%3Ccircle cx='16' cy='16' r='16' fill='%23DC2626'/%3E%3Ccircle cx='16' cy='10' r='5' fill='%23FDE047'/%3E%3Cpath d='M10 16 Q16 24 22 16' stroke='%23DC2626' stroke-width='3' stroke-linecap='round'/%3E%3Cpath d='M12 10 Q16 8 20 10' stroke='%23DC2626' stroke-width='2' fill='none'/%3E%3C/svg%3E`,
  },
];
