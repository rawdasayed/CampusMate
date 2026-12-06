import { useEffect } from 'react';
import {
  AlertTriangle,
  Building2,
  Calendar,
  CheckCircle2,
  MapPin,
  Users,
  X,
} from 'lucide-react';
import type { CampusEvent } from '../types/event';
import { CATEGORY_STYLES } from './categoryStyles';

interface EventDetailsPanelProps {
  event: CampusEvent;
  onClose: () => void;
}

export function EventDetailsPanel({ event, onClose }: EventDetailsPanelProps) {
  const categoryStyle = CATEGORY_STYLES[event.category];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <aside
      aria-labelledby="event-details-title"
      className="max-h-[42dvh] shrink-0 overflow-y-auto rounded-t-2xl border-t border-slate-200 bg-white p-4 shadow-lg md:h-full md:max-h-none md:w-80 md:rounded-none md:border-l md:border-t-0 md:p-5 md:shadow-none lg:w-96"
    >
      <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300 md:hidden" />

      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${categoryStyle.badgeClass}`}
          >
            {event.category}
          </span>
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
            Demo Event
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close event details"
          className="inline-flex min-h-9 min-w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <h2
        id="event-details-title"
        className="mt-3 text-base font-semibold leading-snug text-slate-900 sm:text-lg"
      >
        {event.title}
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-slate-700">
        {event.description}
      </p>

      <dl className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-sm text-slate-700">
        <div className="flex items-start gap-2.5">
          <Building2
            className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
            aria-hidden="true"
          />
          <div>
            <dt className="text-xs font-medium text-slate-500">College</dt>
            <dd className="font-medium text-slate-900">{event.college}</dd>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <MapPin
            className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
            aria-hidden="true"
          />
          <div>
            <dt className="text-xs font-medium text-slate-500">Venue</dt>
            <dd className="font-medium text-slate-900">{event.venueName}</dd>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Calendar
            className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
            aria-hidden="true"
          />
          <div>
            <dt className="text-xs font-medium text-slate-500">Date & Time</dt>
            <dd className="font-medium text-slate-900">{event.dateTime}</dd>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Users
            className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
            aria-hidden="true"
          />
          <div>
            <dt className="text-xs font-medium text-slate-500">Organizer</dt>
            <dd className="font-medium text-slate-900">{event.organizer}</dd>
          </div>
        </div>
      </dl>

      <div className="mt-4 border-t border-slate-100 pt-4">
        {event.locationStatus === 'verified' ? (
          <div className="space-y-1 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
            <p className="flex items-center gap-1.5 font-semibold">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <span>Verified Location</span>
            </p>
            <p className="leading-relaxed text-emerald-800">
              {event.locationNote}
            </p>
          </div>
        ) : (
          <div className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
            <p className="flex items-center gap-1.5 font-semibold">
              <AlertTriangle
                className="h-4 w-4 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <span>Sample Placeholder Location</span>
            </p>
            <p className="leading-relaxed text-amber-900">
              {event.locationNote}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
