import { FormEvent, useState } from 'react';
import { DestinationName } from '../data/boats';

interface ContactPageViewProps {
  onGoHome: () => void;
  onGoExplore: () => void;
  onSelectDestination: (dest: DestinationName) => void;
}

const PIER_DESKS: {
  hub: DestinationName;
  pier: string;
  hours: string;
  phone: string;
}[] = [
  {
    hub: 'Diani',
    pier: 'Diani South Pier & Shimoni Jetty',
    hours: '06:30 – 19:00 EAT',
    phone: '+254 712 345 601',
  },
  {
    hub: 'Watamu',
    pier: 'Turtle Bay Jetty & Mida Creek',
    hours: '07:00 – 18:30 EAT',
    phone: '+254 712 345 602',
  },
  {
    hub: 'Mombasa',
    pier: 'Jomo Kenyatta Public Beach (Nyali)',
    hours: '07:00 – 18:30 EAT',
    phone: '+254 712 345 603',
  },
  {
    hub: 'Kilifi',
    pier: 'Kilifi Boatyard Marina',
    hours: '06:00 – 18:30 EAT',
    phone: '+254 712 345 604',
  },
  {
    hub: 'Lamu',
    pier: 'Shela Village Waterfront',
    hours: '07:00 – 19:00 EAT',
    phone: '+254 712 345 605',
  },
];

export function ContactPageView({
  onGoHome,
  onGoExplore,
  onSelectDestination,
}: ContactPageViewProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Charter & Group Booking');
  const [destination, setDestination] = useState<'General' | DestinationName>('General');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedMsg.length < 10) {
      setError('Please include a brief message (at least 10 characters) so our desk can assist you.');
      return;
    }

    setError(null);
    const refCode = `PE-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <main className="flex-1 bg-light-surface">
      {/* Page Header */}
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
            <span className="text-light-on-surface">Contact Us</span>
          </nav>

          <div className="max-w-2xl">
            <p className="text-label-md text-light-primary mb-1.5">
              Coastal Support Desk
            </p>
            <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              Get in Touch With Pwani Eco
            </h1>
            <p className="text-body-lg text-light-on-surface-variant mt-2.5">
              Questions about tide schedules, private group charters, marine park fees, or listing your boat? Message our coastal coordination team directly.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Form & Pier Desks */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-light-surface rounded-lg border border-light-outline-variant p-6 lg:p-8">
            <h2 className="font-headline text-headline-sm text-light-on-surface mb-1">
              Send a Coastal Inquiry
            </h2>
            <p className="text-body-md text-light-on-surface-variant mb-6">
              Our Diani, Mombasa, Watamu, Kilifi, and Lamu coordinators respond within 2 hours during daylight operating hours.
            </p>

            {submittedRef ? (
              <div className="p-6 rounded-lg bg-success-container text-on-success-container flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    check_circle
                  </span>
                  <h3 className="font-title text-title-lg">Message Received</h3>
                </div>
                <p className="text-body-md">
                  Thank you, {fullName.trim()}. Your inquiry regarding{' '}
                  <span className="font-semibold">{topic}</span> ({destination}) has been logged under reference{' '}
                  <span className="font-mono font-semibold">{submittedRef}</span>. We will reply to{' '}
                  <span className="font-semibold">{email.trim()}</span>.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 rounded-md bg-light-surface text-on-success-container border border-on-success-container/25 text-label-md cursor-pointer"
                  >
                    Send Another Message
                  </button>
                  <button
                    type="button"
                    onClick={onGoExplore}
                    className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary text-label-md cursor-pointer"
                  >
                    Explore Boats
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                {error && (
                  <p className="p-3 rounded-md bg-error-container text-on-error-container text-body-sm">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-label-md text-light-on-surface mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={100}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Amina Hassan"
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-label-md text-light-on-surface mb-1"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-label-md text-light-on-surface mb-1"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      maxLength={30}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+254 7XX XXX XXX"
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-label-md text-light-on-surface mb-1"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                    >
                      <option value="Charter & Group Booking">Charter &amp; Group Booking</option>
                      <option value="Existing Booking Support">Existing Booking Support</option>
                      <option value="Eco-Tour & Reef Guides">Eco-Tour &amp; Reef Guides</option>
                      <option value="List Your Vessel">List Your Vessel</option>
                      <option value="General Question">General Question</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-dest"
                      className="block text-label-md text-light-on-surface mb-1"
                    >
                      Coastal Hub
                    </label>
                    <select
                      id="contact-dest"
                      value={destination}
                      onChange={(e) =>
                        setDestination(e.target.value as 'General' | DestinationName)
                      }
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                    >
                      <option value="General">All Coast / General</option>
                      <option value="Diani">Diani Beach</option>
                      <option value="Mombasa">Mombasa</option>
                      <option value="Watamu">Watamu</option>
                      <option value="Kilifi">Kilifi</option>
                      <option value="Lamu">Lamu</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-label-md text-light-on-surface mb-1"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    maxLength={800}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share preferred travel dates, group size, pier location, or any special requests..."
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-body-sm text-light-on-surface-variant">
                    Direct email: hello@pwanigo.co.ke
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Direct Contact & Regional Pier Desks */}
          <aside className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-6 rounded-lg border border-light-outline-variant bg-soft-grey/50 flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Direct Operations Desk
              </h2>
              <div className="flex flex-col gap-3 text-body-md">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">
                    mail
                  </span>
                  <div>
                    <p className="text-label-md text-light-on-surface-variant">Email</p>
                    <a
                      href="mailto:hello@pwanigo.co.ke"
                      className="text-light-on-surface hover:text-light-primary font-medium"
                    >
                      hello@pwanigo.co.ke
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">
                    call
                  </span>
                  <div>
                    <p className="text-label-md text-light-on-surface-variant">
                      Coast Dispatch Line
                    </p>
                    <p className="font-mono text-mono-md text-light-on-surface tabular-nums">
                      +254 712 345 678
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">
                    schedule
                  </span>
                  <div>
                    <p className="text-label-md text-light-on-surface-variant">
                      Operating Hours
                    </p>
                    <p className="text-light-on-surface">
                      Daily, 06:30 – 19:30 East Africa Time (EAT)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-lg border border-light-outline-variant bg-light-surface flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Harbour &amp; Pier Desks
              </h2>
              <div className="divide-y divide-light-outline-variant">
                {PIER_DESKS.map((desk) => (
                  <div
                    key={desk.hub}
                    className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectDestination(desk.hub)}
                        className="font-title text-title-sm text-light-primary hover:underline cursor-pointer"
                      >
                        {desk.hub}
                      </button>
                      <p className="text-body-sm text-light-on-surface">{desk.pier}</p>
                      <p className="text-body-sm text-light-on-surface-variant">
                        {desk.hours}
                      </p>
                    </div>
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums shrink-0">
                      {desk.phone}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
