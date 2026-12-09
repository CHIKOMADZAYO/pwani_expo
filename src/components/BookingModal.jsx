import { FormEvent, useEffect, useState } from 'react';
import { signInWithGoogle } from '../firebase.js';
import { createBookingRecord } from '../services/firestoreService.js';
import { initiateMpesaPayment } from '../services/paymentApi.js';

const INSURANCE_NOTICE =
  "Passenger accident insurance is included for this trip. Ask your operator for the applicable policy terms, coverage limits, exclusions, and claims instructions before departure. Coverage is subject to the insurer's policy.";

export function BookingModal({ selection, user, onClose }) {
  const [guestName, setGuestName] = useState((user && user.displayName) || '');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState((user && user.email) || '');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('mpesa_deposit');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (user) {
      setGuestName((prev) => prev || (user.displayName || ''));
      setGuestEmail((prev) => prev || (user.email || ''));
    }
  }, [user]);

  useEffect(() => {
    setConfirmation(null);
    setError(null);
  }, [selection]);

  if (!selection) return null;

  const depositAmount =
    paymentMethod === 'mpesa_deposit'
      ? Math.round(selection.totalPrice * 0.2)
      : 0;

  const handleGoogleSignIn = async () => {
    setError(null);
    try {
      await signInWithGoogle();
    } catch {
      setError('Google sign-in was cancelled or blocked. Please allow the popup to save your trip.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setError('Please sign in with Google first so we can save your booking confirmation.');
      return;
    }

    if (
      !guestName.trim() ||
      guestPhone.trim().length < 6 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())
    ) {
      setError('Please enter your full name, valid phone/M-Pesa number, and email address.');
      return;
    }

    setSubmitting(true);
    setError(null);

    const refCode = `PG-${Math.floor(100000 + Math.random() * 900000)}`;
    try {
      await createBookingRecord({
        userId: user.uid,
        reference: refCode,
        boatId: selection.boat.id,
        boatTitle: selection.boat.title,
        location: selection.boat.locationDisplay,
        date: selection.date,
        departureTime: selection.departureTime,
        guests: selection.guests,
        totalPrice: selection.totalPrice,
        depositAmount,
        paymentMethod,
        paymentStatus:
          paymentMethod === 'mpesa_deposit'
            ? 'pending_payment_verification'
            : 'pending_pier_payment',
        guestName: guestName.trim(),
        guestPhone: guestPhone.trim(),
        guestEmail: guestEmail.trim(),
        notes: notes.trim(),
        operatorName: selection.boat.operator.name,
      });

      if (paymentMethod === 'mpesa_deposit') {
        try {
          await initiateMpesaPayment({
            amount: depositAmount,
            phoneNumber: guestPhone.trim(),
            reference: refCode,
          });
          setConfirmation({
            reference: refCode,
            depositAmount,
            paymentMethod,
          });
        } catch (paymentError) {
          setConfirmation({
            reference: refCode,
            depositAmount,
            paymentMethod,
            paymentError: paymentError.message,
          });
        }
      } else {
        setConfirmation({
          reference: refCode,
          depositAmount,
          paymentMethod,
        });
      }
    } catch {
      setError('Could not save your booking right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/60 p-4 overflow-y-auto"
    >
      <div className="bg-light-surface rounded-lg border border-light-outline-variant shadow-xl w-full max-w-lg overflow-hidden my-auto">
        <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between gap-4">
          <h2 id="booking-modal-title" className="font-headline text-headline-sm text-light-on-surface">
            {confirmation
              ? 'Booking Request Sent'
              : 'Complete Your Boat Booking'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-9 h-9 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {confirmation ? (
          <div className="p-6 flex flex-col gap-5">
            <div
              className={`p-4 rounded-md flex items-start gap-3 ${
                confirmation.paymentError
                  ? 'bg-error-container text-on-error-container'
                  : 'bg-success-container text-on-success-container'
              }`}
            >
              <span
                className={`material-symbols-outlined text-headline-md shrink-0 ${
                  confirmation.paymentError ? 'text-error' : 'text-success'
                }`}
                aria-hidden="true"
              >
                {confirmation.paymentError ? 'warning' : 'check_circle'}
              </span>
              <div>
                <p className="font-title text-title-sm">
                  Reference {confirmation.reference}
                </p>
                <p className="text-body-sm mt-0.5">
                  {confirmation.paymentMethod === 'mpesa_deposit'
                    ? confirmation.paymentError
                      ? `Your booking was saved, but we could not confirm the M-Pesa prompt: ${confirmation.paymentError} Please contact ${selection.boat.operator.name} before retrying.`
                      : `An M-Pesa prompt for KES ${confirmation.depositAmount.toLocaleString()} was sent to your phone. Enter your M-Pesa PIN to approve it. Payment is pending Safaricom confirmation; ${selection.boat.operator.name} will follow up.`
                    : `Your request has been saved and sent to ${selection.boat.operator.name}. You can message the captain anytime from My Trips.`}
                </p>
              </div>
            </div>

            <div className="p-3 rounded-md border border-success/30 bg-success-container text-on-success-container text-body-sm flex items-start gap-2">
              <span className="material-symbols-outlined text-success" aria-hidden="true">
                health_and_safety
              </span>
              <p>
                <span className="font-title">Accident insurance included: </span>
                {INSURANCE_NOTICE}
              </p>
            </div>

            <div className="p-4 rounded-md border border-light-outline-variant flex flex-col gap-2 text-body-md">
              <div className="flex justify-between gap-4">
                <span className="text-light-on-surface-variant">Vessel</span>
                <span className="font-title text-light-on-surface text-right">{selection.boat.title}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-light-on-surface-variant">Pier</span>
                <span className="text-light-on-surface text-right">{selection.boat.departurePier}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-light-on-surface-variant">Date &amp; Time</span>
                <span className="text-light-on-surface text-right tabular-nums">
                  {selection.date} · {selection.departureTime}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-light-on-surface-variant">Passengers</span>
                <span className="text-light-on-surface tabular-nums">{selection.guests} guests</span>
              </div>
              <div className="flex justify-between gap-4 pt-2 border-t border-light-outline-variant">
                <span className="font-title text-light-on-surface">Total Price</span>
                <span className="font-title text-title-md text-light-primary tabular-nums">
                  KES {selection.totalPrice.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-lg transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
            <div className="p-4 rounded-md bg-soft-grey border border-light-outline-variant flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-title text-title-sm text-light-on-surface">
                  {selection.boat.title}
                </span>
                <span className="font-title text-title-sm text-light-primary tabular-nums shrink-0">
                  KES {selection.totalPrice.toLocaleString()}
                </span>
              </div>
              <span className="text-body-sm text-light-on-surface-variant">
                {selection.date} · {selection.departureTime} · {selection.guests}{' '}
                {selection.guests === 1 ? 'passenger' : 'passengers'}
              </span>
            </div>

            <div className="p-3 rounded-md border border-success/30 bg-success-container text-on-success-container text-body-sm flex items-start gap-2">
              <span className="material-symbols-outlined text-success" aria-hidden="true">
                health_and_safety
              </span>
              <p>
                <span className="font-title">Accident insurance included: </span>
                {INSURANCE_NOTICE}
              </p>
            </div>

            {!user && (
              <div className="p-4 rounded-md border border-light-primary/30 bg-light-secondary-container flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-body-sm text-light-on-secondary-container">
                  Sign in with Google to save your booking, deposit receipt, and captain messages.
                </p>
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary text-label-md whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Sign in with Google
                </button>
              </div>
            )}

            {error && (
              <p className="p-3 rounded-md bg-error-container text-on-error-container text-body-sm">
                {error}
              </p>
            )}

            <div>
              <span className="block text-label-md text-light-on-surface mb-2">
                Payment option
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('mpesa_deposit')}
                  className={`p-3 rounded-md border text-left transition-colors cursor-pointer ${
                    paymentMethod === 'mpesa_deposit'
                      ? 'border-light-primary bg-light-secondary-container'
                      : 'border-light-outline-variant hover:border-light-primary/60'
                  }`}
                >
                  <span className="font-title text-title-sm text-light-on-surface block">
                    M-Pesa 20% Deposit
                  </span>
                  <span className="text-body-sm text-light-primary tabular-nums">
                    20% deposit · Operator verification required
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('pay_at_pier')}
                  className={`p-3 rounded-md border text-left transition-colors cursor-pointer ${
                    paymentMethod === 'pay_at_pier'
                      ? 'border-light-primary bg-light-secondary-container'
                      : 'border-light-outline-variant hover:border-light-primary/60'
                  }`}
                >
                  <span className="font-title text-title-sm text-light-on-surface block">
                    Pay at Pier
                  </span>
                  <span className="text-body-sm text-light-on-surface-variant">
                    Request slot · Pay KES {selection.totalPrice.toLocaleString()} on arrival
                  </span>
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="req-name" className="block text-label-md text-light-on-surface mb-1">
                Full name
              </label>
              <input
                id="req-name"
                type="text"
                required
                maxLength={100}
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Amina Hassan"
                className="w-full rounded-md border border-light-outline-variant px-3.5 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="req-phone" className="block text-label-md text-light-on-surface mb-1">
                  {paymentMethod === 'mpesa_deposit' ? 'M-Pesa Phone Number' : 'Phone / WhatsApp'}
                </label>
                <input
                  id="req-phone"
                  type="tel"
                  required
                  maxLength={30}
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+254 712 345 678"
                  className="w-full rounded-md border border-light-outline-variant px-3.5 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>
              <div>
                <label htmlFor="req-email" className="block text-label-md text-light-on-surface mb-1">
                  Email address
                </label>
                <input
                  id="req-email"
                  type="email"
                  required
                  maxLength={160}
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-light-outline-variant px-3.5 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                />
              </div>
            </div>

            <div>
              <label htmlFor="req-notes" className="block text-label-md text-light-on-surface mb-1">
                Hotel pickup or special requests (optional)
              </label>
              <textarea
                id="req-notes"
                rows={2}
                maxLength={400}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Dietary notes, child life jacket sizes, or resort pickup..."
                className="w-full rounded-md border border-light-outline-variant px-3.5 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-md border border-light-outline-variant text-label-lg text-light-on-surface hover:bg-soft-grey transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || !user}
                className={`flex-1 py-2.5 px-5 rounded-md bg-light-primary text-light-on-primary text-label-lg transition-colors ${
                  submitting || !user
                    ? 'opacity-60 cursor-not-allowed'
                    : 'hover:bg-light-on-primary-container cursor-pointer'
                }`}
              >
                {submitting
                  ? 'Saving...'
                  : paymentMethod === 'mpesa_deposit'
                    ? `Request M-Pesa Deposit (KES ${depositAmount.toLocaleString()})`
                    : 'Submit Booking Request'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
