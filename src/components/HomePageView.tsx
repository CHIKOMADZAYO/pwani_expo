import { FormEvent, useState } from 'react';
import {
  BoatListing,
  DestinationName,
  INITIAL_BOATS,
} from '../data/boats';
import { BoatImage } from './BoatImage';
import { CoastHeroSection } from './CoastHeroSection';
import { ActiveModalType } from './Navbar';

interface HomePageViewProps {
  favoriteIds: string[];
  onToggleFavorite: (boat: BoatListing) => void;
  onSelectBoat: (boat: BoatListing) => void;
  onSearchExplore: (params: {
    keyword: string;
    destination: 'all' | DestinationName;
    tripDate: string;
  }) => void;
  onSelectDestination: (dest: DestinationName) => void;
  onGoExplore: () => void;
  onGoAbout: () => void;
  onGoContact: () => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

const FEATURED_BOAT_IDS = [
  'bahari-breeze-dhow',
  'wasini-kisite-reef',
  'lamu-shela-dhow',
];

const DESTINATIONS: {
  name: DestinationName;
  image: string;
  boats: number;
  guides: number;
}[] = [
  {
    name: 'Mombasa',
    image: '/src/assets/images/boat_mombasa_glass_1796504775665.jpg',
    boats: 24,
    guides: 18,
  },
  {
    name: 'Diani',
    image: '/src/assets/images/boat_sunset_dhow_1796504774109.jpg',
    boats: 32,
    guides: 14,
  },
  {
    name: 'Watamu',
    image: '/src/assets/images/boat_wasini_snorkel_1796504774747.jpg',
    boats: 19,
    guides: 11,
  },
  {
    name: 'Kilifi',
    image: '/src/assets/images/boat_deep_sea_fishing_1796504775337.jpg',
    boats: 15,
    guides: 9,
  },
  {
    name: 'Lamu',
    image: '/src/assets/images/boat_lamu_dhow_1796504775601.jpg',
    boats: 21,
    guides: 16,
  },
];

const CATEGORY_TILES: {
  title: string;
  subtitle: string;
  image: string;
}[] = [
  {
    title: 'Dhow Cruises',
    subtitle: 'Boat Experience',
    image: '/src/assets/images/boat_sunset_dhow_1796504774109.jpg',
  },
  {
    title: 'Private Boat Trips',
    subtitle: 'Boat Experience',
    image: '/src/assets/images/boat_private_charter_1796504774378.jpg',
  },
  {
    title: 'Snorkelling',
    subtitle: 'Boat Experience',
    image: '/src/assets/images/boat_wasini_snorkel_1796504774747.jpg',
  },
  {
    title: 'Fishing Trips',
    subtitle: 'Boat Experience',
    image: '/src/assets/images/boat_deep_sea_fishing_1796504775337.jpg',
  },
  {
    title: 'Historical Tours',
    subtitle: 'Guided Tour',
    image: '/src/assets/images/boat_mombasa_glass_1796504775665.jpg',
  },
  {
    title: 'Cultural Experiences',
    subtitle: 'Guided Tour',
    image: '/src/assets/images/boat_lamu_dhow_1796504775601.jpg',
  },
  {
    title: 'Food Tours',
    subtitle: 'Guided Tour',
    image: '/src/assets/images/coast_island_lifestyle_1796507383714.jpg',
  },
  {
    title: 'Nature Tours',
    subtitle: 'Guided Tour',
    image: '/src/assets/images/coast_reef_snorkel_1796507383077.jpg',
  },
];

const HOW_IT_WORKS: {
  step: number;
  icon: string;
  title: string;
  description: string;
}[] = [
  {
    step: 1,
    icon: 'travel_explore',
    title: 'Discover an experience',
    description:
      'Search by boat trip or guided tour across Mombasa, Diani, Watamu, Kilifi, and Lamu.',
  },
  {
    step: 2,
    icon: 'directions_boat',
    title: 'Choose your boat or guide',
    description:
      'Compare verified operator profiles, capacity, inclusions, and real traveller reviews.',
  },
  {
    step: 3,
    icon: 'event_available',
    title: 'Submit your booking',
    description:
      'Pick your date, departure time, and group size to send your booking request.',
  },
  {
    step: 4,
    icon: 'verified',
    title: 'Receive confirmation',
    description:
      'Track your request status in real time until your coastal trip is confirmed.',
  },
];

const WHY_BOOK_WITH_US: {
  icon: string;
  title: string;
  description: string;
}[] = [
  {
    icon: 'verified_user',
    title: 'Verified providers',
    description: 'Screened boat captains & licensed guides.',
  },
  {
    icon: 'tsunami',
    title: 'Authentic coastal trips',
    description: 'Curated exclusively for Kenya\u2019s coast.',
  },
  {
    icon: 'bolt',
    title: 'Simple booking',
    description: 'Clear steps with status timeline tracking.',
  },
  {
    icon: 'receipt_long',
    title: 'Transparent pricing',
    description: 'Clear inclusions, capacity, and pricing.',
  },
  {
    icon: 'reviews',
    title: 'Customer reviews',
    description: 'Honest ratings from verified guests.',
  },
];

const TESTIMONIALS: {
  name: string;
  location: string;
  trip: string;
  rating: number;
  quote: string;
}[] = [
  {
    name: 'Wanjiku Mwangi',
    location: 'Nairobi',
    trip: 'Traditional Dhow Sunset Cruise',
    rating: 5,
    quote:
      'Our sunset dhow in Diani was effortless to book. The captain knew the calmest reef channel and the Swahili snacks were fresh.',
  },
  {
    name: 'Daniel Kiprop',
    location: 'Eldoret',
    trip: 'Mombasa Old Town Walk',
    rating: 5,
    quote:
      'Amina brought Mombasa Old Town to life. Every spice stall and historic doorway had a story we would never have found alone.',
  },
  {
    name: 'Claire Lindqvist',
    location: 'Stockholm',
    trip: 'Private Ocean Boat Trip',
    rating: 5,
    quote:
      'Seeing exact boat capacity, inclusions, and guide languages upfront made planning our Watamu family day simple and stress-free.',
  },
];

export function HomePageView({
  favoriteIds,
  onToggleFavorite,
  onSelectBoat,
  onSearchExplore,
  onSelectDestination,
  onGoExplore,
  onGoAbout,
  onGoContact,
  onOpenModal,
}: HomePageViewProps) {
  const [keyword, setKeyword] = useState('');
  const [destination, setDestination] = useState<'all' | DestinationName>('all');
  const [tripDate, setTripDate] = useState('2026-12-18');

  const featuredBoats = INITIAL_BOATS.filter((b) =>
    FEATURED_BOAT_IDS.includes(b.id)
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchExplore({ keyword, destination, tripDate });
  };

  return (
    <main className="flex-1 bg-light-surface">
      {/* Full-Bleed Coastal Background Video Hero + Quick Search */}
      <CoastHeroSection
        onResetFilters={onGoExplore}
        onQuickDestination={onSelectDestination}
      >
        <form
          id="home-search-form"
          onSubmit={handleSubmit}
          className="bg-light-surface/95 backdrop-blur-sm rounded-lg p-4 shadow-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end -mt-10 pb-8"
        >
          <div className="lg:col-span-4">
            <label
              htmlFor="home-keyword"
              className="block text-label-md text-light-on-surface mb-1"
            >
              Search boat or trip
            </label>
            <input
              id="home-keyword"
              type="search"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="e.g. Dhow, Wasini, Snorkelling..."
              className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
            />
          </div>
          <div className="lg:col-span-3">
            <label
              htmlFor="home-dest"
              className="block text-label-md text-light-on-surface mb-1"
            >
              Destination
            </label>
            <select
              id="home-dest"
              value={destination}
              onChange={(e) =>
                setDestination(e.target.value as 'all' | DestinationName)
              }
              className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
            >
              <option value="all">All Destinations</option>
              <option value="Diani">Diani Beach</option>
              <option value="Mombasa">Mombasa</option>
              <option value="Watamu">Watamu</option>
              <option value="Kilifi">Kilifi</option>
              <option value="Lamu">Lamu</option>
            </select>
          </div>
          <div className="lg:col-span-3">
            <label
              htmlFor="home-date"
              className="block text-label-md text-light-on-surface mb-1"
            >
              Trip date
            </label>
            <input
              id="home-date"
              type="date"
              value={tripDate}
              onChange={(e) => setTripDate(e.target.value)}
              className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
            />
          </div>
          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                search
              </span>
              <span>Explore Boats</span>
            </button>
          </div>
        </form>
      </CoastHeroSection>

      {/* Featured Vessels Along the Coast */}
      <section id="featured-boats" className="py-12 lg:py-16 border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-label-md text-light-primary mb-1">
                Verified Coastal Charters
              </p>
              <h2 className="font-headline text-headline-md lg:text-display-md-mobile text-light-on-surface text-balance">
                Signature Trips Across Kenya&apos;s Reefs
              </h2>
            </div>
            <button
              type="button"
              onClick={onGoExplore}
              className="inline-flex items-center gap-1.5 text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View all boats</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {featuredBoats.map((boat) => {
              const isFav = favoriteIds.includes(boat.id);
              return (
                <article
                  key={boat.id}
                  className="bg-light-surface rounded-lg border border-light-outline-variant overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div
                      onClick={() => onSelectBoat(boat)}
                      className="w-full h-full cursor-pointer"
                    >
                      <BoatImage
                        src={boat.image}
                        alt={boat.title}
                        className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-200"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-light-surface text-light-primary text-label-xs">
                        {boat.badgeLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(boat)}
                        aria-label={isFav ? `Remove ${boat.cardTitle} from saved` : `Save ${boat.cardTitle}`}
                        aria-pressed={isFav}
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-light-surface/95 text-light-on-surface hover:text-error flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                      >
                        <span
                          className={`material-symbols-outlined text-title-md ${
                            isFav ? 'material-symbols-filled text-error' : ''
                          }`}
                          aria-hidden="true"
                        >
                          favorite
                        </span>
                      </button>
                    </div>

                    <div className="p-5 flex flex-col flex-1 justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-body-sm text-light-on-surface-variant mb-1.5">
                          <span>
                            {boat.badgeLabel} · {boat.locationDisplay} · {boat.durationDisplay}
                          </span>
                          <span className="inline-flex items-center gap-1 text-label-md text-light-on-surface tabular-nums">
                            <span
                              className="material-symbols-outlined material-symbols-filled text-warning text-title-sm"
                              aria-hidden="true"
                            >
                              star
                            </span>
                            {boat.rating.toFixed(1)}
                          </span>
                        </div>
                        <h3
                          onClick={() => onSelectBoat(boat)}
                          className="font-title text-title-md text-light-on-surface hover:text-light-primary cursor-pointer transition-colors"
                        >
                          {boat.cardTitle}
                        </h3>
                        <p className="text-body-sm text-light-on-surface-variant mt-1.5 line-clamp-2">
                          {boat.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                        <div>
                          <span className="text-body-sm text-light-on-surface-variant block">
                            From
                          </span>
                          <span className="font-title text-title-md text-light-primary tabular-nums">
                            KES {boat.price.toLocaleString()}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectBoat(boat)}
                          className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore the Kenyan Coast (5 Destinations) */}
      <section id="destinations" className="py-12 lg:py-16 bg-light-surface-container">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="mb-8">
            <p className="text-label-md text-light-primary mb-1">
              Five Coastal Hubs
            </p>
            <h2 className="font-headline text-headline-md lg:text-display-md-mobile text-light-on-surface text-balance">
              Explore the Kenyan Coast
            </h2>
            <p className="text-body-md text-light-on-surface-variant mt-1.5">
              Five iconic coastal hubs connecting you to boats and local guides.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
            {DESTINATIONS.map((dest) => (
              <article
                key={dest.name}
                onClick={() => onSelectDestination(dest.name)}
                className="group relative aspect-[3/4] rounded-lg overflow-hidden text-left cursor-pointer"
              >
                <BoatImage
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-deep-navy via-deep-navy/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-headline text-headline-sm text-light-on-primary">
                    {dest.name}
                  </h3>
                  <p className="text-body-sm text-light-on-primary/90 mt-0.5">
                    {dest.boats} boats · {dest.guides} guides
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Popular Coastal Experiences (8 Category Tiles) */}
      <section className="py-12 lg:py-16 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="mb-8">
            <p className="text-label-md text-light-primary mb-1">
              Popular Coastal Experiences
            </p>
            <h2 className="font-headline text-headline-md lg:text-display-md-mobile text-light-on-surface text-balance">
              Explore Popular Coastal Experiences
            </h2>
            <p className="text-body-md text-light-on-surface-variant mt-1.5">
              Choose by ocean activity or guided coastal discovery.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {CATEGORY_TILES.map((tile) => (
              <article
                key={tile.title}
                className="group rounded-lg border border-light-outline-variant overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <BoatImage
                    src={tile.image}
                    alt={tile.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {tile.title}
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant">
                    {tile.subtitle}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How PwaniGo Works */}
      <section id="how-it-works" className="py-12 lg:py-16 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-label-md text-light-primary mb-1">
              How It Works
            </p>
            <h2 className="font-headline text-headline-md lg:text-display-md-mobile text-light-on-surface text-balance">
              How PwaniGo Works
            </h2>
            <p className="text-body-md text-light-on-surface-variant mt-1.5">
              Request-based booking with direct confirmation from verified local providers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3"
              >
                <div className="w-11 h-11 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {step.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">
                  {step.step}. {step.title}
                </h3>
                <p className="text-body-md text-light-on-surface-variant">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Book With Us */}
      <section className="py-12 lg:py-16 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-12">
          <div>
            <p className="text-label-md text-light-primary mb-1">
              Why Choose PwaniGo
            </p>
            <h2 className="font-headline text-headline-md lg:text-display-md-mobile text-light-on-surface text-balance mb-6">
              Why Book With PwaniGo?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {WHY_BOOK_WITH_US.map((feature) => (
                <div
                  key={feature.title}
                  className="p-4 rounded-lg bg-light-surface border border-light-outline-variant flex items-start gap-3"
                >
                  <span
                    className="material-symbols-outlined text-light-secondary shrink-0"
                    aria-hidden="true"
                  >
                    {feature.icon}
                  </span>
                  <div>
                    <h3 className="font-title text-title-sm text-light-on-surface">
                      {feature.title}
                    </h3>
                    <p className="text-body-sm text-light-on-surface-variant mt-0.5">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <h3 className="font-headline text-headline-md text-light-on-surface mb-5">
              What Travellers Say
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <article
                  key={t.name}
                  className="p-6 rounded-lg bg-light-surface border border-light-outline-variant flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-1 text-warning mb-3">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <span
                          key={i}
                          className={`material-symbols-outlined text-title-sm ${
                            i <= t.rating ? 'material-symbols-filled' : ''
                          }`}
                          aria-hidden="true"
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <p className="text-body-md text-light-on-surface">
                      {t.quote}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-light-outline-variant">
                    <span className="block font-title text-title-sm text-light-on-surface">
                      {t.name}
                    </span>
                    <span className="text-body-sm text-light-on-surface-variant">
                      {t.location} · {t.trip}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Become a Provider Banner */}
      <section id="become-provider" className="py-12 lg:py-16 bg-light-surface text-light-on-surface border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-md lg:text-display-md-mobile text-light-on-surface">
              Operate a Boat or Guide Tours on the Coast?
            </h2>
            <p className="text-body-md text-light-on-surface-variant mt-2">
              Join PwaniGo to reach travellers looking for authentic Kenyan Coast boat excursions and local guided tours. Manage requests, availability, and earnings in one place.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('provider')}
              className="px-6 py-3.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-lg transition-colors"
            >
              Become a Provider
            </button>
          </div>
        </div>
      </section>

      {/* Eco Stewardship & Direct Operator Promise */}
      <section className="py-12 lg:py-16 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <p className="text-label-md text-light-primary">
              Pwani Eco Standard
            </p>
            <h2 className="font-headline text-headline-md lg:text-display-md-mobile text-light-on-surface text-balance">
              Community-Led Sailing &amp; Reef Conservation
            </h2>
            <p className="text-body-lg text-light-on-surface-variant">
              Every listing pairs verified local boat crews with responsible marine practices—designated reef moorings, passenger safety equipment, and transparent Kenyan Shilling pricing with instant 20% M-Pesa deposits.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-light-outline-variant">
              <div>
                <h3 className="font-title text-title-sm text-light-on-surface">
                  01. Verified Pier Captains
                </h3>
                <p className="text-body-sm text-light-on-surface-variant mt-1">
                  Licensed crew, life vests for adults and children, and VHF marine radios onboard.
                </p>
              </div>
              <div>
                <h3 className="font-title text-title-sm text-light-on-surface">
                  02. Reef-First Routes
                </h3>
                <p className="text-body-sm text-light-on-surface-variant mt-1">
                  Tide-aware scheduling that protects shallow coral gardens and sea turtle feeding grounds.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onGoAbout}
                className="px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                About Pwani Eco
              </button>
              <button
                type="button"
                onClick={onGoContact}
                className="px-5 py-2.5 rounded-md border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contact Coastal Desk
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('guides')}
                className="px-4 py-2.5 text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Find a Guide
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant aspect-[16/10] bg-deep-navy">
              <BoatImage
                src="/src/assets/images/coast_island_lifestyle_1796507383714.jpg"
                alt="Waterfront Swahili seafood lunch overlooking Wasini Island mangroves and anchored dhows"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Coastal Partners & Collaborators */}
      <section className="py-12 lg:py-16 border-t border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="max-w-2xl text-center">
            <p className="text-label-md text-light-primary mb-1">
              Working With Kenya's Coast
            </p>
            <h2 className="font-headline text-headline-md lg:text-display-md-mobile text-light-on-surface text-balance">
              Partners &amp; Collaborators
            </h2>
            <p className="text-body-md text-light-on-surface-variant mt-1.5">
              PwaniGo works alongside regulators, tourism bodies, county governments,
              and payment providers to keep coastal boating safe, verified, and
              community-led.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6 gap-8 items-center justify-center">
            {PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col items-center gap-2 p-3 rounded-lg border border-light-outline-variant bg-white hover:border-light-primary transition-colors cursor-default"
                title={partner.name}
              >
                <div className="w-16 h-16 rounded-full bg-light-surface flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-200">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-full h-full object-contain p-2"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-12 lg:py-16 bg-light-surface border-t border-light-outline-variant">
        <div className="max-w-3xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="text-center">
            <p className="text-label-md text-light-primary mb-1">
              Frequently Asked Questions
            </p>
            <h2 className="font-headline text-headline-md lg:text-display-md-mobile text-light-on-surface text-balance">
              Everything You Need to Know
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const [open, setOpen] = useState(false);
              return (
                <div
                  key={index}
                  className="rounded-lg border border-light-outline-variant bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    className="flex items-center justify-between w-full px-4 py-3.5 text-left hover:bg-light-secondary-container transition-colors focus:outline-none"
                    aria-expanded={open}
                    aria-controls={`faq-${index}`}
                  >
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {faq.question}
                    </h3>
                    <span
                      className={`material-symbols-outlined text-title-sm transition-transform duration-200 ${
                        open ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>
                  {open && (
                    <div className="px-4 pb-4 border-t border-light-outline-variant/50">
                      <p className="text-body-sm text-light-on-surface-variant leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

const PARTNERS: {
  name: string;
  logo: string;
}[] = [
  {
    name: 'Kenya Maritime Authority',
    logo: '/src/assets/images/kma.jpg',
  },
  {
    name: 'Kenya Coast Tourist Association',
    logo: '/src/assets/images/tra.jpg',
  },
  {
    name: 'Kenya Wildlife Service',
    logo: '/src/assets/images/tra.jpg',
  },
  {
    name: 'Kenya Ferry Services',
    logo: '/src/assets/images/tra.jpg',
  },
  {
    name: 'Mombasa County Government',
    logo: '/src/assets/images/msa.jpg',
  },
  {
    name: 'Kilifi County Government',
    logo: '/src/assets/images/klf.png',
  },
  {
    name: 'Kwale County Government',
    logo: '/src/assets/images/kwl.png',
  },
  {
    name: 'Lamu County Government',
    logo: '/src/assets/images/lm.jpg',
  },
  {
    name: 'Kenya Tourism Board',
    logo: '/src/assets/images/tra.jpg',
  },
  {
    name: 'Beach Management Units',
    logo: '/src/assets/images/tra.jpg',
  },
  {
    name: 'M-Pesa / Safaricom',
    logo: '/src/assets/images/tra.jpg',
  },
];

const FAQS: {
  question: string;
  answer: string;
}[] = [
  {
    question: 'How do I book a boat?',
    answer:
      'Select a destination, browse verified boats, pick your trip date, and confirm with a 20% M-Pesa deposit. The captain will confirm your pickup pier and time within 24 hours.',
  },
  {
    question: 'Is it safe to book through PwaniGo?',
    answer:
      'Yes. All boat captains are verified and licensed, life vests are provided for adults and children, and VHF marine radios are onboard. Every booking includes passenger accident insurance.',
  },
  {
    question: 'What payment methods are accepted?',
    answer:
      'We accept M-Pesa mobile money for the 20% instant deposit. The remaining balance is paid directly to the captain at the pier in cash or M-Pesa before departure.',
  },
  {
    question: 'Can I cancel or modify my booking?',
    answer:
      'Yes. You can cancel or request changes from the My Trips page. Deposits are refundable if you cancel at least 48 hours before departure, subject to the captain\u2019s cancellation policy.',
  },
  {
    question: 'Do I need an account to book?',
    answer:
      'No account is required to browse boats. You only need to sign in with Google or email to save bookings, message your captain, and track trips across devices.',
  },
  {
    question: 'Which coasts and destinations do you cover?',
    answer:
      'PwaniGo operates across Diani, Watamu, Kilifi, Mombasa, and Lamu \u2014 including Kisite Marine Park, Wasini, Shela Channel, and deep-sea sport fishing charters.',
  },
];
