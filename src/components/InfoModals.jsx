import { useEffect, useState } from 'react';
import { COASTAL_GUIDES } from '../data/boats.js';
import { login, registerAccount } from '../services/authApi.js';
import {
  acceptBooking,
  cancelBooking,
  completeBooking,
  listGuideInquiries,
  rejectBooking,
  sendBookingMessage,
  submitGuideInquiry,
  submitProviderApplication,
} from '../services/appApi.js';
import { initiateMpesaPayment } from '../services/paymentApi.js';

const DESTINATION_CARDS = [
  {
    name: 'Diani',
    tagline: 'South Coast Coral Reefs & Wasini Channel',
    highlights: 'Sunset dhows, Kisite Marine Park snorkelling, sandbank excursions',
  },
  {
    name: 'Watamu',
    tagline: 'Blue Lagoon & Mida Creek Mangroves',
    highlights: 'Private lagoon motorboats, green turtle reefs, mangrove sunset sails',
  },
  {
    name: 'Mombasa',
    tagline: 'Nyali Reef & Historic Harbour Waters',
    highlights: 'Family glass-bottom coral boats, Tudor Creek evening cruises',
  },
  {
    name: 'Kilifi',
    tagline: 'Deep Creek & Pelagic Offshore Banks',
    highlights: 'Sport fishing charters for sailfish, wahoo, and yellowfin tuna',
  },
  {
    name: 'Lamu',
    tagline: 'Shela Channel & UNESCO Archipelago',
    highlights: 'Traditional wind-powered jahazi dhows and island-hopping sails',
  },
];

export function InfoModals({
  activeModal,
  user,
  onClose,
  onOpenModal,
  onAuthenticated,
  onSelectDestination,
  bookings,
  onRefresh,
}) {
  const [guideFilter, setGuideFilter] = useState('all');
  const [requestedGuideIds, setRequestedGuideIds] = useState([]);
  const [authError, setAuthError] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [providerSubmitted, setProviderSubmitted] = useState(false);
  const [providerBusiness, setProviderBusiness] = useState('');
  const [providerLocation, setProviderLocation] = useState('Diani');
  const [providerContact, setProviderContact] = useState('');
  const [providerRole, setProviderRole] = useState('boat_captain');
  const [providerError, setProviderError] = useState(null);
  const [guideError, setGuideError] = useState(null);

  const [messageDrafts, setMessageDrafts] = useState({});
  const [savingBookingId, setSavingBookingId] = useState(null);
  const [bookingError, setBookingError] = useState(null);
  const [paymentMessage, setPaymentMessage] = useState(null);

  useEffect(() => {
    let active = true;
    if (!user) {
      setRequestedGuideIds([]);
      return () => {
        active = false;
      };
    }
    listGuideInquiries()
      .then((inquiries) => {
        if (active) setRequestedGuideIds(inquiries.map((inquiry) => inquiry.guide_id));
      })
      .catch((error) => {
        if (active) setGuideError(error.message);
      });
    return () => {
      active = false;
    };
  }, [user]);

  if (!activeModal) return null;

  const filteredGuides = COASTAL_GUIDES.filter(
    (g) => guideFilter === 'all' || g.destination === guideFilter
  );

  const handleEmailAuth = async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      const authenticatedUser =
        authMode === 'signup'
          ? await registerAccount({ email, password })
          : await login(email, password);
      onAuthenticated(authenticatedUser);
      setPassword('');
      onClose();
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRequestGuide = async (guide) => {
    if (!user) {
      onOpenModal('auth');
      return;
    }
    try {
      await submitGuideInquiry(guide);
      setRequestedGuideIds((prev) =>
        prev.includes(guide.id) ? prev : [...prev, guide.id]
      );
    } catch (error) {
      setGuideError(error.message);
    }
  };

  const handleProviderSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setProviderError('Please sign in first to submit your operator listing.');
      return;
    }
    if (!providerBusiness.trim() || providerContact.trim().length < 3) {
      setProviderError('Enter your operator name and contact phone or email.');
      return;
    }
    setProviderError(null);
    try {
      await submitProviderApplication({
        business_name: providerBusiness,
        location: providerLocation,
        contact_info: providerContact,
        requested_role: providerRole,
      });
      setProviderSubmitted(true);
    } catch (error) {
      setProviderError(error.message);
    }
  };

  const handleSendMessage = async (bookingId) => {
    const msg = (messageDrafts[bookingId] || '').trim();
    if (!msg) return;
    setSavingBookingId(bookingId);
    try {
      await sendBookingMessage(bookingId, msg);
      setMessageDrafts((prev) => ({ ...prev, [bookingId]: '' }));
      await onRefresh();
    } catch (error) {
      setBookingError(error.message);
    } finally {
      setSavingBookingId(null);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    setSavingBookingId(bookingId);
    try {
      await cancelBooking(bookingId);
      await onRefresh();
    } catch (error) {
      setBookingError(error.message);
    } finally {
      setSavingBookingId(null);
    }
  };

  const handleProviderBookingAction = async (bookingId, action) => {
    setSavingBookingId(bookingId);
    setBookingError(null);
    try {
      await action(bookingId);
      await onRefresh();
    } catch (error) {
      setBookingError(error.message);
    } finally {
      setSavingBookingId(null);
    }
  };

  const handleStartPayment = async (booking) => {
    setSavingBookingId(booking.id);
    setBookingError(null);
    setPaymentMessage(null);
    try {
      await initiateMpesaPayment(booking.id);
      setPaymentMessage(`M-Pesa prompt sent for booking ${booking.reference}.`);
      await onRefresh();
    } catch (error) {
      setBookingError(error.message);
    } finally {
      setSavingBookingId(null);
    }
  };

  const modalTitleMap = {
    guides: 'Verified Coastal Tour Guides',
    destinations: 'Kenyan Coast Destinations',
    about: 'How PwaniGo Works',
    provider: 'Become a PwaniGo Operator or Guide',
    auth: 'Sign In to PwaniGo',
    bookings: 'Your Saved Trips & Captain Messages',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/60 p-4 overflow-y-auto"
    >
      <div className="bg-light-surface rounded-lg border border-light-outline-variant shadow-xl w-full max-w-2xl overflow-hidden my-auto">
        <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between gap-4">
          <h2 id="info-modal-title" className="font-headline text-headline-sm text-light-on-surface">
            {modalTitleMap[activeModal]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {activeModal === 'guides' && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-body-md text-light-on-surface-variant">
                  Pair your boat charter with a licensed local guide for reef ecology or Swahili heritage tours.
                </p>
                <select
                  aria-label="Filter guides by destination"
                  value={guideFilter}
                  onChange={(e) => setGuideFilter(e.target.value)}
                  className="rounded-md border border-light-outline-variant px-3 py-1.5 text-body-md text-light-on-surface"
                >
                  <option value="all">All Locations</option>
                  <option value="Diani">Diani</option>
                  <option value="Mombasa">Mombasa</option>
                  <option value="Watamu">Watamu</option>
                  <option value="Lamu">Lamu</option>
                </select>
              </div>
              <div className="p-3 rounded-md border border-success/30 bg-success-container text-on-success-container text-body-sm flex items-start gap-2">
                <span className="material-symbols-outlined text-success" aria-hidden="true">
                  health_and_safety
                </span>
                <p>
                  <span className="font-title">Accident insurance included: </span>
                  Passenger accident insurance is included for booked tours and boat rides. Before your trip, ask the guide or operator for the applicable policy terms, coverage limits, exclusions, and claims instructions. Coverage is subject to the insurer's policy.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredGuides.map((guide) => {
                  const isRequested = requestedGuideIds.includes(guide.id);
                  return (
                    <div
                      key={guide.id}
                      className="p-4 rounded-lg border border-light-outline-variant flex flex-col justify-between gap-3"
                    >
                      <div className="relative aspect-[4/5] mb-3 overflow-hidden">
                        <img
                          src={guide.image}
                          alt={guide.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-title text-title-md text-light-on-surface">
                            {guide.name}
                          </span>
                          <span className="text-label-md text-warning tabular-nums">
                            {guide.rating.toFixed(1)} ★
                          </span>
                        </div>
                        <p className="text-body-sm text-light-primary font-medium">
                          {guide.destination} · {guide.tripsCompleted} trips
                        </p>
                        <p className="text-body-sm text-light-on-surface-variant mt-1.5">
                          {guide.specialty}
                        </p>
                        <p className="text-body-sm text-light-on-surface-variant mt-1">
                          Languages: {guide.languages}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                        <span className="font-title text-title-sm text-light-on-surface tabular-nums">
                          KES {guide.ratePerDay.toLocaleString()}/day
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRequestGuide(guide)}
                          className={`px-3 py-1.5 rounded-md text-label-md transition-colors cursor-pointer ${
                            isRequested
                              ? 'bg-success-container text-on-success-container'
                              : 'bg-light-primary text-light-on-primary hover:bg-light-on-primary-container'
                          }`}
                        >
                          {isRequested ? 'Inquiry Sent' : user ? 'Request Guide' : 'Sign in to Request'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeModal === 'destinations' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DESTINATION_CARDS.map((dest) => (
                <button
                  key={dest.name}
                  type="button"
                  onClick={() => {
                    onSelectDestination(dest.name);
                    onClose();
                  }}
                  className="text-left p-4 rounded-lg border border-light-outline-variant hover:border-light-primary hover:bg-light-secondary-container/40 transition-colors flex flex-col gap-1.5 cursor-pointer"
                >
                  <span className="font-title text-title-md text-light-primary">
                    {dest.name}
                  </span>
                  <span className="font-title text-title-sm text-light-on-surface">
                    {dest.tagline}
                  </span>
                  <span className="text-body-sm text-light-on-surface-variant">
                    {dest.highlights}
                  </span>
                </button>
              ))}
            </div>
          )}

          {activeModal === 'about' && (
            <div className="flex flex-col gap-5 text-body-md text-light-on-surface-variant">
              <p className="text-body-lg text-light-on-surface">
                PwaniGo connects travellers directly with licensed Kenyan coastal boat operators and certified local guides across Diani, Mombasa, Watamu, Kilifi, and Lamu.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-md border border-light-outline-variant">
                  <h3 className="font-title text-title-sm text-light-on-surface mb-1">
                    01. Compare Vessels
                  </h3>
                  <p className="text-body-sm">
                    Filter verified dhows, motorboats, glass-bottom cruisers, and offshore sport fishers by price, pier location, and capacity.
                  </p>
                </div>
                <div className="p-4 rounded-md border border-light-outline-variant">
                  <h3 className="font-title text-title-sm text-light-on-surface mb-1">
                    02. Instant Deposit or Request
                  </h3>
                  <p className="text-body-sm">
                    Confirm instantly with a 20% M-Pesa deposit or send a flexible request with transparent KES pricing.
                  </p>
                </div>
                <div className="p-4 rounded-md border border-light-outline-variant">
                  <h3 className="font-title text-title-sm text-light-on-surface mb-1">
                    03. Sail With Safety
                  </h3>
                  <p className="text-body-sm">
                    Message your captain directly from My Trips for pier coordinates, life jackets, and departure updates.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeModal === 'provider' && (
            <>
              {providerSubmitted ? (
                <div className="p-5 rounded-md bg-success-container text-on-success-container flex flex-col gap-2">
                  <p className="font-title text-title-md">Application Received</p>
                  <p className="text-body-md">
                    Thank you, {providerBusiness}. Your application for {providerLocation} has been saved and our coastal onboarding team will reach out to {providerContact} within 48 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleProviderSubmit} className="flex flex-col gap-4">
                  <p className="text-body-md text-light-on-surface-variant">
                    List your dhow, motorboat, fishing charter, or coastal guiding service on PwaniGo.
                  </p>
                  {!user && (
                    <div className="p-3.5 rounded-md border border-light-primary/30 bg-light-secondary-container flex items-center justify-between gap-3">
                      <span className="text-body-sm text-light-on-secondary-container">
                        Sign in to submit and track your application.
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenModal('auth')}
                        className="px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary text-label-md whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Sign in
                      </button>
                    </div>
                  )}
                  {providerError && (
                    <p className="p-3 rounded-md bg-error-container text-on-error-container text-body-sm">
                      {providerError}
                    </p>
                  )}
                  <div>
                    <label htmlFor="prov-biz" className="block text-label-md text-light-on-surface mb-1">
                      Operator or Guide Name
                    </label>
                    <input
                      id="prov-biz"
                      type="text"
                      required
                      maxLength={120}
                      value={providerBusiness}
                      onChange={(e) => setProviderBusiness(e.target.value)}
                      placeholder="e.g. Shela Sunset Sailings"
                      className="w-full rounded-md border border-light-outline-variant px-3.5 py-2 text-body-md"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label htmlFor="prov-role" className="block text-label-md text-light-on-surface mb-1">
                        Provider type
                      </label>
                      <select
                        id="prov-role"
                        value={providerRole}
                        onChange={(e) => setProviderRole(e.target.value)}
                        className="w-full rounded-md border border-light-outline-variant px-3.5 py-2 text-body-md"
                      >
                        <option value="boat_captain">Boat operator</option>
                        <option value="guide">Tour guide</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="prov-loc" className="block text-label-md text-light-on-surface mb-1">
                        Primary Pier / Town
                      </label>
                      <select
                        id="prov-loc"
                        value={providerLocation}
                        onChange={(e) => setProviderLocation(e.target.value)}
                        className="w-full rounded-md border border-light-outline-variant px-3.5 py-2 text-body-md"
                      >
                        <option value="Diani">Diani Beach</option>
                        <option value="Mombasa">Mombasa</option>
                        <option value="Watamu">Watamu</option>
                        <option value="Kilifi">Kilifi</option>
                        <option value="Lamu">Lamu</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="prov-contact" className="block text-label-md text-light-on-surface mb-1">
                        Phone or Email
                      </label>
                      <input
                        id="prov-contact"
                        type="text"
                        required
                        maxLength={120}
                        value={providerContact}
                        onChange={(e) => setProviderContact(e.target.value)}
                        placeholder="+254 700 000 000"
                        className="w-full rounded-md border border-light-outline-variant px-3.5 py-2 text-body-md"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={!user}
                    className={`py-2.5 px-5 rounded-md bg-light-primary text-light-on-primary text-label-lg transition-colors ${
                      !user
                        ? 'opacity-60 cursor-not-allowed'
                        : 'hover:bg-light-on-primary-container cursor-pointer'
                    }`}
                  >
                    Submit Provider Inquiry
                  </button>
                </form>
              )}
            </>
          )}

          {activeModal === 'auth' && (
            <div className="flex flex-col items-center text-center gap-4 max-w-md mx-auto py-4">
              <div className="w-12 h-12 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  sailing
                </span>
              </div>
              <div>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  {authMode === 'signup' ? 'Create account' : 'Sign in'}
                </h3>
                <p className="text-body-md text-light-on-surface-variant mt-1">
                  {authMode === 'signup'
                    ? 'Create an account to save bookings and captain messages.'
                    : 'Save boats, bookings & captain messages across devices.'}
                </p>
              </div>
              {authError && (
                <p role="alert" className="w-full p-3 rounded-md bg-error-container text-on-error-container text-body-sm">
                  {authError}
                </p>
              )}
              <form onSubmit={(e) => { e.preventDefault(); handleEmailAuth(); }} className="w-full flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={authLoading}
                  className="w-full rounded-md border border-light-outline-variant px-3.5 py-2 text-body-md"
                  required
                  autoComplete="email"
                />
                <input
                  type="password"
                  placeholder={authMode === 'signup' ? 'Create password' : 'Password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={authLoading}
                  minLength={authMode === 'signup' ? 8 : undefined}
                  className="w-full rounded-md border border-light-outline-variant px-3.5 py-2 text-body-md"
                  required
                  autoComplete={authMode === 'signup' ? 'new-password' : 'current-password'}
                />
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-3 px-5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {authMode === 'signup' ? 'person_add' : 'login'}
                  </span>
                  <span>{authLoading ? 'Processing...' : authMode === 'signup' ? 'Create account' : 'Sign in'}</span>
                </button>
              </form>
              <button
                type="button"
                disabled={authLoading}
                className="text-body-sm text-light-on-surface-variant cursor-pointer select-none disabled:opacity-60"
                onClick={() => {
                  setAuthMode(authMode === 'signin' ? 'signup' : 'signin');
                  setAuthError(null);
                  setPassword('');
                }}
              >
                {authMode === 'signin' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
              </button>
            </div>
          )}

          {activeModal === 'bookings' && (
            <div className="flex flex-col gap-4">
              {bookingError && (
                <p role="alert" className="p-3 rounded-md bg-error-container text-on-error-container text-body-sm">
                  {bookingError}
                </p>
              )}
              {paymentMessage && (
                <p role="status" className="p-3 rounded-md bg-success-container text-on-success-container text-body-sm">
                  {paymentMessage}
                </p>
              )}
              {!bookings || bookings.length === 0 ? (
                <p className="text-body-md text-light-on-surface-variant">
                  No bookings yet. Choose an experience to submit a booking request.
                </p>
              ) : (
                bookings.map((b) => {
                  const isOperator = user?.roles?.includes('boat_captain');
                  const isOwner = b.guestEmail === user?.email;
                  const canCancel =
                    isOwner &&
                    (b.status === 'requested' ||
                      (b.status === 'awaiting_payment' &&
                        b.paymentStatus !== 'awaiting_payment') ||
                      (b.status === 'confirmed' &&
                        b.paymentStatus === 'pending_pier_payment'));
                  const statusLabel = {
                    requested: isOperator ? 'Needs your decision' : 'Awaiting operator',
                    rejected: 'Declined',
                    awaiting_payment:
                      b.paymentStatus === 'failed'
                        ? 'Payment failed'
                        : b.paymentStatus === 'awaiting_payment'
                          ? 'Payment pending'
                          : 'Awaiting payment',
                    confirmed:
                      b.paymentStatus === 'paid' ? 'Confirmed · Paid' : 'Confirmed · Pay at pier',
                    cancelled: 'Cancelled',
                    completed: 'Completed',
                  }[b.status] || b.status;
                  return (
                    <div
                      key={b.id}
                      className="p-4 rounded-lg border border-light-outline-variant flex flex-col gap-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-mono-md text-light-primary">
                            {b.reference}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-label-sm ${
                              ['cancelled', 'rejected'].includes(b.status)
                                ? 'bg-error-container text-on-error-container'
                                : b.status === 'confirmed' || b.status === 'completed'
                                  ? 'bg-success-container text-on-success-container'
                                  : 'bg-warning-container text-on-warning-container'
                            }`}
                          >
                            {statusLabel}
                          </span>
                        </div>
                        <span className="font-title text-title-sm text-light-on-surface tabular-nums">
                          KES {Number(b.totalPrice).toLocaleString()}
                        </span>
                      </div>

                      <div>
                        <p className="font-title text-title-md text-light-on-surface">
                          {b.boatTitle}
                        </p>
                        <p className="text-body-sm text-light-on-surface-variant">
                          {b.date} · {b.departureTime} · {b.guests} guests · {b.operatorName}
                        </p>
                      </div>

                      {b.captainMessage && (
                        <div className="p-2.5 rounded bg-soft-grey text-body-sm text-light-on-surface">
                          <span className="font-semibold">Note to captain:</span> {b.captainMessage}
                        </div>
                      )}

                      {isOperator && b.status === 'requested' && (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            disabled={savingBookingId === b.id}
                            onClick={() => handleProviderBookingAction(b.id, acceptBooking)}
                            className="px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary text-label-md disabled:opacity-50"
                          >
                            Accept booking
                          </button>
                          <button
                            type="button"
                            disabled={savingBookingId === b.id}
                            onClick={() => handleProviderBookingAction(b.id, rejectBooking)}
                            className="px-3 py-1.5 rounded-md border border-error text-error text-label-md disabled:opacity-50"
                          >
                            Reject
                          </button>
                        </div>
                      )}

                      {isOperator && b.status === 'confirmed' && (
                        <button
                          type="button"
                          disabled={savingBookingId === b.id}
                          onClick={() => handleProviderBookingAction(b.id, completeBooking)}
                          className="self-start px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary text-label-md disabled:opacity-50"
                        >
                          Mark experience complete
                        </button>
                      )}

                      {isOwner &&
                        b.status === 'awaiting_payment' &&
                        b.paymentMethod === 'mpesa_deposit' &&
                        b.paymentStatus !== 'awaiting_payment' && (
                          <button
                            type="button"
                            disabled={savingBookingId === b.id}
                            onClick={() => handleStartPayment(b)}
                            className="self-start px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary text-label-md disabled:opacity-50"
                          >
                            {savingBookingId === b.id
                              ? 'Starting M-Pesa...'
                              : `Pay deposit (KES ${Number(b.depositAmount).toLocaleString()})`}
                          </button>
                        )}

                      {isOwner &&
                        !['cancelled', 'rejected', 'completed'].includes(b.status) && (
                          <div className="pt-2 border-t border-light-outline-variant flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              maxLength={400}
                              value={messageDrafts[b.id] ?? ''}
                              onChange={(e) =>
                                setMessageDrafts((prev) => ({ ...prev, [b.id]: e.target.value }))
                              }
                              placeholder="Message captain (e.g. pier pickup time)..."
                              className="flex-1 rounded-md border border-light-outline-variant px-3 py-1.5 text-body-sm"
                            />
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                disabled={savingBookingId === b.id || !(messageDrafts[b.id] || '').trim()}
                                onClick={() => handleSendMessage(b.id)}
                                className="px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary text-label-md hover:bg-light-on-primary-container disabled:opacity-50 cursor-pointer whitespace-nowrap"
                              >
                                Send Note
                              </button>
                              {canCancel && (
                                <button
                                  type="button"
                                  disabled={savingBookingId === b.id}
                                  onClick={() => handleCancelBooking(b.id)}
                                  className="px-3 py-1.5 rounded-md border border-error text-error text-label-md hover:bg-error-container/30 cursor-pointer whitespace-nowrap"
                                >
                                  Cancel
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
