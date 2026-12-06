import { useEffect, useState } from 'react';
import { BoatListing } from '../data/boats';
import { BoatImage } from './BoatImage';
import { CoastalPierMap } from './CoastalPierMap';

export interface BookingSelection {
  boat: BoatListing;
  date: string;
  departureTime: string;
  guests: number;
  totalPrice: number;
}

interface BoatDetailsViewProps {
  boat: BoatListing;
  initialDate: string;
  isFavorite: boolean;
  onToggleFavorite: (boat: BoatListing) => void;
  onBackToDiscovery: () => void;
  onContinueToBooking: (selection: BookingSelection) => void;
}

export function BoatDetailsView({
  boat,
  initialDate,
  isFavorite,
  onToggleFavorite,
  onBackToDiscovery,
  onContinueToBooking,
}: BoatDetailsViewProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [date, setDate] = useState(initialDate || '2026-12-18');
  const [departureTime, setDepartureTime] = useState(
    boat.departureSlots[0]?.label ?? '16:00 — Sunset Sail'
  );
  const [guests, setGuests] = useState(2);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setSelectedImageIdx(0);
    setDepartureTime(boat.departureSlots[0]?.label ?? '16:00 — Sunset Sail');
    setGuests((prev) => (prev > boat.maxCapacity ? boat.maxCapacity : prev));
  }, [boat]);

  const activeImage = boat.gallery[selectedImageIdx] ?? {
    url: boat.image,
    alt: boat.title,
  };

  const guestOptions = [1, 2, 4, 6, 8, 10, 12, 16, 20].filter(
    (count) => count <= boat.maxCapacity
  );
  if (!guestOptions.includes(guests)) {
    guestOptions.push(guests);
    guestOptions.sort((a, b) => a - b);
  }

  const estimatedTotal = guests * boat.price;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const triggerBooking = () => {
    onContinueToBooking({
      boat,
      date,
      departureTime,
      guests,
      totalPrice: estimatedTotal,
    });
  };

  return (
    <main className="flex-1 bg-light-surface py-8 lg:py-10 pb-24 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
        {/* Breadcrumb & Title */}
        <div className="flex flex-col gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-body-sm text-light-on-surface-variant flex-wrap"
          >
            <button
              type="button"
              onClick={onBackToDiscovery}
              className="hover:text-light-primary cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={onBackToDiscovery}
              className="hover:text-light-primary cursor-pointer"
            >
              Explore Boats
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface">{boat.title}</span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container text-label-sm">
                  {boat.badgeLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-label-md text-light-on-surface tabular-nums">
                  <span
                    className="material-symbols-outlined material-symbols-filled text-warning text-title-sm"
                    aria-hidden="true"
                  >
                    star
                  </span>
                  {boat.rating.toFixed(1)} ({boat.reviewCount} reviews)
                </span>
                <span className="text-body-md text-light-on-surface-variant">
                  · {boat.locationDisplay}, Kenya
                </span>
              </div>

              <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
                {boat.title}
              </h1>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onToggleFavorite(boat)}
                aria-pressed={isFavorite}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border text-label-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isFavorite
                    ? 'border-error bg-error-container/40 text-error'
                    : 'border-light-outline-variant text-light-on-surface hover:border-light-primary'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-title-md ${
                    isFavorite ? 'material-symbols-filled' : ''
                  }`}
                  aria-hidden="true"
                >
                  favorite
                </span>
                <span>{isFavorite ? 'Saved' : 'Save'}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-light-outline-variant text-label-md text-light-on-surface hover:border-light-primary transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {copiedLink ? 'check' : 'share'}
                </span>
                <span>{copiedLink ? 'Link Copied' : 'Share'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 relative aspect-[16/10] rounded-lg overflow-hidden border border-light-outline-variant">
            <BoatImage
              src={activeImage.url}
              alt={activeImage.alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
            {boat.gallery.map((thumb, idx) => {
              const isActive = idx === selectedImageIdx;
              return (
                <button
                  key={`${boat.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  aria-label={`View photo ${idx + 1}: ${thumb.alt}`}
                  className={`aspect-[16/9] rounded-lg overflow-hidden cursor-pointer transition-all ${
                    isActive
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant hover:border-light-primary/60'
                  }`}
                >
                  <BoatImage
                    src={thumb.url}
                    alt={thumb.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* Two-Column Content + Sticky Booking Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Details */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Key Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-lg border border-light-outline-variant bg-light-surface">
              <div>
                <span className="text-body-sm text-light-on-surface-variant block">
                  Boat Type
                </span>
                <span className="font-title text-title-sm text-light-on-surface">
                  {boat.boatSpecType}
                </span>
              </div>
              <div>
                <span className="text-body-sm text-light-on-surface-variant block">
                  Capacity
                </span>
                <span className="font-title text-title-sm text-light-on-surface">
                  Up to {boat.maxCapacity} guests
                </span>
              </div>
              <div>
                <span className="text-body-sm text-light-on-surface-variant block">
                  Duration
                </span>
                <span className="font-title text-title-sm text-light-on-surface">
                  {boat.durationDetail}
                </span>
              </div>
              <div>
                <span className="text-body-sm text-light-on-surface-variant block">
                  Departure
                </span>
                <span className="font-title text-title-sm text-light-on-surface">
                  {boat.departurePier}
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface mb-3">
                About This Boat Experience
              </h2>
              <p className="text-body-lg text-light-on-surface-variant max-w-prose">
                {boat.description}
              </p>
            </div>

            {/* Included / Excluded */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-light-outline-variant">
              <div>
                <h3 className="font-title text-title-lg text-light-on-surface mb-3">
                  Included Services
                </h3>
                <ul className="flex flex-col gap-2.5 text-body-md text-light-on-surface">
                  {boat.includedServices.map((service) => (
                    <li key={service} className="flex items-center gap-2">
                      <span
                        className="material-symbols-outlined text-success text-title-md shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-title text-title-lg text-light-on-surface mb-3">
                  Excluded &amp; Safety
                </h3>
                <ul className="flex flex-col gap-2.5 text-body-md text-light-on-surface-variant">
                  {boat.excludedItems.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span
                        className="material-symbols-outlined text-error text-title-md shrink-0"
                        aria-hidden="true"
                      >
                        cancel
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                  <li className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-light-primary text-title-md shrink-0"
                      aria-hidden="true"
                    >
                      health_and_safety
                    </span>
                    <span>{boat.safetyNote}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Operator Profile */}
            <div className="p-5 rounded-lg border border-light-outline-variant bg-light-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    sailing
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {boat.operator.name}
                    </h3>
                    <span
                      className="material-symbols-outlined material-symbols-filled text-light-primary text-title-sm"
                      aria-label="Verified operator"
                    >
                      verified
                    </span>
                  </div>
                  <p className="text-body-sm text-light-on-surface-variant">
                    Verified Operator · {boat.operator.rating.toFixed(1)} rating ·{' '}
                    {boat.operator.boatsCount} boats listed
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onBackToDiscovery}
                className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-md text-center transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Other Boats
              </button>
            </div>

            {/* Departure Pier Map */}
            <div className="pt-6 border-t border-light-outline-variant">
              <div className="flex items-center justify-between gap-4 mb-3">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Departure Pier Location
                </h2>
                <span className="text-body-sm text-light-on-surface-variant">
                  {boat.departurePier} · {boat.locationDisplay}
                </span>
              </div>
              <CoastalPierMap
                boats={[boat]}
                focusedBoat={boat}
                heightClassName="h-[260px]"
              />
            </div>

            {/* Reviews */}
            <div className="pt-6 border-t border-light-outline-variant">
              <h2 className="font-headline text-headline-md text-light-on-surface mb-4">
                Customer Reviews ({boat.reviewCount})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {boat.reviews.map((review) => (
                  <article
                    key={review.id}
                    className="p-4 rounded-lg border border-light-outline-variant bg-light-surface"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-title text-title-sm text-light-on-surface">
                        {review.author}
                      </span>
                      <span className="text-label-md text-warning tabular-nums">
                        {review.rating}
                      </span>
                    </div>
                    <p className="text-body-md text-light-on-surface-variant">
                      {review.comment}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Booking Panel */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-light-surface rounded-lg border border-light-outline-variant p-6 shadow-md flex flex-col gap-4">
            <div className="flex items-baseline justify-between pb-3 border-b border-light-outline-variant">
              <div>
                <span className="text-body-sm text-light-on-surface-variant block">
                  Starting price
                </span>
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  KES {boat.price.toLocaleString()}
                </span>
              </div>
              <span className="text-body-sm text-light-on-surface-variant">per person</span>
            </div>

            <div>
              <label
                htmlFor="book-date"
                className="block text-label-md text-light-on-surface mb-1"
              >
                Select date
              </label>
              <input
                id="book-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </div>

            <div>
              <label
                htmlFor="book-time"
                className="block text-label-md text-light-on-surface mb-1"
              >
                Departure time
              </label>
              <select
                id="book-time"
                value={departureTime}
                onChange={(e) => setDepartureTime(e.target.value)}
                className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
              >
                {boat.departureSlots.map((slot) => (
                  <option key={slot.value} value={slot.label}>
                    {slot.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="book-guests"
                className="block text-label-md text-light-on-surface mb-1"
              >
                Passengers
              </label>
              <select
                id="book-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
              >
                {guestOptions.map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? 'Passenger' : 'Passengers'}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between">
              <span className="text-body-md text-light-on-surface">Estimated total</span>
              <span
                id="book-total"
                className="font-title text-title-lg text-light-primary tabular-nums"
              >
                KES {estimatedTotal.toLocaleString()}
              </span>
            </div>

            <button
              type="button"
              onClick={triggerBooking}
              className="w-full py-3 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-lg text-center transition-colors cursor-pointer"
            >
              Continue to Booking
            </button>
            <p className="text-body-sm text-light-on-surface-variant text-center">
              M-Pesa 20% deposit or request-based pier payment
            </p>
          </aside>
        </div>
      </div>

      {/* Mobile Sticky Bottom Booking Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface border-t border-light-outline-variant px-4 py-2.5 flex items-center justify-between gap-3 shadow-lg">
        <div>
          <span className="text-body-sm text-light-on-surface-variant block leading-tight">
            {guests} {guests === 1 ? 'guest' : 'guests'} · Total
          </span>
          <span className="font-title text-title-md text-light-primary tabular-nums">
            KES {estimatedTotal.toLocaleString()}
          </span>
        </div>
        <button
          type="button"
          onClick={triggerBooking}
          className="px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          Book Now
        </button>
      </div>
    </main>
  );
}
