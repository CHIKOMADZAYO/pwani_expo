import { BoatImage } from './BoatImage';
import { ActiveModalType } from './Navbar';

interface AboutPageViewProps {
  onGoHome: () => void;
  onGoExplore: () => void;
  onGoContact: () => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

export function AboutPageView({
  onGoHome,
  onGoExplore,
  onGoContact,
  onOpenModal,
}: AboutPageViewProps) {
  return (
    <main className="flex-1 bg-light-surface">
      {/* Page Intro */}
      <section className="border-b border-light-outline-variant py-10 lg:py-14 bg-soft-grey/50">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-body-sm text-light-on-surface-variant"
          >
            <button
              type="button"
              onClick={onGoHome}
              className="hover:text-light-primary cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface">About Us</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-label-md text-light-primary mb-1.5">
              Our Community Mission
            </p>
            <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              Giving Local Coastal Enterprises Direct Access &amp; Recognition
            </h1>
            <p className="text-body-lg text-light-on-surface-variant mt-3">
              Pwani Eco exists to give small community-owned boat crews, dhow builders, marine conservation groups, and independent tour guides real visibility in Kenya&apos;s tourism sector—so visitors can recognize their craft and book a Tour Guide or Boat directly.
            </p>
          </div>
        </div>
      </section>

      {/* Leveling Access in Coastal Tourism */}
      <section className="py-12 lg:py-16 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-5">
            <h2 className="font-headline text-headline-md lg:text-display-md-mobile text-light-on-surface text-balance">
              Seen, Credited, and Booked Directly by Travellers
            </h2>
            <p className="text-body-lg text-light-on-surface-variant">
              Along Kenya&apos;s coast—from Diani and Wasini to Mombasa, Watamu, Kilifi, and Lamu—local captains and knowledgeable community guides deliver the region&apos;s most memorable ocean and cultural experiences. Yet for years, small coastal enterprises remained hidden behind large resort desks and third-party brokers, with little public credit or direct reach to guests.
            </p>
            <p className="text-body-md text-light-on-surface-variant">
              Pwani Eco puts these small community businesses directly in front of travellers. Every guild, skipper, and coastal guide appears under their own name, sets transparent Kenyan Shilling pricing, displays real guest reviews, and receives direct booking inquiries and M-Pesa deposits without losing revenue to layered middlemen.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onGoExplore}
                className="px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book a Local Boat
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('guides')}
                className="px-5 py-2.5 rounded-md border border-light-primary text-light-primary hover:bg-light-secondary-container text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book a Tour Guide
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('provider')}
                className="px-4 py-2.5 text-label-lg text-light-on-surface hover:text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                List Your Community Enterprise
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant h-full min-h-[300px] bg-deep-navy">
              <BoatImage
                src="/src/assets/images/coast_swahili_dhow_1796507383837.jpg"
                alt="Handcrafted wooden Swahili dhow crewed by local captains near Lamu Old Town"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Two Core Ways Community Enterprises Are Recognized */}
      <section className="py-12 lg:py-16 border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="max-w-2xl">
            <p className="text-label-md text-light-primary mb-1">
              Visibility Across the Tourism Value Chain
            </p>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              How Small Coastal Providers Stand Out on Pwani Eco
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="p-6 lg:p-8 rounded-lg border border-light-outline-variant bg-soft-grey/40 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-mono-md text-light-primary">
                  01 · Community Boat Operators
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  Direct Showcase for Dhow Guilds &amp; Local Skippers
                </h3>
                <p className="text-body-md text-light-on-surface-variant">
                  Small family fleets and community cooperatives showcase their exact vessel, pier location, capacity, and included Swahili hospitality. Travellers see the real operator name—such as Mida Community Dhows, Shimoni Coral Sailings, or Lamu Jahazi Guild—and confirm trips directly with a 20% M-Pesa deposit or pay-at-pier request.
                </p>
              </div>
              <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-3">
                <span className="text-body-sm text-light-on-surface-variant">
                  Dhows · Motorboats · Glass-Bottom · Fishing
                </span>
                <button
                  type="button"
                  onClick={onGoExplore}
                  className="text-label-md text-light-primary hover:underline whitespace-nowrap cursor-pointer"
                >
                  Browse Boats →
                </button>
              </div>
            </div>

            <div className="p-6 lg:p-8 rounded-lg border border-light-outline-variant bg-soft-grey/40 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-mono-md text-light-primary">
                  02 · Local Tour Guides
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  Recognition for Reef Naturalists &amp; Heritage Guides
                </h3>
                <p className="text-body-md text-light-on-surface-variant">
                  Independent coastal tour guides are too often treated as invisible add-ons. On Pwani Eco, guides are featured with their specialty—from Kisite coral ecology and Watamu sea-turtle conservation to Fort Jesus and Lamu UNESCO Stone Town walks—alongside spoken languages, completed trips, and daily KES rates so guests can book them directly.
                </p>
              </div>
              <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-3">
                <span className="text-body-sm text-light-on-surface-variant">
                  Marine Ecology · Turtle Walks · Swahili Heritage
                </span>
                <button
                  type="button"
                  onClick={() => onOpenModal('guides')}
                  className="text-label-md text-light-primary hover:underline whitespace-nowrap cursor-pointer"
                >
                  Find &amp; Book a Guide →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="py-12 lg:py-16 border-b border-light-outline-variant bg-soft-grey/40">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="max-w-2xl">
            <p className="text-label-md text-light-primary mb-1">
              Our Commitments
            </p>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Four Pillars Supporting Local Enterprises &amp; Guests
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-lg border border-light-outline-variant bg-light-surface flex flex-col gap-2">
              <span className="font-mono text-mono-md text-light-primary tabular-nums">
                01
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">
                Public Operator Credit
              </h3>
              <p className="text-body-sm text-light-on-surface-variant">
                Every boat and tour guide listing carries the local enterprise&apos;s real name, track record, and verified guest reviews.
              </p>
            </div>

            <div className="p-5 rounded-lg border border-light-outline-variant bg-light-surface flex flex-col gap-2">
              <span className="font-mono text-mono-md text-light-primary tabular-nums">
                02
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">
                Fair Local Earnings
              </h3>
              <p className="text-body-sm text-light-on-surface-variant">
                Transparent KES pricing, direct M-Pesa deposits, and zero hidden street-broker markups ensure revenue stays on the coast.
              </p>
            </div>

            <div className="p-5 rounded-lg border border-light-outline-variant bg-light-surface flex flex-col gap-2">
              <span className="font-mono text-mono-md text-light-primary tabular-nums">
                03
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">
                Safety &amp; Reef Protection
              </h3>
              <p className="text-body-sm text-light-on-surface-variant">
                Life vests, VHF radios, first-aid kits, and designated reef mooring buoys protect both passengers and coral habitats.
              </p>
            </div>

            <div className="p-5 rounded-lg border border-light-outline-variant bg-light-surface flex flex-col gap-2">
              <span className="font-mono text-mono-md text-light-primary tabular-nums">
                04
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">
                Direct Captain Coordination
              </h3>
              <p className="text-body-sm text-light-on-surface-variant">
                Travellers message their skipper or guide directly from My Trips for pier directions, tide windows, and trip notes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-12 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 lg:p-8 rounded-lg border border-light-outline-variant bg-soft-grey/50">
          <div className="max-w-xl">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Run a Community Boat Crew or Work as a Coastal Guide?
            </h2>
            <p className="text-body-md text-light-on-surface-variant mt-1">
              Join Pwani Eco to make your services discoverable to visitors across Diani, Mombasa, Watamu, Kilifi, and Lamu—or reach our team with questions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('provider')}
              className="px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Become a Provider
            </button>
            <button
              type="button"
              onClick={onGoContact}
              className="px-5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary text-label-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
