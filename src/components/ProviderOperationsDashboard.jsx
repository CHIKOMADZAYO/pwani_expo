import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  acceptProviderAllocation,
  createProviderAvailability,
  declineProviderAllocation,
  listProviderAllocations,
  listProviderAvailability,
} from '../services/appApi.js';

const DESTINATIONS = ['Mombasa', 'Diani', 'Watamu', 'Malindi', 'Kilifi', 'Lamu'];

function localDateTimeValue(date) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 16);
}

function initialWindow() {
  const start = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
  start.setHours(9, 0, 0, 0);
  const end = new Date(start.getTime() + 8 * 60 * 60 * 1000);
  return { startsAt: localDateTimeValue(start), endsAt: localDateTimeValue(end) };
}

export function ProviderOperationsDashboard({ user, onGoHome }) {
  const categoryOptions = useMemo(() => {
    const options = [];
    if (user?.roles?.includes('boat_captain')) {
      options.push({ value: 'boat_operator', label: 'Marine tourism operator' });
    }
    if (user?.roles?.includes('guide')) {
      options.push({ value: 'tour_guide', label: 'Tour guide' });
    }
    return options;
  }, [user]);
  const defaults = initialWindow();
  const [availability, setAvailability] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [serviceCategory, setServiceCategory] = useState(categoryOptions[0]?.value ?? 'boat_operator');
  const [homeDestination, setHomeDestination] = useState('Diani');
  const [serviceAreas, setServiceAreas] = useState(['Diani']);
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [startsAt, setStartsAt] = useState(defaults.startsAt);
  const [endsAt, setEndsAt] = useState(defaults.endsAt);
  const [capacity, setCapacity] = useState(4);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [workingId, setWorkingId] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const refresh = useCallback(async () => {
    const [nextAvailability, nextRecommendations] = await Promise.all([
      listProviderAvailability(),
      listProviderAllocations(),
    ]);
    setAvailability(nextAvailability);
    setRecommendations(nextRecommendations);
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([listProviderAvailability(), listProviderAllocations()])
      .then(([nextAvailability, nextRecommendations]) => {
        if (!active) return;
        setAvailability(nextAvailability);
        setRecommendations(nextRecommendations);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!categoryOptions.some((option) => option.value === serviceCategory) && categoryOptions[0]) {
      setServiceCategory(categoryOptions[0].value);
    }
  }, [categoryOptions, serviceCategory]);

  const toggleServiceArea = (destination) => {
    setServiceAreas((previous) => {
      const next = previous.includes(destination)
        ? previous.filter((item) => item !== destination)
        : [...previous, destination];
      if (homeDestination && !next.includes(homeDestination)) next.push(homeDestination);
      return next;
    });
  };

  const handleHomeDestination = (destination) => {
    setHomeDestination(destination);
    setServiceAreas((previous) => previous.includes(destination) ? previous : [...previous, destination]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setNotice('');
    if (!categoryOptions.length) {
      setError('An active guide or boat captain role is required to publish availability.');
      return;
    }
    if (!serviceAreas.includes(homeDestination)) {
      setError('Include your home destination in the service areas you select.');
      return;
    }
    setSaving(true);
    try {
      await createProviderAvailability({
        service_category: serviceCategory,
        home_destination: homeDestination,
        latitude: Number(latitude),
        longitude: Number(longitude),
        service_areas: serviceAreas,
        starts_at: new Date(startsAt).toISOString(),
        ends_at: new Date(endsAt).toISOString(),
        capacity: Number(capacity),
      });
      setNotice('Availability saved. Administrators may consider this window for a proposed allocation.');
      await refresh();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const handleResponse = async (recommendation, accept) => {
    setWorkingId(recommendation.id);
    setError('');
    try {
      if (accept) await acceptProviderAllocation(recommendation.id);
      else await declineProviderAllocation(recommendation.id);
      await refresh();
      setNotice(accept ? 'Allocation accepted and sent for administrator approval.' : 'Allocation declined.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setWorkingId(null);
    }
  };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 lg:px-6">
      <button type="button" onClick={onGoHome} className="mb-3 text-sm font-medium text-light-primary hover:underline">← Back to Pwani Eco</button>
      <p className="text-sm font-semibold uppercase tracking-wider text-light-secondary">Provider workspace</p>
      <h1 className="mt-1 font-headline text-3xl font-semibold text-light-on-surface">Availability and allocations</h1>
      <p className="mt-2 max-w-3xl text-sm text-light-on-surface-variant">Share when and where you can work. You control whether to accept any suggested allocation.</p>

      {error && <div role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</div>}
      {notice && <div role="status" className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">{notice}</div>}

      <div className="mt-7 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-xl border border-light-outline-variant bg-light-surface p-5">
          <h2 className="text-lg font-semibold text-light-on-surface">Declare an available window</h2>
          <p className="mt-1 text-sm text-light-on-surface-variant">Only destinations you select can be considered for matching.</p>
          <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-light-on-surface">
              Service
              <select value={serviceCategory} onChange={(event) => setServiceCategory(event.target.value)} required>
                {categoryOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-light-on-surface">
              Home destination
              <select value={homeDestination} onChange={(event) => handleHomeDestination(event.target.value)}>
                {DESTINATIONS.map((destination) => <option key={destination}>{destination}</option>)}
              </select>
            </label>
            <fieldset className="rounded-lg border border-light-outline-variant p-3">
              <legend className="px-1 text-sm font-medium text-light-on-surface">Destinations you consent to serve</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {DESTINATIONS.map((destination) => (
                  <label key={destination} className="flex items-center gap-2 text-sm text-light-on-surface">
                    <input type="checkbox" checked={serviceAreas.includes(destination)} onChange={() => toggleServiceArea(destination)} />
                    {destination}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5 text-sm font-medium text-light-on-surface">Latitude<input type="number" min="-90" max="90" step="0.000001" value={latitude} onChange={(event) => setLatitude(event.target.value)} required /></label>
              <label className="flex flex-col gap-1.5 text-sm font-medium text-light-on-surface">Longitude<input type="number" min="-180" max="180" step="0.000001" value={longitude} onChange={(event) => setLongitude(event.target.value)} required /></label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5 text-sm font-medium text-light-on-surface">Available from<input type="datetime-local" value={startsAt} onChange={(event) => setStartsAt(event.target.value)} required /></label>
              <label className="flex flex-col gap-1.5 text-sm font-medium text-light-on-surface">Available until<input type="datetime-local" value={endsAt} onChange={(event) => setEndsAt(event.target.value)} required /></label>
            </div>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-light-on-surface">
              Guest capacity
              <input type="number" min="1" max="99" value={capacity} onChange={(event) => setCapacity(event.target.value)} required />
            </label>
            <button type="submit" disabled={saving || !categoryOptions.length} className="rounded-lg bg-light-primary px-4 py-2.5 text-sm font-semibold text-light-on-primary disabled:cursor-not-allowed disabled:opacity-60">
              {saving ? 'Saving…' : 'Save availability'}
            </button>
          </form>
        </section>

        <div className="flex flex-col gap-6">
          <section className="rounded-xl border border-light-outline-variant bg-light-surface p-5">
            <h2 className="text-lg font-semibold text-light-on-surface">Your availability windows</h2>
            {loading ? <p className="mt-4 text-sm text-light-on-surface-variant">Loading…</p> : availability.length === 0 ? <p className="mt-4 text-sm text-light-on-surface-variant">No windows declared yet.</p> : (
              <div className="mt-4 flex flex-col gap-3">
                {availability.map((item) => (
                  <article key={item.id} className="rounded-lg border border-light-outline-variant bg-soft-grey/50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold text-light-on-surface">{item.home_destination} · {item.capacity} guests</h3>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.is_available ? 'bg-emerald-100 text-emerald-900' : 'bg-light-secondary-container text-light-on-secondary-container'}`}>{item.is_available ? 'Available' : 'Reserved'}</span>
                    </div>
                    <p className="mt-2 text-sm text-light-on-surface-variant">{new Date(item.starts_at).toLocaleString()} – {new Date(item.ends_at).toLocaleString()}</p>
                    <p className="mt-1 text-sm text-light-on-surface-variant">May serve: {item.service_areas.join(', ')}</p>
                    <p className="mt-1 text-xs text-light-on-surface-variant">Location: {item.latitude}, {item.longitude}</p>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-xl border border-light-outline-variant bg-light-surface p-5">
            <h2 className="text-lg font-semibold text-light-on-surface">Proposed allocations</h2>
            {recommendations.length === 0 ? <p className="mt-4 text-sm text-light-on-surface-variant">No proposals yet.</p> : (
              <div className="mt-4 flex flex-col gap-3">
                {recommendations.map((item) => (
                  <article key={item.id} className="rounded-lg border border-light-outline-variant p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-light-on-surface">{item.target_destination} · {item.recommended_capacity} guest places</h3>
                        <p className="mt-1 text-sm text-light-on-surface-variant">Departure {new Date(item.target_departure_at).toLocaleString()}</p>
                        <p className="mt-1 text-sm text-light-on-surface-variant">Approx. {item.distance_km} km straight-line distance</p>
                        <p className="mt-1 text-xs capitalize text-light-on-surface-variant">Status: {item.status.replaceAll('_', ' ')}</p>
                      </div>
                      {item.status === 'proposed' && (
                        <div className="flex gap-2">
                          <button type="button" disabled={workingId === item.id} onClick={() => void handleResponse(item, true)} className="rounded-md bg-light-primary px-3 py-2 text-sm font-semibold text-light-on-primary disabled:opacity-60">Accept</button>
                          <button type="button" disabled={workingId === item.id} onClick={() => void handleResponse(item, false)} className="rounded-md border border-error px-3 py-2 text-sm font-semibold text-error disabled:opacity-60">Decline</button>
                        </div>
                      )}
                    </div>
                    {item.history?.length > 0 && <p className="mt-3 border-t border-light-outline-variant pt-2 text-xs text-light-on-surface-variant">History: {item.history.map((entry) => entry.action.replaceAll('_', ' ')).join(' → ')}</p>}
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
