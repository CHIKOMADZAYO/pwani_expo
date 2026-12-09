import { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  Map as GoogleMap,
  Pin,
} from '@vis.gl/react-google-maps';
import {
  getAIDemandForecast,
  getAIDemandOverview,
  getAIProviderMap,
} from '../services/appApi.js';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

function DemandMap({ markers }) {
  if (!MAPS_API_KEY) {
    return (
      <div className="flex h-full min-h-72 items-center justify-center rounded-xl bg-soft-grey p-6 text-center text-sm text-light-on-surface-variant">
        Add VITE_GOOGLE_MAPS_API_KEY to display the provider map. The destination demand summary remains available below.
      </div>
    );
  }

  return (
    <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']} language="en" region="KE">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: -3.65, lng: 39.85 }}
        defaultZoom={7}
        gestureHandling="cooperative"
        className="h-full min-h-72 w-full rounded-xl"
      >
        {markers.map((marker) => (
          <AdvancedMarker
            key={marker.experience_id}
            position={marker.coordinates}
            title={`${marker.title} · ${marker.destination}`}
          >
            <Pin background="#1D4ED8" borderColor="#FFFFFF" glyphColor="#FFFFFF" />
          </AdvancedMarker>
        ))}
      </GoogleMap>
    </APIProvider>
  );
}

function StatCard({ label, value, detail }) {
  return (
    <article className="rounded-xl border border-light-outline-variant bg-light-surface p-5">
      <p className="text-sm text-light-on-surface-variant">{label}</p>
      <p className="mt-2 text-3xl font-semibold tabular-nums text-light-primary">{value}</p>
      <p className="mt-1 text-xs text-light-on-surface-variant">{detail}</p>
    </article>
  );
}

export function AIDemandDashboard({ onGoHome }) {
  const [days, setDays] = useState(30);
  const [demand, setDemand] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [mapData, setMapData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    Promise.all([getAIDemandOverview(days), getAIProviderMap(), getAIDemandForecast()])
      .then(([nextDemand, nextMap, nextForecast]) => {
        if (!active) return;
        setDemand(nextDemand);
        setMapData(nextMap);
        setForecast(nextForecast);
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
  }, [days]);

  const destinations = demand?.destinations ?? [];
  const highDemand = destinations.filter((item) => item.demand_level === 'high').length;
  const availableSeats = destinations.reduce((sum, item) => sum + item.available_seats, 0);
  const pendingGuests = destinations.reduce((sum, item) => sum + item.pending_requested_guests, 0);
  const predictedBookings = forecast?.destinations.reduce(
    (sum, item) => sum + item.predicted_bookings,
    0,
  ) ?? 0;
  const markers = mapData?.markers ?? [];

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 lg:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onGoHome}
            className="mb-3 text-sm font-medium text-light-primary hover:underline"
          >
            ← Back to Pwani Eco
          </button>
          <p className="text-sm font-semibold uppercase tracking-wider text-light-secondary">PwaniEco intelligence</p>
          <h1 className="mt-1 font-headline text-3xl font-semibold text-light-on-surface">Tourism demand overview</h1>
          <p className="mt-2 max-w-2xl text-sm text-light-on-surface-variant">
            Current booking requests and verified marine capacity from the selected planning window.
          </p>
        </div>
        <label className="flex items-center gap-2 text-sm text-light-on-surface-variant">
          Planning window
          <select
            value={days}
            onChange={(event) => setDays(Number(event.target.value))}
            className="rounded-lg border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface"
          >
            <option value={7}>Next 7 days</option>
            <option value={30}>Next 30 days</option>
            <option value={90}>Next 90 days</option>
          </select>
        </label>
      </div>

      {error && (
        <div role="alert" className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {error}. Sign in with a staff account to view the AI dashboard.
        </div>
      )}

      {loading ? (
        <p className="py-16 text-center text-sm text-light-on-surface-variant" aria-live="polite">Loading current demand data…</p>
      ) : (
        <>
          <section aria-label="Demand summary" className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard label="Destinations tracked" value={destinations.length} detail={`Next ${days} days`} />
            <StatCard label="High demand areas" value={highDemand} detail="Pending requests exceed available seats" />
            <StatCard label="Available seats" value={availableSeats} detail="Across verified upcoming departures" />
            <StatCard label="Guests awaiting response" value={pendingGuests} detail="Requested bookings not yet accepted" />
            <StatCard label="7-day booking baseline" value={predictedBookings} detail={forecast?.has_historical_data ? 'Estimated from recorded history' : 'No history; baseline is zero'} />
          </section>

          <section className="mt-7 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <article className="rounded-xl border border-light-outline-variant bg-light-surface p-5">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-light-on-surface">Verified marine experiences</h2>
                  <p className="mt-1 text-sm text-light-on-surface-variant">Map points use experience coordinates already in PwaniEco.</p>
                </div>
                <span className="rounded-full bg-light-secondary-container px-3 py-1 text-xs font-medium text-light-primary">{markers.length} locations</span>
              </div>
              <div className="h-80 overflow-hidden rounded-xl border border-light-outline-variant">
                <DemandMap markers={markers} />
              </div>
            </article>

            <article className="rounded-xl border border-light-outline-variant bg-light-surface p-5">
              <h2 className="text-lg font-semibold text-light-on-surface">Demand by destination</h2>
              <p className="mt-1 text-sm text-light-on-surface-variant">Based on scheduled capacity and pending booking requests.</p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="border-b border-light-outline-variant text-xs uppercase tracking-wide text-light-on-surface-variant">
                    <tr>
                      <th className="py-3 pr-3 font-medium">Destination</th>
                      <th className="py-3 pr-3 font-medium">Status</th>
                      <th className="py-3 pr-3 text-right font-medium">Available</th>
                      <th className="py-3 text-right font-medium">Requests</th>
                    </tr>
                  </thead>
                  <tbody>
                    {destinations.map((item) => (
                      <tr key={item.destination} className="border-b border-light-outline-variant last:border-0">
                        <td className="py-3 pr-3 font-medium text-light-on-surface">{item.destination}</td>
                        <td className="py-3 pr-3">
                          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.demand_level === 'high' ? 'bg-red-100 text-red-800' : item.demand_level === 'increasing' ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'}`}>
                            {item.demand_level}
                          </span>
                        </td>
                        <td className="py-3 pr-3 text-right tabular-nums">{item.available_seats}</td>
                        <td className="py-3 text-right tabular-nums">{item.pending_requested_guests}</td>
                      </tr>
                    ))}
                    {destinations.length === 0 && (
                      <tr><td colSpan="4" className="py-8 text-center text-light-on-surface-variant">No verified upcoming departures in this window.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </article>
          </section>

          <p className="mt-5 text-xs text-light-on-surface-variant">
            {demand?.method} Updated {demand?.window?.starts_at ? new Date(demand.window.starts_at).toLocaleString() : '—'}.
          </p>
        </>
      )}
    </main>
  );
}
