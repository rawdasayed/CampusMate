import { useEffect, useMemo, useRef } from 'react';
import L from 'leaflet';
import { Marker, Tooltip } from 'react-leaflet';
import type { CampusEvent } from '../types/event';
import { CATEGORY_STYLES } from './categoryStyles';

interface EventMarkerProps {
  event: CampusEvent;
  isSelected: boolean;
  onSelect: (eventId: string) => void;
}

function createPinIcon(color: string, isSelected: boolean): L.DivIcon {
  const width = isSelected ? 38 : 30;
  const height = isSelected ? 46 : 38;
  const stroke = isSelected ? '#0f172a' : '#ffffff';
  const strokeWidth = isSelected ? 2.5 : 2;
  const halo = isSelected
    ? `<circle cx="19" cy="17" r="16" fill="${color}" fill-opacity="0.22" />`
    : '';
  const viewBox = isSelected ? '0 0 38 46' : '0 0 30 38';
  const path = isSelected
    ? 'M19 4C11.82 4 6 9.82 6 17c0 9.75 13 24 13 24s13-14.25 13-24c0-7.18-5.82-13-13-13z'
    : 'M15 2C8.92 2 4 6.92 4 13c0 8.25 11 21 11 21s11-12.75 11-21c0-6.08-4.92-11-11-11z';
  const innerCx = isSelected ? 19 : 15;
  const innerCy = isSelected ? 17 : 13;
  const innerR = isSelected ? 5 : 4;

  const html = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${viewBox}" aria-hidden="true">
      ${halo}
      <path d="${path}" fill="${color}" stroke="${stroke}" stroke-width="${strokeWidth}" />
      <circle cx="${innerCx}" cy="${innerCy}" r="${innerR}" fill="#ffffff" />
    </svg>
  `;

  return L.divIcon({
    className: 'campusmate-marker-icon',
    html,
    iconSize: [width, height],
    iconAnchor: [width / 2, height],
    tooltipAnchor: [0, -(height - 8)],
  });
}

export function EventMarker({
  event,
  isSelected,
  onSelect,
}: EventMarkerProps) {
  const markerRef = useRef<L.Marker | null>(null);
  const categoryStyle = CATEGORY_STYLES[event.category];

  const icon = useMemo(
    () => createPinIcon(categoryStyle.pinColor, isSelected),
    [categoryStyle.pinColor, isSelected]
  );

  // Leaflet applies `alt` only to <img> icons, so apply aria-label explicitly to DivIcon buttons.
  useEffect(() => {
    const el = markerRef.current?.getElement();
    if (!el) return;
    el.setAttribute('aria-label', `${event.title} (${event.category})`);
    el.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
  }, [event.title, event.category, isSelected]);

  return (
    <Marker
      ref={markerRef}
      position={[event.coordinates.lat, event.coordinates.lng]}
      icon={icon}
      title={event.title}
      alt={event.title}
      keyboard={true}
      zIndexOffset={isSelected ? 1000 : 0}
      eventHandlers={{
        add: (e) => {
          const el = (e.target as L.Marker).getElement();
          if (el) {
            el.setAttribute('aria-label', `${event.title} (${event.category})`);
            el.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
          }
        },
        click: () => onSelect(event.id),
        keydown: (e) => {
          if (e.originalEvent.key === 'Enter' || e.originalEvent.key === ' ') {
            e.originalEvent.preventDefault();
            onSelect(event.id);
          }
        },
      }}
    >
      <Tooltip direction="top" opacity={0.95}>
        <span className="font-medium text-slate-900">{event.title}</span>
      </Tooltip>
    </Marker>
  );
}
