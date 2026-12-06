import { useEffect, useState } from 'react';
import type L from 'leaflet';
import { MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import { LocateFixed, WifiOff, X } from 'lucide-react';
import type { CampusConfig, CampusEvent } from '../types/event';
import { EventMarker } from './EventMarker';

interface CampusMapProps {
  campus: CampusConfig;
  events: readonly CampusEvent[];
  selectedEventId: string | null;
  onSelectEvent: (eventId: string | null) => void;
}

interface MapBridgeProps {
  events: readonly CampusEvent[];
  selectedEventId: string | null;
  onMapReady: (map: L.Map) => void;
  onBackgroundClick: () => void;
}

function MapBridge({
  events,
  selectedEventId,
  onMapReady,
  onBackgroundClick,
}: MapBridgeProps) {
  const map = useMap();

  useEffect(() => {
    onMapReady(map);
  }, [map, onMapReady]);

  // Keep Leaflet dimensions synchronized when desktop sidebar opens/closes or viewport resizes.
  useEffect(() => {
    const container = map.getContainer();
    const observer = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [map]);

  // Smoothly pan to the selected event after layout updates complete.
  useEffect(() => {
    if (!selectedEventId) return;
    const selected = events.find((event) => event.id === selectedEventId);
    if (!selected) return;

    const frameId = requestAnimationFrame(() => {
      map.invalidateSize({ animate: false });
      map.panTo([selected.coordinates.lat, selected.coordinates.lng], {
        animate: true,
      });
    });

    return () => cancelAnimationFrame(frameId);
  }, [events, map, selectedEventId]);

  useMapEvents({
    click: () => onBackgroundClick(),
  });

  return null;
}

export function CampusMap({
  campus,
  events,
  selectedEventId,
  onSelectEvent,
}: CampusMapProps) {
  const [mapInstance, setMapInstance] = useState<L.Map | null>(null);
  const [hasTileError, setHasTileError] = useState(false);
  const [tileNoticeDismissed, setTileNoticeDismissed] = useState(false);

  const handleResetView = () => {
    if (!mapInstance) return;
    mapInstance.setView(
      [campus.center.lat, campus.center.lng],
      campus.defaultZoom,
      { animate: true }
    );
  };

  return (
    <div
      role="region"
      aria-label="Interactive Assiut University campus map"
      className="relative h-full w-full"
    >
      <MapContainer
        center={[campus.center.lat, campus.center.lng]}
        zoom={campus.defaultZoom}
        scrollWheelZoom={true}
        attributionControl={true}
        className="h-full w-full"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          maxZoom={19}
          eventHandlers={{
            tileerror: () => {
              setHasTileError(true);
            },
            tileload: () => {
              setHasTileError(false);
            },
          }}
        />

        <MapBridge
          events={events}
          selectedEventId={selectedEventId}
          onMapReady={setMapInstance}
          onBackgroundClick={() => onSelectEvent(null)}
        />

        {events.map((event) => (
          <EventMarker
            key={event.id}
            event={event}
            isSelected={event.id === selectedEventId}
            onSelect={(id) => onSelectEvent(id)}
          />
        ))}
      </MapContainer>

      <div className="absolute right-3 top-3 z-[500]">
        <button
          type="button"
          onClick={handleResetView}
          disabled={!mapInstance}
          aria-label="Reset map view to Assiut University campus"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-md transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 disabled:opacity-60 sm:text-sm"
        >
          <LocateFixed className="h-4 w-4 text-indigo-600" aria-hidden="true" />
          <span className="hidden sm:inline">Reset Campus View</span>
          <span className="sm:hidden">Reset</span>
        </button>
      </div>

      {hasTileError && !tileNoticeDismissed && (
        <div
          role="status"
          aria-live="polite"
          className="absolute bottom-8 left-3 right-3 z-[500] mx-auto flex max-w-md items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50/95 px-3 py-2.5 text-xs text-amber-950 shadow-md backdrop-blur-sm sm:bottom-4 sm:left-4 sm:right-auto"
        >
          <WifiOff
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
            aria-hidden="true"
          />
          <p className="flex-1 leading-snug">
            Map background tiles could not be loaded (offline or OpenStreetMap
            tile rate limit). Event markers and campus controls remain active.
          </p>
          <button
            type="button"
            onClick={() => setTileNoticeDismissed(true)}
            aria-label="Dismiss map tile warning"
            className="rounded p-1 text-amber-800 hover:bg-amber-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
