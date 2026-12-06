import { onAuthStateChanged, User } from 'firebase/auth';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutPageView } from './components/AboutPageView';
import {
  BoatDetailsView,
  BookingSelection,
} from './components/BoatDetailsView';
import {
  BoatDiscoveryView,
  FilterState,
  SortMode,
  ViewMode,
} from './components/BoatDiscoveryView';
import { BookingModal } from './components/BookingModal';
import { ContactPageView } from './components/ContactPageView';
import { Footer } from './components/Footer';
import { HomePageView } from './components/HomePageView';
import { InfoModals } from './components/InfoModals';
import { ActiveModalType, Navbar, PageView } from './components/Navbar';
import {
  BoatListing,
  DestinationName,
  EXTRA_BOATS,
  INITIAL_BOATS,
} from './data/boats';
import { auth, signOutUser, getGoogleRedirectResult } from './firebase';
import {
  ensureUserProfile,
  StoredBooking,
  subscribeUserBookings,
  subscribeUserFavorites,
  toggleFavoriteBoat,
} from './services/firestoreService';

const ALL_KNOWN_BOATS = [...INITIAL_BOATS, ...EXTRA_BOATS];
const VALID_DESTINATIONS: DestinationName[] = ['Diani', 'Watamu', 'Kilifi', 'Mombasa', 'Lamu'];

const DEFAULT_FILTERS: FilterState = {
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

function parseInitialUrlState(): {
  view: PageView;
  boat: BoatListing;
  dest: 'all' | DestinationName;
  needsExtra: boolean;
} {
  const params = new URLSearchParams(window.location.search);
  const boatParam = params.get('boat');
  const destParam = params.get('dest') as DestinationName | null;
  const pageParam = params.get('page');

  const matchedBoat = boatParam
    ? ALL_KNOWN_BOATS.find((b) => b.id === boatParam)
    : undefined;
  const isExtraBoat = matchedBoat
    ? EXTRA_BOATS.some((b) => b.id === matchedBoat.id)
    : false;
  const validDest =
    destParam && VALID_DESTINATIONS.includes(destParam) ? destParam : 'all';

  let view: PageView = 'home';
  if (matchedBoat) {
    view = 'details';
  } else if (pageParam === 'explore' || validDest !== 'all') {
    view = 'discovery';
  } else if (pageParam === 'about') {
    view = 'about';
  } else if (pageParam === 'contact') {
    view = 'contact';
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

  const [currentView, setCurrentView] = useState<PageView>(initialUrl.view);
  const [selectedBoat, setSelectedBoat] = useState<BoatListing>(initialUrl.boat);
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    destination: initialUrl.dest,
  });
  const [sortMode, setSortMode] = useState<SortMode>('recommended');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [extraLoaded, setExtraLoaded] = useState(initialUrl.needsExtra);

  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [pendingBooking, setPendingBooking] = useState<BookingSelection | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [bookings, setBookings] = useState<StoredBooking[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Google Maps quota listener
  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  // Complete any pending Google redirect sign-in
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await getGoogleRedirectResult();
      } catch {
        // Redirect result may not exist on normal page loads; ignore.
      }
    })();
    return () => { cancelled = true; };
  }, []);

  // Firebase Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      const verifiedUser = firebaseUser?.emailVerified ? firebaseUser : null;
      setUser(verifiedUser);
      setAuthReady(true);
      if (verifiedUser) {
        void ensureUserProfile(verifiedUser);
      } else {
        setBookings([]);
        setFavoriteIds([]);
      }
    });
    return unsubscribe;
  }, []);

  // Firestore real-time bookings & favourites sync when authenticated
  const uid = user?.uid ?? null;
  useEffect(() => {
    if (!authReady || !uid) return;
    const unsubBookings = subscribeUserBookings(uid, setBookings);
    const unsubFavorites = subscribeUserFavorites(uid, setFavoriteIds);
    return () => {
      unsubBookings();
      unsubFavorites();
    };
  }, [authReady, uid]);

  // Browser Back/Forward URL synchronization
  const pushUrlState = useCallback(
    (view: PageView, boatId?: string, dest?: 'all' | DestinationName) => {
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

  const handleOpenBoatDetails = (boat: BoatListing) => {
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

  const handleHomeSearchExplore = (params: {
    keyword: string;
    destination: 'all' | DestinationName;
    tripDate: string;
  }) => {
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

  const handleFiltersChange = (next: FilterState) => {
    setFilters(next);
    if (next.destination !== filters.destination && currentView === 'discovery') {
      pushUrlState('discovery', undefined, next.destination);
    }
  };

  const handleSelectDestination = (dest: DestinationName) => {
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

  const handleToggleFavorite = async (boat: BoatListing) => {
    if (!user) {
      setActiveModal('auth');
      return;
    }
    const isFav = favoriteIds.includes(boat.id);
    await toggleFavoriteBoat(user.uid, boat.id, boat.title, isFav);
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

      <Navbar
        currentView={currentView}
        onGoHome={handleGoHome}
        onGoDiscovery={handleGoDiscovery}
        onGoAbout={handleGoAbout}
        onGoContact={handleGoContact}
        onOpenModal={setActiveModal}
        user={user}
        onSignOut={() => void signOutUser()}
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
      />

      <InfoModals
        activeModal={activeModal}
        user={user}
        onClose={() => setActiveModal(null)}
        onSelectDestination={handleSelectDestination}
        bookings={bookings}
      />
    </div>
  );
}
