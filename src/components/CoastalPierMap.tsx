import {
  AdvancedMarker,
  APIProvider,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { useEffect, useState } from 'react';
import { BoatListing } from '../data/boats';
import { BoatImage } from './BoatImage';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface CoastalPierMapProps {
  boats: BoatListing[];
  focusedBoat?: BoatListing;
  heightClassName?: string;
  onSelectBoat?: (boat: BoatListing) => void;
}

function MapBoundsController({ boats, focusedBoat }: { boats: BoatListing[]; focusedBoat?: BoatListing }) {
  const map = useMap();
  const coreLib = useMapsLibrary('core');

  useEffect(() => {
    if (!map) return;
    if (focusedBoat) {
      map.panTo(focusedBoat.coordinates);
      map.setZoom(13);
      return;
    }
    if (boats.length === 0) {
      map.panTo({ lat: -3.65, lng: 39.85 });
      map.setZoom(7);
      return;
    }
    if (boats.length === 1) {
      map.panTo(boats[0].coordinates);
      map.setZoom(12);
      return;
    }
    if (coreLib?.LatLngBounds) {
      const bounds = new coreLib.LatLngBounds();
      boats.forEach((b) => bounds.extend(b.coordinates));
      map.fitBounds(bounds, 48);
    }
  }, [map, coreLib, boats, focusedBoat]);

  return null;
}

function PierMarker({
  boat,
  isSelected,
  onOpen,
  onClose,
  onSelectBoat,
}: {
  boat: BoatListing;
  isSelected: boolean;
  onOpen: () => void;
  onClose: () => void;
  onSelectBoat?: (boat: BoatListing) => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={boat.coordinates}
        title={`${boat.cardTitle} — ${boat.departurePier}`}
        onClick={onOpen}
      >
        <Pin
          background={isSelected ? '#073B50' : '#1D4ED8'}
          borderColor="#FFFFFF"
          glyphColor="#FFFFFF"
          scale={isSelected ? 1.2 : 1.0}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={250} onCloseClick={onClose}>
          <div className="p-1 flex flex-col gap-2 text-left">
            <div className="w-full h-24 rounded overflow-hidden">
              <BoatImage
                src={boat.image}
                alt={boat.cardTitle}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="font-semibold text-sm text-charcoal leading-snug">
                {boat.cardTitle}
              </p>
              <p className="text-xs text-light-on-surface-variant mt-0.5">
                {boat.departurePier} · {boat.locationDisplay}
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 pt-1 border-t border-light-outline-variant">
              <span className="font-semibold text-xs text-light-primary tabular-nums">
                KES {boat.price.toLocaleString()}
              </span>
              {onSelectBoat && (
                <button
                  type="button"
                  onClick={() => onSelectBoat(boat)}
                  className="px-2.5 py-1 rounded bg-light-primary text-light-on-primary text-xs font-medium hover:bg-light-on-primary-container transition-colors cursor-pointer"
                >
                  View Details
                </button>
              )}
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapStatusOverlay() {
  const status = useApiLoadingStatus();
  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-soft-grey/95 p-6 text-center z-10">
        <span className="material-symbols-outlined text-3xl text-warning mb-2" aria-hidden="true">
          map
        </span>
        <p className="font-title text-title-sm text-light-on-surface">
          Unable to load interactive coastal map
        </p>
        <p className="text-body-sm text-light-on-surface-variant mt-1 max-w-sm">
          Please check your network connection or API key permissions.
        </p>
      </div>
    );
  }
  return null;
}

export function CoastalPierMap({
  boats,
  focusedBoat,
  heightClassName = 'h-[460px]',
  onSelectBoat,
}: CoastalPierMapProps) {
  const [selectedBoatId, setSelectedBoatId] = useState<string | null>(
    focusedBoat ? focusedBoat.id : boats[0]?.id ?? null
  );

  if (!MAPS_API_KEY) {
    return (
      <div
        className={`w-full ${heightClassName} rounded-lg border border-light-outline-variant bg-soft-grey flex flex-col items-center justify-center p-6 text-center`}
      >
        <span className="material-symbols-outlined text-3xl text-light-primary mb-2" aria-hidden="true">
          location_on
        </span>
        <p className="font-title text-title-sm text-light-on-surface">
          Coastal Departure Pier Map
        </p>
        <p className="text-body-sm text-light-on-surface-variant mt-1">
          Configure VITE_GOOGLE_MAPS_API_KEY to view live pier locations.
        </p>
      </div>
    );
  }

  const defaultCenter = focusedBoat
    ? focusedBoat.coordinates
    : { lat: -3.65, lng: 39.85 };

  return (
    <div
      className={`relative w-full ${heightClassName} rounded-lg overflow-hidden border border-light-outline-variant`}
    >
      <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']} language="en" region="KE">
        <MapStatusOverlay />
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={defaultCenter}
          defaultZoom={focusedBoat ? 13 : 7}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          className="w-full h-full"
        >
          <MapBoundsController boats={boats} focusedBoat={focusedBoat} />
          {boats.map((boat) => (
            <PierMarker
              key={boat.id}
              boat={boat}
              isSelected={selectedBoatId === boat.id}
              onOpen={() => setSelectedBoatId(boat.id)}
              onClose={() => setSelectedBoatId(null)}
              onSelectBoat={onSelectBoat}
            />
          ))}
        </GoogleMap>
      </APIProvider>
    </div>
  );
}
