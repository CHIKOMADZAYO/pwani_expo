import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutPageView } from './components/AboutPageView.jsx';
import { AIDemandDashboard } from './components/AIDemandDashboard.jsx';
import { BoatDetailsView } from './components/BoatDetailsView.jsx';
import {
  BoatDiscoveryView,
} from './components/BoatDiscoveryView.jsx';
import { BookingModal } from './components/BookingModal.jsx';
import { ContactPageView } from './components/ContactPageView.jsx';
import { Footer } from './components/Footer.jsx';
import { HomePageView } from './components/HomePageView.jsx';
import { InfoModals } from './components/InfoModals.jsx';
import { Navbar } from './components/Navbar.jsx';
import { EXTRA_BOATS, INITIAL_BOATS } from './data/boats.js';
import { getCurrentUser, logout } from './services/authApi.js';
import {
  addFavorite,
  listBookings,
  listFavorites,
  removeFavorite,
} from './services/appApi.js';

const ALL_KNOWN_BOATS = [...INITIAL_BOATS, ...EXTRA_BOATS];
const VALID_DESTINATIONS = ['Diani', 'Watamu', 'Kilifi', 'Mombasa', 'Lamu'];

const DEFAULT_FILTERS = {
  keyword: '',
  destination: 'all',
  tripDate: '2026-12-18',
  boatTypes: [],
  experienceTypes: [],
  maxPrice: 30000,
  minCapacity: 0,
  duration: 'all',
  favoritesOnly: false,
};

function parseInitialUrlState() {
  const params = new URLSearchParams(window.location.search);
  const boatParam = params.get('boat');
  const destParam = params.get('dest');
  const pageParam = params.get('page');

  const matchedBoat = boatParam
    ? ALL_KNOWN_BOATS.find((b) => b.id === boatParam)
    : undefined;
  const isExtraBoat = matchedBoat
    ? EXTRA_BOATS.some((b) => b.id === matchedBoat.id)
    : false;
  const validDest =
    destParam && VALID_DESTINATIONS.includes(destParam) ? destParam : 'all';

  let view = 'home';
  if (matchedBoat) {
    view = 'details';
  } else if (pageParam === 'explore' || validDest !== 'all') {
    view = 'discovery';
  } else if (pageParam === 'about') {
    view = 'about';
  } else if (pageParam === 'contact') {
    view = 'contact';
  } else if (pageParam === 'ai') {
    view = 'ai';
  }

  return {
    view,
    boat: matchedBoat ?? INITIAL_BOATS[0],
    dest: validDest,
    needsExtra: isExtraBoat,
  };
}

export default function App() {
  const initialUrl = useMemo(() => parseInitialUrlState(), []);

  const [currentView, setCurrentView] = useState(initialUrl.view);
  const [selectedBoat, setSelectedBoat] = useState(initialUrl.boat);
  const [filters, setFilters] = useState({
    ...DEFAULT_FILTERS,
    destination: initialUrl.dest,
  });
  const [sortMode, setSortMode] = useState('recommended');
  const [viewMode, setViewMode] = useState('grid');
  const [extraLoaded, setExtraLoaded] = useState(initialUrl.needsExtra);

  const [activeModal, setActiveModal] = useState(null);
  const [pendingBooking, setPendingBooking] = useState(null);

  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  useEffect(() => {
    let active = true;
    getCurrentUser()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch((error) => {
        if (active) setApiError(error.message);
      })
      .finally(() => {
        if (active) setAuthReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const refreshAccountData = useCallback(async () => {
    if (!user) {
      setBookings([]);
      setFavoriteIds([]);
      return;
    }
    const [nextBookings, nextFavorites] = await Promise.all([
      listBookings(),
      listFavorites(),
    ]);
    setBookings(nextBookings);
    setFavoriteIds(nextFavorites.map((favorite) => favorite.boat_id));
  }, [user]);

  useEffect(() => {
    if (!authReady) return;
    refreshAccountData().catch((error) => setApiError(error.message));
  }, [authReady, refreshAccountData]);

  const pushUrlState = useCallback(
    (view, boatId, dest) => {
      const params = new URLSearchParams();
      if (view === 'details' && boatId) {
        params.set('boat', boatId);
      } else if (view === 'discovery') {
        if (dest && dest !== 'all') {
          params.set('dest', dest);
        } else {
          params.set('page', 'explore');
        }
      } else if (view === 'about') {
        params.set('page', 'about');
      } else if (view === 'contact') {
        params.set('page', 'contact');
      } else if (view === 'ai') {
        params.set('page', 'ai');
      }
      const queryStr = params.toString();
      const nextUrl = queryStr ? `?${queryStr}` : window.location.pathname;
      window.history.pushState({ view, boatId, dest }, '', nextUrl);
    },
    []
  );

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseInitialUrlState();
      setCurrentView(parsed.view);
      setSelectedBoat(parsed.boat);
      if (parsed.needsExtra) setExtraLoaded(true);
      setFilters((prev) => ({ ...prev, destination: parsed.dest }));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const catalog = useMemo(
    () => (extraLoaded ? [...INITIAL_BOATS, ...EXTRA_BOATS] : INITIAL_BOATS),
    [extraLoaded]
  );

  const filteredAndSortedBoats = useMemo(() => {
    const kw = filters.keyword.trim().toLowerCase();

    const filtered = catalog.filter((boat) => {
      const searchable = `${boat.title} ${boat.cardTitle} ${boat.locationDisplay} ${boat.badgeLabel} ${boat.experienceCardLabel} ${boat.description}`.toLowerCase();
      const matchesKeyword = !kw || searchable.includes(kw);
      const matchesDest =
        filters.destination === 'all' || boat.destination === filters.destination;
      const matchesPrice = boat.price <= filters.maxPrice;
      const matchesCap = boat.maxCapacity >= filters.minCapacity;
      const matchesDur =
        filters.duration === 'all' || boat.durationCategory === filters.duration;
      const matchesType =
        filters.boatTypes.length === 0 || filters.boatTypes.includes(boat.boatType);
      const matchesExp =
        filters.experienceTypes.length === 0 ||
        filters.experienceTypes.includes(boat.experienceType);
      const matchesFav = !filters.favoritesOnly || favoriteIds.includes(boat.id);

      return (
        matchesKeyword &&
        matchesDest &&
        matchesPrice &&
        matchesCap &&
        matchesDur &&
        matchesType &&
        matchesExp &&
        matchesFav
      );
    });

    if (sortMode === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortMode === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (sortMode === 'rating') {
      return [...filtered].sort((a, b) => b.rating - a.rating);
    }
    return filtered;
  }, [catalog, filters, sortMode, favoriteIds]);

  const handleOpenBoatDetails = (boat) => {
    setSelectedBoat(boat);
    setCurrentView('details');
    pushUrlState('details', boat.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setCurrentView('home');
    pushUrlState('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoDiscovery = () => {
    setCurrentView('discovery');
    pushUrlState('discovery', undefined, filters.destination);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoAbout = () => {
    setCurrentView('about');
    pushUrlState('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoContact = () => {
    setCurrentView('contact');
    pushUrlState('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoAI = () => {
    setCurrentView('ai');
    pushUrlState('ai');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHomeSearchExplore = (params) => {
    setFilters((prev) => ({
      ...prev,
      keyword: params.keyword,
      destination: params.destination,
      tripDate: params.tripDate,
    }));
    setCurrentView('discovery');
    pushUrlState('discovery', undefined, params.destination);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFiltersChange = (next) => {
    setFilters(next);
    if (next.destination !== filters.destination && currentView === 'discovery') {
      pushUrlState('discovery', undefined, next.destination);
    }
  };

  const handleSelectDestination = (dest) => {
    setFilters((prev) => ({ ...prev, destination: dest }));
    setCurrentView('discovery');
    pushUrlState('discovery', undefined, dest);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setSortMode('recommended');
    pushUrlState('discovery', undefined, 'all');
  };

  const handleToggleFavorite = async (boat) => {
    if (!user) {
      setActiveModal('auth');
      return;
    }
    const isFav = favoriteIds.includes(boat.id);
    try {
      if (isFav) {
        await removeFavorite(boat.id);
        setFavoriteIds((prev) => prev.filter((id) => id !== boat.id));
      } else {
        await addFavorite(boat.id, boat.title);
        setFavoriteIds((prev) => [...prev, boat.id]);
      }
      setApiError(null);
    } catch (error) {
      setApiError(error.message);
    }
  };

  const handleSignOut = async () => {
    try {
      await logout();
    } catch (error) {
      setApiError(error.message);
    } finally {
      setUser(null);
      setBookings([]);
      setFavoriteIds([]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      {apiError && (
        <div role="alert" className="bg-error-container text-on-error-container px-4 py-2 text-sm text-center">
          {apiError}
          <button
            type="button"
            className="ml-3 underline"
            onClick={() => setApiError(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      <Navbar
        currentView={currentView}
        onGoHome={handleGoHome}
        onGoDiscovery={handleGoDiscovery}
        onGoAbout={handleGoAbout}
        onGoContact={handleGoContact}
        onGoAI={handleGoAI}
        onOpenModal={setActiveModal}
        user={user}
        onSignOut={() => void handleSignOut()}
        bookingCount={bookings.length}
        favoriteCount={favoriteIds.length}
      />

      {currentView === 'home' && (
        <HomePageView
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onSelectBoat={handleOpenBoatDetails}
          onSearchExplore={handleHomeSearchExplore}
          onSelectDestination={handleSelectDestination}
          onGoExplore={handleGoDiscovery}
          onGoAbout={handleGoAbout}
          onGoContact={handleGoContact}
          onOpenModal={setActiveModal}
        />
      )}

      {currentView === 'discovery' && (
        <BoatDiscoveryView
          boats={filteredAndSortedBoats}
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onResetFilters={handleResetFilters}
          sortMode={sortMode}
          onSortChange={setSortMode}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          extraLoaded={extraLoaded}
          onLoadMore={() => setExtraLoaded(true)}
          onSelectBoat={handleOpenBoatDetails}
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onGoHome={handleGoHome}
        />
      )}

      {currentView === 'details' && (
        <BoatDetailsView
          boat={selectedBoat}
          initialDate={filters.tripDate}
          isFavorite={favoriteIds.includes(selectedBoat.id)}
          onToggleFavorite={handleToggleFavorite}
          onBackToDiscovery={handleGoDiscovery}
          onContinueToBooking={(selection) => setPendingBooking(selection)}
        />
      )}

      {currentView === 'about' && (
        <AboutPageView
          onGoHome={handleGoHome}
          onGoExplore={handleGoDiscovery}
          onGoContact={handleGoContact}
          onOpenModal={setActiveModal}
        />
      )}

      {currentView === 'contact' && (
        <ContactPageView
          onGoHome={handleGoHome}
          onGoExplore={handleGoDiscovery}
          onSelectDestination={handleSelectDestination}
        />
      )}

      {currentView === 'ai' && <AIDemandDashboard onGoHome={handleGoHome} />}

      <Footer
        variant={currentView}
        onSelectDestination={handleSelectDestination}
        onGoHome={handleGoHome}
        onGoDiscovery={handleGoDiscovery}
        onGoAbout={handleGoAbout}
        onGoContact={handleGoContact}
        onOpenModal={setActiveModal}
      />

      <BookingModal
        selection={pendingBooking}
        user={user}
        onClose={() => setPendingBooking(null)}
        onBookingCreated={() => refreshAccountData().catch((error) => setApiError(error.message))}
      />

      <InfoModals
        activeModal={activeModal}
        user={user}
        onAuthenticated={setUser}
        onClose={() => setActiveModal(null)}
        onOpenModal={setActiveModal}
        onSelectDestination={handleSelectDestination}
        bookings={bookings}
        onRefresh={() => refreshAccountData().catch((error) => setApiError(error.message))}
      />
    </div>
  );
}
