import { FormEvent, useState } from 'react';
import { DestinationName, HERO_BACKDROP_IMAGE } from '../data/boats';
import { ActiveModalType, PageView } from './Navbar';

interface FooterProps {
  variant: PageView;
  onSelectDestination: (dest: DestinationName) => void;
  onGoHome: () => void;
  onGoDiscovery: () => void;
  onGoAbout: () => void;
  onGoContact: () => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

export function Footer({
  variant,
  onSelectDestination,
  onGoHome,
  onGoDiscovery,
  onGoAbout,
  onGoContact,
  onOpenModal,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  if (variant === 'details') {
    return (
      <footer id="footer-contact" className="bg-deep-navy text-light-on-primary pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-body-sm text-light-on-primary/80">
          <span>© 2026 Pwani Eco Coastal Marketplace. All rights reserved.</span>
          <span>Kenyan Coast Boat &amp; Tour Guide Bookings</span>
        </div>
      </footer>
    );
  }

  return (
    <>
      {/* Pre-Footer CTA Section */}
      <section
        aria-labelledby="prefooter-heading"
        className="relative bg-ocean-blue overflow-hidden border-t border-light-outline-variant"
      >
        <img
          src={HERO_BACKDROP_IMAGE}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/95 via-ocean-blue/90 to-deep-navy/95" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 py-16 lg:py-20">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-turquoise/20 border border-turquoise/40 text-light-turquoise text-label-md">
              <span className="material-symbols-outlined text-turquoise text-title-sm" aria-hidden="true">
                sailing
              </span>
              Kenyan Coast Experiences
            </span>
            <h2
              id="prefooter-heading"
              className="font-headline text-display-md-mobile lg:text-display-md text-light-on-primary text-balance"
            >
              Ready to Explore the Kenyan Coast?
            </h2>
            <p className="text-body-lg text-light-on-primary/85 max-w-xl text-pretty">
              Discover unforgettable boat experiences and connect with local guides who know the coast best.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto pt-2">
              <button
                type="button"
                onClick={onGoDiscovery}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-light-primary text-light-on-primary hover:bg-turquoise hover:text-on-turquoise text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  directions_boat
                </span>
                Explore Boats
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('guides')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-light-surface text-deep-navy hover:bg-light-turquoise text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  explore
                </span>
                Find a Tour Guide
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer id="footer-contact" className="bg-deep-navy text-light-on-primary pt-14 lg:pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          {/* 4-Column Navigation & Brand Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
            {/* Column 1: Brand Identity */}
            <div className="flex flex-col gap-4">
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center gap-2.5 self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise rounded-md cursor-pointer"
              >
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <rect width="32" height="32" rx="8" fill="#00A6A6" />
                  <path d="M16 6L23 20H16V6Z" fill="#FFFFFF" />
                  <path d="M15 9L9 20H15V9Z" fill="#E7F5F5" />
                  <path
                    d="M6 22.5C8.5 24 11.5 24 14 22.5C16.5 21 19.5 21 22 22.5C23.5 23.4 25 23.6 26 23.3"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="font-headline text-headline-sm text-light-on-primary tracking-tight">
                  Pwani Eco
                </span>
              </button>
              <p className="text-body-md text-light-on-primary/75 max-w-xs">
                Discover the beauty of the Kenyan Coast. Book unique boat experiences and explore unforgettable destinations with trusted local guides.
              </p>
              <div className="flex items-center gap-3 pt-1" aria-label="Social media links">
                <a
                  href="#footer-contact"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full border border-light-on-primary/20 flex items-center justify-center text-light-on-primary/75 hover:text-turquoise hover:border-turquoise transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="#footer-contact"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full border border-light-on-primary/20 flex items-center justify-center text-light-on-primary/75 hover:text-turquoise hover:border-turquoise transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="#footer-contact"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full border border-light-on-primary/20 flex items-center justify-center text-light-on-primary/75 hover:text-turquoise hover:border-turquoise transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                  </svg>
                </a>
                <a
                  href="#footer-contact"
                  aria-label="TikTok"
                  className="w-9 h-9 rounded-full border border-light-on-primary/20 flex items-center justify-center text-light-on-primary/75 hover:text-turquoise hover:border-turquoise transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: Explore */}
            <div>
              <h3 className="font-title text-title-sm text-light-on-primary mb-4">Explore</h3>
              <ul className="flex flex-col gap-2.5 text-body-md text-light-on-primary/75">
                <li>
                  <button
                    type="button"
                    onClick={onGoHome}
                    className="hover:text-turquoise transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onGoDiscovery}
                    className="hover:text-turquoise transition-colors cursor-pointer"
                  >
                    Explore Boats
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('guides')}
                    className="hover:text-turquoise transition-colors cursor-pointer"
                  >
                    Find a Tour Guide
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('destinations')}
                    className="hover:text-turquoise transition-colors cursor-pointer"
                  >
                    Popular Destinations
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onGoAbout}
                    className="hover:text-turquoise transition-colors cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Popular Destinations */}
            <div>
              <h3 className="font-title text-title-sm text-light-on-primary mb-4">
                Popular Destinations
              </h3>
              <ul className="flex flex-col gap-2.5 text-body-md text-light-on-primary/75">
                {(['Mombasa', 'Diani', 'Watamu', 'Kilifi', 'Lamu'] as DestinationName[]).map(
                  (dest) => (
                    <li key={dest}>
                      <button
                        type="button"
                        onClick={() => onSelectDestination(dest)}
                        className="hover:text-turquoise transition-colors cursor-pointer"
                      >
                        {dest}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Column 4: For Providers & Support */}
            <div>
              <h3 className="font-title text-title-sm text-light-on-primary mb-4">
                For Providers &amp; Support
              </h3>
              <ul className="flex flex-col gap-2.5 text-body-md text-light-on-primary/75">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('provider')}
                    className="hover:text-turquoise transition-colors cursor-pointer"
                  >
                    Become a Boat Operator
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('provider')}
                    className="hover:text-turquoise transition-colors cursor-pointer"
                  >
                    Become a Tour Guide
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('auth')}
                    className="hover:text-turquoise transition-colors cursor-pointer"
                  >
                    Provider Login
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('about')}
                    className="hover:text-turquoise transition-colors cursor-pointer"
                  >
                    Help Centre
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('about')}
                    className="hover:text-turquoise transition-colors cursor-pointer"
                  >
                    FAQs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onGoContact}
                    className="hover:text-turquoise transition-colors cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Subscription Band */}
          <div className="py-8 border-t border-light-on-primary/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-md">
              <h3 className="font-title text-title-lg text-light-on-primary mb-1">
                Get Coastal Inspiration
              </h3>
              <p className="text-body-md text-light-on-primary/75">
                Discover new experiences, destinations, and exclusive updates from the Kenyan Coast.
              </p>
            </div>
            <div className="w-full lg:max-w-md">
              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  className={`flex-1 px-4 py-3 rounded-md bg-ocean-blue border text-light-on-primary placeholder:text-light-on-primary/75 text-body-md focus:outline-none focus:ring-2 focus:ring-turquoise/40 ${
                    status === 'error'
                      ? 'border-error'
                      : status === 'success'
                        ? 'border-turquoise'
                        : 'border-light-on-primary/25 focus:border-turquoise'
                  }`}
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-md bg-turquoise text-on-turquoise hover:bg-light-turquoise text-label-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
              <p
                className={`text-body-sm mt-2 ${
                  status === 'error'
                    ? 'text-warning-container'
                    : status === 'success'
                      ? 'text-light-turquoise'
                      : 'text-light-on-primary/75'
                }`}
              >
                {status === 'error'
                  ? 'Please enter a valid email address.'
                  : status === 'success'
                    ? 'Subscribed! Check your inbox for Kenyan Coast inspiration.'
                    : 'We respect your privacy. Unsubscribe at any time.'}
              </p>
            </div>
          </div>

          {/* Bottom Footer Bar */}
          <div className="pt-6 border-t border-light-on-primary/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-body-sm text-light-on-primary/75">
            <span>© 2026 Pwani Eco. All rights reserved.</span>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => onOpenModal('about')}
                className="hover:text-turquoise transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('about')}
                className="hover:text-turquoise transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('about')}
                className="hover:text-turquoise transition-colors cursor-pointer"
              >
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
