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

const COASTAL_DESTINATIONS: {
  name: DestinationName;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}[] = [
  {
    name: 'Diani',
    subtitle: 'South Coast Reefs & Wasini',
    description: 'White coral sandbars, sunset dhows, and dolphin channels into Kisite Marine Park.',
    image: '/src/assets/images/coast_aerial_sandbar_1796507382383.jpg',
    alt: 'Aerial view of Diani Beach coral lagoon and white sandbar',
  },
  {
    name: 'Watamu',
    subtitle: 'Blue Lagoon & Mida Creek',
    description: 'Turtle-rich snorkelling reefs, crystal tidal pools, and mangrove dusk sails.',
    image: '/src/assets/images/coast_reef_snorkel_1796507383077.jpg',
    alt: 'Coral reef gardens and tropical fish in Watamu Marine Park',
  },
  {
    name: 'Lamu',
    subtitle: 'Shela Channel & Stone Town',
    description: 'Silent wind-powered jahazi dhows gliding between Lamu and Manda islands.',
    image: '/src/assets/images/coast_swahili_dhow_1796507383837.jpg',
    alt: 'Traditional Swahili dhow sailing past Lamu Stone Town at sunset',
  },
  {
    name: 'Kilifi',
    subtitle: 'Deep Creek & Pelagic Waters',
    description: 'Sheltered creek moorings and offshore Indian Ocean sport fishing charters.',
    image: '/src/assets/images/boat_deep_sea_fishing_1796504775337.jpg',
    alt: 'Deep sea sport fishing charter departing Kilifi Creek',
  },
  {
    name: 'Mombasa',
    subtitle: 'Nyali Reef & Marine Park',
    description: 'Family-friendly glass-bottom coral viewing and historic coastal harbour routes.',
    image: '/src/assets/images/boat_mombasa_glass_1796504775665.jpg',
    alt: 'Glass-bottom boat gliding over Mombasa Marine Park coral reef',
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
          className="bg-light-surface/95 backdrop-blur-sm rounded-lg p-4 shadow-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end"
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
      <section className="py-12 lg:py-16 border-b border-light-outline-variant bg-light-surface">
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
              <span>Browse all verified boats</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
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
                    </div>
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
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore By Coastal Destination */}
      <section className="py-12 lg:py-16 border-b border-light-outline-variant bg-soft-grey/50">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="max-w-2xl">
            <p className="text-label-md text-light-primary mb-1">
              Five Coastal Hubs
            </p>
            <h2 className="font-headline text-headline-md lg:text-display-md-mobile text-light-on-surface text-balance">
              Choose Your Departure Coastline
            </h2>
            <p className="text-body-md text-light-on-surface-variant mt-1.5">
              Select a coastal town to compare piers, reef visibility, dhow crews, and day charters in that region.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {COASTAL_DESTINATIONS.map((dest, idx) => (
              <button
                key={dest.name}
                type="button"
                onClick={() => onSelectDestination(dest.name)}
                className={`group text-left rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface hover:border-light-primary transition-colors flex flex-col cursor-pointer ${
                  idx < 2 ? 'md:col-span-3' : 'md:col-span-2'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-deep-navy">
                  <BoatImage
                    src={dest.image}
                    alt={dest.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="p-4 flex flex-col gap-1 flex-1 justify-between">
                  <div>
                    <p className="text-body-sm text-light-primary font-medium">
                      {dest.subtitle}
                    </p>
                    <h3 className="font-headline text-headline-sm text-light-on-surface mt-0.5">
                      {dest.name}
                    </h3>
                    <p className="text-body-sm text-light-on-surface-variant mt-1">
                      {dest.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-label-md text-light-primary mt-3">
                    <span>See {dest.name} departures</span>
                    <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </button>
            ))}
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


