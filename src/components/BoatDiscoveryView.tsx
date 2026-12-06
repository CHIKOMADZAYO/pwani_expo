import { FormEvent, useState } from 'react';
import {
  BoatCategory,
  BoatListing,
  DestinationName,
  DurationCategory,
  ExperienceCategory,
} from '../data/boats';
import { BoatImage } from './BoatImage';
import { CoastalPierMap } from './CoastalPierMap';

export type SortMode = 'recommended' | 'price-asc' | 'price-desc' | 'rating';
export type ViewMode = 'grid' | 'list' | 'map';

export interface FilterState {
  keyword: string;
  destination: 'all' | DestinationName;
  tripDate: string;
  boatTypes: BoatCategory[];
  experienceTypes: ExperienceCategory[];
  maxPrice: number;
  minCapacity: number;
  duration: 'all' | DurationCategory;
  favoritesOnly: boolean;
}

interface BoatDiscoveryViewProps {
  boats: BoatListing[];
  filters: FilterState;
  onFiltersChange: (next: FilterState) => void;
  onResetFilters: () => void;
  sortMode: SortMode;
  onSortChange: (mode: SortMode) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  extraLoaded: boolean;
  onLoadMore: () => void;
  onSelectBoat: (boat: BoatListing) => void;
  favoriteIds: string[];
  onToggleFavorite: (boat: BoatListing) => void;
  onGoHome: () => void;
}

const BOAT_TYPE_OPTIONS: { value: BoatCategory; label: string }[] = [
  { value: 'Dhow', label: 'Traditional Dhow' },
  { value: 'Motorboat', label: 'Private Motorboat' },
  { value: 'Glass-Bottom', label: 'Glass-Bottom Boat' },
  { value: 'Fishing', label: 'Sport Fishing Vessel' },
];

const EXPERIENCE_TYPE_OPTIONS: { value: ExperienceCategory; label: string }[] = [
  { value: 'Sunset Cruise', label: 'Sunset Cruise' },
  { value: 'Snorkelling', label: 'Snorkelling & Reef' },
  { value: 'Private Trip', label: 'Private Charter' },
  { value: 'Fishing', label: 'Deep Sea Fishing' },
];

export function BoatDiscoveryView({
  boats,
  filters,
  onFiltersChange,
  onResetFilters,
  sortMode,
  onSortChange,
  viewMode,
  onViewModeChange,
  extraLoaded,
  onLoadMore,
  onSelectBoat,
  favoriteIds,
  onToggleFavorite,
  onGoHome,
}: BoatDiscoveryViewProps) {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const toggleBoatType = (type: BoatCategory) => {
    const exists = filters.boatTypes.includes(type);
    const next = exists
      ? filters.boatTypes.filter((t) => t !== type)
      : [...filters.boatTypes, type];
    onFiltersChange({ ...filters, boatTypes: next });
  };

  const toggleExperienceType = (exp: ExperienceCategory) => {
    const exists = filters.experienceTypes.includes(exp);
    const next = exists
      ? filters.experienceTypes.filter((e) => e !== exp)
      : [...filters.experienceTypes, exp];
    onFiltersChange({ ...filters, experienceTypes: next });
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  const activeFilterCount =
    filters.boatTypes.length +
    filters.experienceTypes.length +
    (filters.maxPrice < 30000 ? 1 : 0) +
    (filters.minCapacity > 0 ? 1 : 0) +
    (filters.duration !== 'all' ? 1 : 0) +
    (filters.favoritesOnly ? 1 : 0);

  const renderFilterControls = () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="font-headline text-headline-sm text-light-on-surface">Filters</h2>
        <button
          id="clear-filters-btn"
          type="button"
          onClick={onResetFilters}
          className="text-label-md text-light-primary hover:underline cursor-pointer"
        >
          Reset all
        </button>
      </div>

      <label className="flex items-center justify-between gap-2 p-3 rounded-md border border-light-outline-variant bg-soft-grey/50 cursor-pointer">
        <span className="text-label-md text-light-on-surface">Saved boats only</span>
        <input
          type="checkbox"
          checked={filters.favoritesOnly}
          onChange={(e) =>
            onFiltersChange({ ...filters, favoritesOnly: e.target.checked })
          }
          className="rounded border-light-outline-variant text-light-primary focus:ring-light-primary-container"
        />
      </label>

      <div>
        <h3 className="font-title text-title-sm text-light-on-surface mb-2.5">
          Boat Type
        </h3>
        <div className="flex flex-col gap-2">
          {BOAT_TYPE_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2 text-body-md text-light-on-surface cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.boatTypes.includes(option.value)}
                onChange={() => toggleBoatType(option.value)}
                className="rounded border-light-outline-variant text-light-primary focus:ring-light-primary-container"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-light-outline-variant">
        <h3 className="font-title text-title-sm text-light-on-surface mb-2.5">
          Experience Type
        </h3>
        <div className="flex flex-col gap-2">
          {EXPERIENCE_TYPE_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2 text-body-md text-light-on-surface cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.experienceTypes.includes(option.value)}
                onChange={() => toggleExperienceType(option.value)}
                className="rounded border-light-outline-variant text-light-primary focus:ring-light-primary-container"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-light-outline-variant">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-title text-title-sm text-light-on-surface">
            Max Price (KES)
          </h3>
          <span className="font-mono text-mono-md text-light-primary tabular-nums">
            KES {filters.maxPrice.toLocaleString()}
          </span>
        </div>
        <input
          id="price-range"
          type="range"
          min={3000}
          max={30000}
          step={500}
          value={filters.maxPrice}
          onChange={(e) =>
            onFiltersChange({ ...filters, maxPrice: Number(e.target.value) })
          }
          aria-label="Maximum price in Kenyan Shillings"
          className="w-full accent-light-primary cursor-pointer"
        />
      </div>

      <div className="pt-4 border-t border-light-outline-variant">
        <label
          htmlFor="filter-capacity"
          className="block font-title text-title-sm text-light-on-surface mb-2"
        >
          Passenger Capacity
        </label>
        <select
          id="filter-capacity"
          value={filters.minCapacity}
          onChange={(e) =>
            onFiltersChange({ ...filters, minCapacity: Number(e.target.value) })
          }
          className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
        >
          <option value={0}>Any group size</option>
          <option value={6}>Up to 6 guests</option>
          <option value={12}>Up to 12 guests</option>
          <option value={16}>16+ group boats</option>
        </select>
      </div>

      <div className="pt-4 border-t border-light-outline-variant">
        <label
          htmlFor="filter-duration"
          className="block font-title text-title-sm text-light-on-surface mb-2"
        >
          Duration
        </label>
        <select
          id="filter-duration"
          value={filters.duration}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              duration: e.target.value as FilterState['duration'],
            })
          }
          className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
        >
          <option value="all">Any duration</option>
          <option value="half">Half day (2–4 hrs)</option>
          <option value="full">Full day (6–8 hrs)</option>
        </select>
      </div>
    </div>
  );

  return (
    <main className="flex-1 bg-light-surface">
      {/* Page Header & Search */}
      <section className="border-b border-light-outline-variant py-8 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-5">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-body-sm text-light-on-surface-variant mb-2"
            >
              <button
                type="button"
                onClick={onGoHome}
                className="hover:text-light-primary cursor-pointer"
              >
                Home
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-light-on-surface">Explore Boats</span>
            </nav>
            <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              Coastal Boat Bookings
            </h1>
            <p className="text-body-lg text-light-on-surface-variant mt-1">
              Compare traditional dhows, private motorboats, snorkelling vessels, and deep-sea fishing charters across Kenya&apos;s coast.
            </p>
          </div>

          <form
            id="boat-search-form"
            onSubmit={handleSearchSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end"
          >
            <div className="lg:col-span-4">
              <label
                htmlFor="boat-keyword"
                className="block text-label-md text-light-on-surface mb-1"
              >
                Search boat or trip
              </label>
              <input
                id="boat-keyword"
                type="search"
                value={filters.keyword}
                onChange={(e) =>
                  onFiltersChange({ ...filters, keyword: e.target.value })
                }
                placeholder="e.g. Dhow, Wasini, Sunset..."
                className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
              />
            </div>
            <div className="lg:col-span-3">
              <label
                htmlFor="boat-dest"
                className="block text-label-md text-light-on-surface mb-1"
              >
                Destination
              </label>
              <select
                id="boat-dest"
                value={filters.destination}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    destination: e.target.value as FilterState['destination'],
                  })
                }
                className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
              >
                <option value="all">All Destinations</option>
                <option value="Diani">Diani Beach</option>
                <option value="Mombasa">Mombasa</option>
                <option value="Watamu">Watamu</option>
                <option value="Kilifi">Kilifi</option>
                <option value="Lamu">Lamu</option>
              </select>
            </div>
            <div className="lg:col-span-3">
              <label
                htmlFor="boat-date"
                className="block text-label-md text-light-on-surface mb-1"
              >
                Trip date
              </label>
              <input
                id="boat-date"
                type="date"
                value={filters.tripDate}
                onChange={(e) =>
                  onFiltersChange({ ...filters, tripDate: e.target.value })
                }
                className="w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary-container"
              />
            </div>
            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  search
                </span>
                <span>Search</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Main Marketplace Grid */}
      <section className="py-8 lg:py-10 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:flex lg:col-span-3 bg-light-surface rounded-lg border border-light-outline-variant p-5 flex-col">
            {renderFilterControls()}
          </aside>

          {/* Listings Column */}
          <div className="lg:col-span-9 flex flex-col gap-6">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-light-outline-variant">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-light-outline-variant text-label-md text-light-on-surface hover:border-light-primary cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    tune
                  </span>
                  <span>
                    Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                  </span>
                </button>
                <p id="results-count" className="text-body-md text-light-on-surface-variant">
                  Showing {boats.length} verified boat experience{boats.length === 1 ? '' : 's'}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <select
                  id="sort-select"
                  aria-label="Sort boat listings"
                  value={sortMode}
                  onChange={(e) => onSortChange(e.target.value as SortMode)}
                  className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  <option value="recommended">Sort: Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>

                <div className="inline-flex rounded-md border border-light-outline-variant overflow-hidden">
                  <button
                    id="view-grid-btn"
                    type="button"
                    aria-label="Grid view"
                    aria-pressed={viewMode === 'grid'}
                    onClick={() => onViewModeChange('grid')}
                    className={`px-3 py-2 transition-colors cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      grid_view
                    </span>
                  </button>
                  <button
                    id="view-list-btn"
                    type="button"
                    aria-label="List view"
                    aria-pressed={viewMode === 'list'}
                    onClick={() => onViewModeChange('list')}
                    className={`px-3 py-2 transition-colors cursor-pointer ${
                      viewMode === 'list'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      view_list
                    </span>
                  </button>
                  <button
                    id="view-map-btn"
                    type="button"
                    aria-label="Pier map view"
                    aria-pressed={viewMode === 'map'}
                    onClick={() => onViewModeChange('map')}
                    className={`px-3 py-2 transition-colors cursor-pointer ${
                      viewMode === 'map'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      map
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Pier Map View */}
            {viewMode === 'map' ? (
              <div className="flex flex-col gap-5">
                <CoastalPierMap
                  boats={boats}
                  heightClassName="h-[440px]"
                  onSelectBoat={onSelectBoat}
                />
                {boats.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {boats.map((boat) => (
                      <div
                        key={boat.id}
                        className="p-3.5 rounded-lg border border-light-outline-variant bg-light-surface flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="font-title text-title-sm text-light-on-surface truncate">
                            {boat.cardTitle}
                          </p>
                          <p className="text-body-sm text-light-on-surface-variant truncate">
                            {boat.departurePier} · {boat.locationDisplay}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectBoat(boat)}
                          className="px-3 py-1.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-md whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          KES {boat.price.toLocaleString()}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : boats.length === 0 ? (
              <div className="rounded-lg border border-light-outline-variant bg-soft-grey/50 p-10 text-center flex flex-col items-center gap-3">
                <span
                  className="material-symbols-outlined text-4xl text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  sailing
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  No boats match your current filters
                </h3>
                <p className="text-body-md text-light-on-surface-variant max-w-md">
                  Try adjusting your destination, increasing the maximum price, or resetting all filters to view available vessels.
                </p>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="mt-2 px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-lg transition-colors cursor-pointer"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div
                id="boats-grid"
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch'
                    : 'grid grid-cols-1 gap-4 items-stretch'
                }
              >
                {boats.map((boat) => {
                  const isFav = favoriteIds.includes(boat.id);
                  return (
                    <article
                      key={boat.id}
                      className={`bg-light-surface rounded-lg border border-light-outline-variant overflow-hidden shadow-sm hover:shadow-md transition-shadow flex h-full ${
                        viewMode === 'list' ? 'flex-col sm:flex-row' : 'flex-col'
                      }`}
                    >
                      <div
                        className={`relative overflow-hidden ${
                          viewMode === 'list'
                            ? 'sm:w-72 shrink-0 aspect-[4/3] sm:aspect-auto'
                            : 'aspect-[4/3]'
                        }`}
                      >
                        <div
                          onClick={() => onSelectBoat(boat)}
                          className="w-full h-full cursor-pointer"
                        >
                          <BoatImage
                            src={boat.image}
                            alt={boat.title}
                            className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-200"
                          />
                        </div>
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-light-surface text-light-primary text-label-sm">
                          {boat.badgeLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(boat)}
                          aria-label={isFav ? `Remove ${boat.cardTitle} from saved` : `Save ${boat.cardTitle}`}
                          aria-pressed={isFav}
                          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-light-surface/95 text-light-on-surface hover:text-error flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                        >
                          <span
                            className={`material-symbols-outlined text-title-md ${
                              isFav ? 'material-symbols-filled text-error' : ''
                            }`}
                            aria-hidden="true"
                          >
                            favorite
                          </span>
                        </button>
                      </div>
                      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-body-sm text-light-on-surface-variant">
                              {boat.locationDisplay} · {boat.durationDisplay}
                            </span>
                            <span className="inline-flex items-center gap-1 text-label-md text-light-on-surface tabular-nums">
                              <span
                                className="material-symbols-outlined material-symbols-filled text-warning text-title-sm"
                                aria-hidden="true"
                              >
                                star
                              </span>
                              {boat.rating.toFixed(1)} ({boat.reviewCount})
                            </span>
                          </div>
                          <h3
                            onClick={() => onSelectBoat(boat)}
                            className="font-title text-title-md text-light-on-surface hover:text-light-primary cursor-pointer transition-colors"
                          >
                            {boat.cardTitle}
                          </h3>
                          <p className="text-body-sm text-light-on-surface-variant mt-1">
                            Up to {boat.maxCapacity} guests · {boat.experienceCardLabel}
                          </p>
                          {viewMode === 'list' && (
                            <p className="text-body-md text-light-on-surface-variant mt-2 line-clamp-2">
                              {boat.description}
                            </p>
                          )}
                        </div>
                        <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                          <div>
                            <span className="text-body-sm text-light-on-surface-variant block">
                              From
                            </span>
                            <span className="font-title text-title-md text-light-primary tabular-nums">
                              KES {boat.price.toLocaleString()}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSelectBoat(boat)}
                            className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary hover:bg-light-on-primary-container text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            <div className="pt-4 flex justify-center">
              <button
                id="load-more-btn"
                type="button"
                disabled={extraLoaded}
                onClick={onLoadMore}
                className={`px-6 py-3 rounded-md bg-light-primary text-light-on-primary text-label-lg transition-colors whitespace-nowrap shrink-0 ${
                  extraLoaded
                    ? 'opacity-70 cursor-not-allowed'
                    : 'hover:bg-light-on-primary-container cursor-pointer'
                }`}
              >
                {extraLoaded ? 'All available boats loaded' : 'Load More Boats'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Boat filters"
          className="fixed inset-0 z-50 lg:hidden flex justify-end bg-deep-navy/60"
        >
          <div className="w-full max-w-sm bg-light-surface h-full flex flex-col shadow-xl">
            <div className="px-5 py-4 border-b border-light-outline-variant flex items-center justify-between">
              <span className="font-headline text-headline-sm text-light-on-surface">
                Filter Boats
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="w-9 h-9 rounded-md border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{renderFilterControls()}</div>
            <div className="p-4 border-t border-light-outline-variant bg-light-surface">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 rounded-md bg-light-primary text-light-on-primary text-label-lg"
              >
                Show {boats.length} Boat{boats.length === 1 ? '' : 's'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
