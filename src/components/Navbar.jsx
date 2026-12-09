import { useState } from 'react';

export const ActiveModalTypes = [
  null,
  'guides',
  'destinations',
  'about',
  'provider',
  'auth',
  'bookings',
];

export const PageViews = ['home', 'discovery', 'details', 'about', 'contact', 'ai'];

export function Navbar({
  currentView,
  onGoHome,
  onGoDiscovery,
  onGoAbout,
  onGoContact,
  onGoAI,
  onOpenModal,
  user,
  onSignOut,
  bookingCount,
  favoriteCount,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (action) => {
    setMobileMenuOpen(false);
    action();
  };

  const userLabel = (user && user.displayName) || (user && user.email) || '';

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick(onGoHome);
          }}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-md"
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#1D4ED8" />
            <path d="M16 6L23 20H16V6Z" fill="#FFFFFF" />
            <path d="M15 9L9 20H15V9Z" fill="#DBEAFE" />
            <path
              d="M6 22.5C8.5 24 11.5 24 14 22.5C16.5 21 19.5 21 22 22.5C23.5 23.4 25 23.6 26 23.3"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-headline text-headline-sm text-light-primary tracking-tight whitespace-nowrap shrink-0">
            Pwani Eco
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5">
          <button
            type="button"
            onClick={() => handleNavClick(onGoHome)}
            className={`text-label-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentView === 'home'
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(onGoDiscovery)}
            className={`text-label-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentView === 'discovery' || currentView === 'details'
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Explore Boats
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(() => onOpenModal('guides'))}
            className="text-label-lg text-light-on-surface-variant whitespace-nowrap shrink-0 hover:text-light-primary transition-colors cursor-pointer"
          >
            Find a Guide
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(onGoAbout)}
            className={`text-label-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentView === 'about'
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(onGoContact)}
            className={`text-label-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentView === 'contact'
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Contact
          </button>
          {user?.is_staff && (
            <button
              type="button"
              onClick={() => handleNavClick(onGoAI)}
              className={`text-label-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${currentView === 'ai' ? 'text-light-primary' : 'text-light-on-surface-variant hover:text-light-primary'}`}
            >
              AI Overview
            </button>
          )}
          <button
            type="button"
            onClick={() => handleNavClick(() => onOpenModal('provider'))}
            className="text-label-lg text-light-secondary whitespace-nowrap shrink-0 hover:text-light-primary transition-colors cursor-pointer"
          >
            Become a Provider
          </button>
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {user && (
            <button
              type="button"
              onClick={() => onOpenModal('bookings')}
              className="px-3 py-2 rounded-md border border-light-outline-variant text-label-md text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer tabular-nums"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                confirmation_number
              </span>
              <span>Trips ({bookingCount})</span>
              {favoriteCount > 0 && (
                <span className="text-light-on-surface-variant">· {favoriteCount} saved</span>
              )}
            </button>
          )}
          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-label-md text-light-on-surface-variant max-w-[140px] truncate">
                {userLabel}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                className="px-3.5 py-2 rounded-md border border-light-outline-variant text-label-lg text-light-on-surface hover:bg-soft-grey transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenModal('auth')}
                className="px-4 py-2 rounded-md text-label-lg text-light-primary hover:bg-light-secondary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('auth')}
                className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        <button
          id="mobile-menu-btn"
          type="button"
          aria-label="Open menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant text-light-on-surface cursor-pointer"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleNavClick(onGoHome)}
              className={`py-1.5 text-left text-label-lg ${
                currentView === 'home' ? 'text-light-primary' : 'text-light-on-surface-variant'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(onGoDiscovery)}
              className={`py-1.5 text-left text-label-lg ${
                currentView === 'discovery' || currentView === 'details'
                  ? 'text-light-primary'
                  : 'text-light-on-surface-variant'
              }`}
            >
              Explore Boats
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(() => onOpenModal('guides'))}
              className="py-1.5 text-left text-label-lg text-light-on-surface-variant"
            >
              Find a Guide
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(onGoAbout)}
              className={`py-1.5 text-left text-label-lg ${
                currentView === 'about' ? 'text-light-primary' : 'text-light-on-surface-variant'
              }`}
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(onGoContact)}
              className={`py-1.5 text-left text-label-lg ${
                currentView === 'contact' ? 'text-light-primary' : 'text-light-on-surface-variant'
              }`}
            >
              Contact
            </button>
            {user?.is_staff && (
              <button
                type="button"
                onClick={() => handleNavClick(onGoAI)}
                className={`py-1.5 text-left text-label-lg ${currentView === 'ai' ? 'text-light-primary' : 'text-light-on-surface-variant'}`}
              >
                AI Overview
              </button>
            )}
            <button
              type="button"
              onClick={() => handleNavClick(() => onOpenModal('provider'))}
              className="py-1.5 text-left text-label-lg text-light-secondary"
            >
              Become a Provider
            </button>
            {user && (
              <button
                type="button"
                onClick={() => handleNavClick(() => onOpenModal('bookings'))}
                className="py-1.5 text-left text-label-lg text-light-primary"
              >
                My Trips ({bookingCount}) · {favoriteCount} saved
              </button>
            )}
            <div className="pt-3 border-t border-light-outline-variant flex items-center gap-2.5">
              {user ? (
                <button
                  type="button"
                  onClick={() => handleNavClick(onSignOut)}
                  className="w-full py-2 rounded-md border border-light-outline-variant text-label-lg text-light-on-surface"
                >
                  Logout ({userLabel})
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => handleNavClick(() => onOpenModal('auth'))}
                    className="flex-1 py-2 rounded-md border border-light-outline-variant text-label-lg text-light-primary"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick(() => onOpenModal('auth'))}
                    className="flex-1 py-2 rounded-md bg-light-primary text-light-on-primary text-label-lg"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
