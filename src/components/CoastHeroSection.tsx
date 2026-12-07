import { ReactNode, useEffect, useRef, useState } from 'react';
import { DestinationName } from '../data/boats';

interface CoastChapter {
  id: string;
  indexLabel: string;
  tabLabel: string;
  location: string;
  headline: string;
  summary: string;
  startTime: number;
  destinationFilter?: DestinationName;
}

const COAST_CHAPTERS: CoastChapter[] = [
  {
    id: 'sandbars',
    indexLabel: '01',
    tabLabel: 'Sandbars',
    location: 'Diani & Watamu',
    headline: 'Turquoise Lagoons & White Sandbars',
    summary: 'Calm reef-sheltered shallows and disappearing low-tide sandbanks lined with palms.',
    startTime: 0,
    destinationFilter: 'Watamu',
  },
  {
    id: 'coral-reefs',
    indexLabel: '02',
    tabLabel: 'Coral Reefs',
    location: 'Kisite & Mombasa Marine Park',
    headline: 'Vibrant Coral Gardens & Sea Turtles',
    summary: 'Clear Indian Ocean visibility for guided reef snorkelling and glass-bottom hull tours.',
    startTime: 4.1,
    destinationFilter: 'Mombasa',
  },
  {
    id: 'dhows',
    indexLabel: '03',
    tabLabel: 'Dhows',
    location: 'Lamu & Diani Channel',
    headline: 'Wind-Powered Swahili Dhows',
    summary: 'Handcrafted mangrove-timber jahazi boats gliding silently under golden-hour winds.',
    startTime: 7.85,
    destinationFilter: 'Lamu',
  },
  {
    id: 'island-life',
    indexLabel: '04',
    tabLabel: 'Island Dining',
    location: 'Wasini & Mida Creek',
    headline: 'Mangrove Creeks & Coastal Seafood',
    summary: 'Freshly grilled ocean snapper, spiced Swahili dishes, and chilled madafu by the water.',
    startTime: 11.6,
    destinationFilter: 'Diani',
  },
  {
    id: 'charters',
    indexLabel: '05',
    tabLabel: 'Charters',
    location: 'Kilifi & Offshore Banks',
    headline: 'Private Cruisers & Deep-Sea Runs',
    summary: 'Custom family island-hopping speedboats and offshore billfish charters beyond the reef.',
    startTime: 15.35,
    destinationFilter: 'Kilifi',
  },
];

interface CoastHeroSectionProps {
  onResetFilters: () => void;
  onQuickDestination: (destination: DestinationName) => void;
  children?: ReactNode;
}

export function CoastHeroSection({
  onResetFilters,
  onQuickDestination,
  children,
}: CoastHeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    const t = video.currentTime;

    let matched = 0;
    for (let i = COAST_CHAPTERS.length - 1; i >= 0; i -= 1) {
      if (t >= COAST_CHAPTERS[i].startTime - 0.15) {
        matched = i;
        break;
      }
    }
    setActiveIndex(matched);
  };

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleSelectChapter = (idx: number) => {
    const video = videoRef.current;
    const target = COAST_CHAPTERS[idx];
    setActiveIndex(idx);
    if (!video || !target) return;

    video.currentTime = target.startTime + 0.05;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    }
  };

  const activeChapter = COAST_CHAPTERS[activeIndex] ?? COAST_CHAPTERS[0];

  return (
    <section className="relative overflow-hidden bg-deep-navy border-b border-light-outline-variant">
      {/* Full-Bleed Background Video */}
      <video
        ref={videoRef}
        src="/src/assets/videos/pwani_coast_reel.mp4"
        poster="/src/assets/images/coast_aerial_sandbar_1796507382383.jpg"
        muted
        loop
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        aria-label="Background video showcasing Kenyan coastal sandbars, coral reefs, Swahili dhows, island seafood, and private charters"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Measured Contrast Scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-deep-navy/80 via-deep-navy/55 to-deep-navy/90 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-deep-navy/75 via-deep-navy/35 to-transparent pointer-events-none"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 pt-20 pb-20 lg:pt-28 lg:pb-24 flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-body-sm text-white/80 mb-2.5"
            >
              <button
                type="button"
                onClick={onResetFilters}
                className="hover:text-white cursor-pointer"
              >
                Home
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-white">Explore Boats</span>
              <span aria-hidden="true">·</span>
              <span className="text-light-turquoise">Kenya Coast</span>
            </nav>

            <h1 className="font-headline text-display-md-mobile lg:text-display-md text-white text-balance">
              Coastal Boat Bookings
            </h1>
            <p className="text-body-md lg:text-body-lg text-white/90 mt-2.5">
              Experience what the Kenyan coast entails—low-tide white sandbars, coral marine parks, wind-powered Swahili dhows, mangrove seafood lunches, and offshore charters from Diani to Lamu.
            </p>
          </div>

          {/* Now Playing Scene Indicator & Play/Pause Control */}
          <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
            <div className="text-left lg:text-right min-w-0">
              <p className="font-mono text-mono-md text-light-turquoise tabular-nums">
                {activeChapter.indexLabel} / 0{COAST_CHAPTERS.length} · {activeChapter.location}
              </p>
              <p className="font-title text-title-md text-white truncate">
                {activeChapter.headline}
              </p>
              {activeChapter.destinationFilter && (
                <button
                  type="button"
                  onClick={() =>
                    onQuickDestination(activeChapter.destinationFilter!)
                  }
                  className="mt-0.5 inline-flex items-center gap-1 text-label-md text-white/95 hover:text-light-turquoise underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore {activeChapter.destinationFilter} boats</span>
                  <span
                    className="material-symbols-outlined text-title-sm"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pause coastal background video' : 'Play coastal background video'}
              className="w-11 h-11 rounded-full bg-deep-navy/85 border border-white/30 text-white hover:bg-ocean-blue flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </button>
          </div>
        </div>

        {/* Interactive Coast Highlights Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-4 border-t border-white/20">
          <div
            role="tablist"
            aria-label="Coastal experience highlights"
            className="flex flex-wrap gap-1.5"
          >
            {COAST_CHAPTERS.map((chapter, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectChapter(idx)}
                  className={`px-3 py-1.5 rounded-md text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-turquoise text-on-turquoise'
                      : 'bg-deep-navy/70 text-white/90 border border-white/20 hover:bg-deep-navy/90 hover:text-white'
                  }`}
                >
                  {chapter.tabLabel}
                </button>
              );
            })}
          </div>

          <p className="text-body-sm text-white/85 max-w-xl">
            {activeChapter.summary}
          </p>
        </div>

        {/* Search Bar Positioned Inside Hero */}
        {children}
      </div>

      {/* Interactive Chapter Progress Track Along Bottom Edge */}
      <div className="relative z-10 grid grid-cols-5 gap-1 px-0.5 bg-deep-navy/50">
        {COAST_CHAPTERS.map((chapter, idx) => (
          <button
            key={chapter.id}
            type="button"
            onClick={() => handleSelectChapter(idx)}
            aria-label={`Jump to ${chapter.headline}`}
            className={`h-1.5 transition-colors cursor-pointer ${
              idx <= activeIndex
                ? 'bg-turquoise'
                : 'bg-white/25 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
